
import { useState } from "react";
import "./App.css";

function App() {
  const [pagina, setPagina] = useState("Início");

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="logo">
          <span>⚡</span>
         NEXUS OPTIMIZER
        </div>

        <div className="menu">

          <p className="menu-title">APLICATIVO</p>

          <button
            className={pagina === "Início" ? "active" : ""}
             onClick={() => setPagina("Início")}
            >
            Início
          </button>

          <button onClick={() => setPagina("Minha licença")}>
            Minha licença
          </button>

          <button onClick={() => setPagina("Análise do PC")}>
            Análise do PC
          </button>

          <p className="menu-title">OTIMIZAÇÕES</p>

          <button onClick={() => setPagina("Ajustes")}>
            Ajustes
          </button>

          <button onClick={() => setPagina("Hardware")}>
            Hardware
          </button>

          <button onClick={() => setPagina("BIOS")}>
            BIOS
          </button>

          <button onClick={() => setPagina("Limpeza")}>
            Limpeza
          </button>

          <button onClick={() => setPagina("Jogos")}>
            Jogos
          </button>

        </div>

      </aside>

      <main className="main-content">
        <h1>{pagina}</h1>
        <p>Bem-vindo ao seu otimizador!</p>
      </main>

    </div>
  );
}

export default App;
