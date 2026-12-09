
use serde::Serialize;
use std::{
    fs,
    path::{Path, PathBuf},
};

const MAX_DEPTH: usize = 6;
const MAX_FILES: usize = 20_000;

const USER_TEMP: &str = "user_temp";
const WINDOWS_TEMP: &str = "windows_temp";
const PREFETCH: &str = "prefetch";

#[derive(Serialize)]
struct TempCategory {
    id: String,
    name: String,
    description: String,
    files: usize,
    bytes: u64,
}

#[derive(Serialize)]
struct TempScan {
    categories: Vec<TempCategory>,
    total_files: usize,
    total_bytes: u64,
}

#[derive(Serialize)]
struct CleanResult {
    deleted_files: usize,
    freed_bytes: u64,
    failed_files: usize,
}

fn windows_path() -> Result<PathBuf, String> {
    let path = std::env::var_os("WINDIR")
        .ok_or("Não foi possível localizar a pasta do Windows.")?;

    PathBuf::from(path)
        .canonicalize()
        .map_err(|e| format!("Erro ao acessar o Windows: {e}"))
}

fn category_path(id: &str) -> Result<PathBuf, String> {
    let path = match id {
        USER_TEMP => std::env::temp_dir(),

        WINDOWS_TEMP => {
            windows_path()?.join("Temp")
        }

        PREFETCH => {
            windows_path()?.join("Prefetch")
        }

        _ => return Err("Categoria inválida.".to_string()),
    };

    let canonical = path
        .canonicalize()
        .map_err(|e| format!("Não foi possível acessar a pasta: {e}"))?;

    // As pastas do sistema precisam permanecer diretamente
    // dentro do diretório do Windows.
    if id != USER_TEMP {
        let win_dir = windows_path()?;

        if canonical.parent() != Some(win_dir.as_path()) {
            return Err("Caminho da pasta do sistema inválido.".to_string());
        }
    }

    Ok(canonical)
}

fn scan_directory(
    directory: &Path,
    depth: usize,
    files: &mut usize,
    bytes: &mut u64,
) {
    if depth > MAX_DEPTH || *files >= MAX_FILES {
        return;
    }

    let entries = match fs::read_dir(directory) {
        Ok(entries) => entries,
        Err(_) => return,
    };

    for entry in entries {
        if *files >= MAX_FILES {
            break;
        }

        let entry = match entry {
            Ok(entry) => entry,
            Err(_) => continue,
        };

        let file_type = match entry.file_type() {
            Ok(file_type) => file_type,
            Err(_) => continue,
        };

        // Não segue links simbólicos.
        if file_type.is_symlink() {
            continue;
        }

        let path = entry.path();

        if file_type.is_dir() {
            scan_directory(&path, depth + 1, files, bytes);
        } else if file_type.is_file() {
            let metadata = match fs::symlink_metadata(&path) {
                Ok(metadata) => metadata,
                Err(_) => continue,
            };

            if !metadata.file_type().is_file() {
                continue;
            }

            *files += 1;
            *bytes = bytes.saturating_add(metadata.len());
        }
    }
}

fn delete_directory_files(
    directory: &Path,
    depth: usize,
    deleted: &mut usize,
    freed: &mut u64,
    failed: &mut usize,
) {
    if depth > MAX_DEPTH || *deleted + *failed >= MAX_FILES {
        return;
    }

    let entries = match fs::read_dir(directory) {
        Ok(entries) => entries,
        Err(_) => return,
    };

    for entry in entries {
        if *deleted + *failed >= MAX_FILES {
            break;
        }

        let entry = match entry {
            Ok(entry) => entry,
            Err(_) => continue,
        };

        let file_type = match entry.file_type() {
            Ok(file_type) => file_type,
            Err(_) => continue,
        };

        if file_type.is_symlink() {
            continue;
        }

        let path = entry.path();

        if file_type.is_dir() {
            delete_directory_files(
                &path,
                depth + 1,
                deleted,
                freed,
                failed,
            );
        } else if file_type.is_file() {
            let metadata = match fs::symlink_metadata(&path) {
                Ok(metadata) => metadata,
                Err(_) => {
                    *failed += 1;
                    continue;
                }
            };

            if !metadata.file_type().is_file() {
                continue;
            }

            let size = metadata.len();

            match fs::remove_file(&path) {
                Ok(_) => {
                    *deleted += 1;
                    *freed = freed.saturating_add(size);
                }
                Err(_) => {
                    // Arquivos em uso ou sem permissão são ignorados.
                    *failed += 1;
                }
            }
        }
    }
}

fn scan_category(
    id: &str,
    name: &str,
    description: &str,
) -> TempCategory {
    let mut files = 0;
    let mut bytes = 0;

    if let Ok(root) = category_path(id) {
        scan_directory(&root, 0, &mut files, &mut bytes);
    }

    TempCategory {
        id: id.to_string(),
        name: name.to_string(),
        description: description.to_string(),
        files,
        bytes,
    }
}

#[tauri::command]
fn scan_temp_files() -> Result<TempScan, String> {
    let categories = vec![
        scan_category(
            USER_TEMP,
            "TEMP do usuário (%TEMP%)",
            "Arquivos temporários da sua conta Windows.",
        ),
        scan_category(
            WINDOWS_TEMP,
            "TEMP do Windows",
            "Arquivos temporários armazenados em C:\\Windows\\Temp.",
        ),
        scan_category(
            PREFETCH,
            "Prefetch",
            "Arquivos de pré-carregamento do Windows.",
        ),
    ];

    let total_files = categories.iter().map(|c| c.files).sum();
    let total_bytes = categories
        .iter()
        .map(|c| c.bytes)
        .fold(0u64, u64::saturating_add);

    Ok(TempScan {
        categories,
        total_files,
        total_bytes,
    })
}

#[tauri::command]
fn clean_temp_files(categories: Vec<String>) -> Result<CleanResult, String> {
    let mut deleted = 0;
    let mut freed = 0;
    let mut failed = 0;

    let valid_categories = [USER_TEMP, WINDOWS_TEMP, PREFETCH];

    let selected: Vec<&str> = valid_categories
        .iter()
        .copied()
        .filter(|id| categories.iter().any(|selected| selected == id))
        .collect();

    if selected.is_empty() {
        return Err("Nenhuma categoria válida foi selecionada.".to_string());
    }

    for id in selected {
        let root = match category_path(id) {
            Ok(path) => path,
            Err(_) => {
                failed += 1;
                continue;
            }
        };

        delete_directory_files(
            &root,
            0,
            &mut deleted,
            &mut freed,
            &mut failed,
        );
    }

    Ok(CleanResult {
        deleted_files: deleted,
        freed_bytes: freed,
        failed_files: failed,
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(
            tauri_plugin_log::Builder::default()
                .level(log::LevelFilter::Info)
                .build(),
        )
        .invoke_handler(tauri::generate_handler![
            scan_temp_files,
            clean_temp_files
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
