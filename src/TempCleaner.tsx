import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  HardDrive,
  RefreshCw,
  Trash2,
  FileCheck2,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import "./TempCleaner.css";

type TempCategory = {
  id: string;
  name: string;
  description: string;
  files: number;
  bytes: number;
};

type TempScan = {
  categories: TempCategory[];
  total_files: number;
  total_bytes: number;
};

type CleanResult = {
  deleted_files: number;
  freed_bytes: number;
  failed_files: number;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;

  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }

  return `${value.toFixed(2)} ${units[unit]}`;
}

export default function TempCleaner() {
  const [scan, setScan] = useState<TempScan | null>(null);
  const [selected, setSelected] = useState<string[]>(["user_temp"]);
  const [loading, setLoading] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CleanResult | null>(null);

  async function analyze() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await invoke<TempScan>("scan_temp_files");
      setScan(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }

  async function clean() {
    if (!selected.length) return;

    const confirmed = window.confirm(
      "Deseja realmente excluir os arquivos temporários selecionados? Essa ação não pode ser desfeita."
    );

    if (!confirmed) return;

    setCleaning(true);
    setError("");
    setResult(null);

    try {
      const data = await invoke<CleanResult>("clean_temp_files", {
        categories: selected,
      });

      setResult(data);
      await analyze();
    } catch (err) {
      setError(String(err));
    } finally {
      setCleaning(false);
    }
  }

  function toggleCategory(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  const selectedBytes =
    scan?.categories
      .filter((category) => selected.includes(category.id))
      .reduce((total, category) => total + category.bytes, 0) ?? 0;

  return (
    <div className="temp-cleaner">
      <section className="temp-heading">
        <div>
          <div className="eyebrow">
            <HardDrive size={14} />
            MANUTENÇÃO DO SISTEMA
          </div>

          <h1>Limpeza do sistema</h1>

          <p>
            Encontre arquivos temporários e recupere espaço no seu computador.
          </p>
        </div>

        <button
          className="temp-scan-button"
          onClick={analyze}
          disabled={loading || cleaning}
        >
          {loading ? (
            <LoaderCircle className="temp-spin" size={17} />
          ) : (
            <RefreshCw size={17} />
          )}
          {loading ? "Analisando..." : "Analisar"}
        </button>
      </section>

      <section className="temp-summary-grid">
        <div className="temp-summary-card">
          <span>ESPAÇO RECUPERÁVEL</span>
          <strong>{scan ? formatBytes(selectedBytes) : "--"}</strong>
          <small>Nas categorias selecionadas</small>
        </div>

        <div className="temp-summary-card">
          <span>ARQUIVOS ENCONTRADOS</span>
          <strong>
            {scan
              ? scan.categories
                  .filter((category) => selected.includes(category.id))
                  .reduce((total, category) => total + category.files, 0)
                  .toLocaleString("pt-BR")
              : "--"}
          </strong>
          <small>Arquivos temporários</small>
        </div>
      </section>

      <section className="temp-panel">
        <div className="temp-panel-heading">
          <div>
            <span className="eyebrow">ANÁLISE</span>
            <h2>Categorias de limpeza</h2>
          </div>

          {scan && (
            <span className="temp-found">
              {scan.total_files.toLocaleString("pt-BR")} arquivos encontrados
            </span>
          )}
        </div>

        {!scan && !loading && (
          <div className="temp-empty">
            <div className="temp-empty-icon">
              <FileCheck2 size={27} />
            </div>
            <strong>Nenhuma análise realizada</strong>
            <p>Clique em Analisar para procurar arquivos temporários.</p>
          </div>
        )}

        {loading && (
          <div className="temp-empty">
            <LoaderCircle className="temp-spin" size={28} />
            <strong>Analisando arquivos...</strong>
            <p>Isso pode levar alguns instantes.</p>
          </div>
        )}

        {scan?.categories.map((category) => (
          <label className="temp-category" key={category.id}>
            <input
              type="checkbox"
              checked={selected.includes(category.id)}
              onChange={() => toggleCategory(category.id)}
              disabled={cleaning}
            />

            <div className="temp-category-icon">
              <HardDrive size={20} />
            </div>

            <div className="temp-category-info">
              <strong>{category.name}</strong>
              <span>{category.description}</span>
              <small>
                {category.files.toLocaleString("pt-BR")} arquivos
              </small>
            </div>

            <strong className="temp-category-size">
              {formatBytes(category.bytes)}
            </strong>
          </label>
        ))}
      </section>

      {error && (
        <div className="temp-message temp-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="temp-message temp-success">
          <CheckCircle2 size={18} />
          <div>
            <strong>Limpeza concluída</strong>
            <span>
              {result.deleted_files} arquivos removidos ·{" "}
              {formatBytes(result.freed_bytes)} liberados
              {result.failed_files > 0 &&
                ` · ${result.failed_files} arquivos não puderam ser removidos`}
            </span>
          </div>
        </div>
      )}

      <section className="temp-bottom">
        <div>
          <strong>Pronto para limpar?</strong>
          <span>
            Os arquivos em uso ou sem permissão serão ignorados.
          </span>
        </div>

        <button
          className="temp-clean-button"
          onClick={clean}
          disabled={
            !scan ||
            selected.length === 0 ||
            selectedBytes === 0 ||
            cleaning ||
            loading
          }
        >
          {cleaning ? (
            <LoaderCircle className="temp-spin" size={17} />
          ) : (
            <Trash2 size={17} />
          )}
          {cleaning ? "Limpando..." : "Limpar selecionados"}
        </button>
      </section>

      <p className="temp-disclaimer">
        A análise é informativa. O espaço efetivamente liberado pode variar,
        pois alguns arquivos podem estar em uso pelo Windows.
      </p>
    </div>
  );
}