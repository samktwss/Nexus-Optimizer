
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Gamepad2,
  Gauge,
  HardDrive,
  LayoutDashboard,
  MemoryStick,
  Monitor,
  Package,
  Power,
  Settings,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import "./App.css";
import TempCleaner from "./TempCleaner";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, section: "GERAL" },
  { title: "Análise do PC", icon: Activity, section: "GERAL" },
  { title: "Otimizações", icon: Zap, section: "SISTEMA" },
  { title: "Hardware", icon: Cpu, section: "SISTEMA" },
  { title: "Jogos", icon: Gamepad2, section: "SISTEMA" },
  { title: "Limpeza", icon: HardDrive, section: "SISTEMA" },
  { title: "Minha licença", icon: ShieldCheck, section: "CONTA" },
  { title: "Configurações", icon: Settings, section: "CONTA" },
];

function App() {
  const [pagina, setPagina] = useState("Dashboard");

  const sections = ["GERAL", "SISTEMA", "CONTA"];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Zap size={23} fill="currentColor" />
          </div>
          <div>
            <h2>NEXUS</h2>
            <span>OPTIMIZER</span>
          </div>
        </div>

        <div className="sidebar-label">MENU PRINCIPAL</div>

        <nav className="navigation">
          {sections.map((section) => (
            <div className="nav-section" key={section}>
              <span className="section-title">{section}</span>

              {menuItems
                .filter((item) => item.section === section)
                .map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      className={`nav-item ${pagina === item.title ? "active" : ""}`}
                      onClick={() => setPagina(item.title)}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.title}</span>
                      {pagina === item.title && (
                        <span className="active-indicator" />
                      )}
                    </button>
                  );
                })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={19} />
            </div>
            <strong>Desbloqueie todo o potencial</strong>
            <p>Conheça os planos Pro e Plus.</p>
            <button onClick={() => setPagina("Minha licença")}>
              Ver planos <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="user-profile">
            <div className="avatar">N</div>
            <div className="user-info">
              <strong>Usuário NEXUS</strong>
              <span>Plano Free</span>
            </div>
            <Settings size={17} className="profile-settings" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={15} />
            <strong>{pagina}</strong>
          </div>

          <div className="topbar-actions">
            <div className="system-status">
              <span className="status-dot" />
              Sistema operacional
            </div>
            <button className="icon-button" aria-label="Notificações">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <div className="top-avatar">N</div>
          </div>
        </header>

        {pagina === "Dashboard" ? (
          <div className="dashboard-content">
            <section className="welcome-row">
              <div>
                <div className="eyebrow">
                  <Sparkles size={14} /> CENTRAL DE DESEMPENHO
                </div>
                <h1>Seu PC, no máximo <span>potencial.</span></h1>
                <p>
                  Gerencie, monitore e otimize seu computador em um só lugar.
                </p>
              </div>
              <div className="date-label">NEXUS SYSTEM / 01</div>
            </section>

            <section className="hero-card">
              <div className="hero-glow" />
              <div className="hero-content">
                <div className="hero-tag">
                  <span className="status-dot" /> SISTEMA PRONTO
                </div>
                <h2>Pronto para uma<br />nova experiência?</h2>
                <p>
                  Faça uma análise do seu computador e descubra oportunidades
                  para melhorar seu desempenho.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setPagina("Análise do PC")}
                >
                  <Zap size={17} fill="currentColor" />
                  Analisar meu PC
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="hero-visual">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="hero-core">
                  <Zap size={65} fill="currentColor" />
                </div>
                <div className="floating-chip chip-one">
                  <Activity size={16} /> PERFORMANCE
                </div>
                <div className="floating-chip chip-two">
                  <ShieldCheck size={16} /> SYSTEM SAFE
                </div>
              </div>
              <div className="hero-number">NEXUS / 2026</div>
            </section>

            <section className="section-heading">
              <div>
                <span className="eyebrow">VISÃO GERAL</span>
                <h2>Monitoramento do sistema</h2>
              </div>
              <span className="live-label">
                <span className="status-dot" /> DADOS DEMONSTRATIVOS
              </span>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon blue"><Cpu size={19} /></div>
                  <span>PROCESSADOR</span>
                </div>
                <h3>Xeon E5-1650 v4</h3>
                <p>Intel · 6 núcleos / 12 threads</p>
                <div className="stat-footer">
                  <span>Uso da CPU</span><strong>-- %</strong>
                </div>
                <div className="progress-track"><div className="progress-fill cpu-fill" /></div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon purple"><MemoryStick size={19} /></div>
                  <span>MEMÓRIA RAM</span>
                </div>
                <h3>16 GB</h3>
                <p>Memória instalada</p>
                <div className="stat-footer">
                  <span>Uso da memória</span><strong>-- %</strong>
                </div>
                <div className="progress-track"><div className="progress-fill ram-fill" /></div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon cyan"><Monitor size={19} /></div>
                  <span>PLACA DE VÍDEO</span>
                </div>
                <h3>RTX 3050</h3>
                <p>NVIDIA · 6 GB VRAM</p>
                <div className="stat-footer">
                  <span>Uso da GPU</span><strong>-- %</strong>
                </div>
                <div className="progress-track"><div className="progress-fill gpu-fill" /></div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon green"><HardDrive size={19} /></div>
                  <span>ARMAZENAMENTO</span>
                </div>
                <h3>Disco do sistema</h3>
                <p>Unidade principal · C:</p>
                <div className="stat-footer">
                  <span>Espaço utilizado</span><strong>-- GB</strong>
                </div>
                <div className="progress-track"><div className="progress-fill disk-fill" /></div>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel optimization-panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">RECOMENDAÇÕES</span>
                    <h2>Otimizações disponíveis</h2>
                  </div>
                  <button className="text-button" onClick={() => setPagina("Otimizações")}>
                    Ver todas <ChevronRight size={15} />
                  </button>
                </div>

                <div className="recommendation">
                  <div className="recommendation-icon"><Gauge size={19} /></div>
                  <div className="recommendation-text">
                    <strong>Otimizações de desempenho</strong>
                    <span>Configure recursos do Windows.</span>
                  </div>
                  <span className="recommendation-tag">DISPONÍVEL</span>
                </div>

                <div className="recommendation">
                  <div className="recommendation-icon purple"><Gamepad2 size={19} /></div>
                  <div className="recommendation-text">
                    <strong>Perfil para jogos</strong>
                    <span>Prepare o sistema para jogar.</span>
                  </div>
                  <span className="recommendation-tag">DISPONÍVEL</span>
                </div>

                <div className="recommendation">
                  <div className="recommendation-icon green"><Package size={19} /></div>
                  <div className="recommendation-text">
                    <strong>Limpeza do sistema</strong>
                    <span>Encontre arquivos que podem ser removidos.</span>
                  </div>
                  <span className="recommendation-tag">DISPONÍVEL</span>
                </div>
              </div>

              <div className="panel license-panel">
                <div className="license-top">
                  <div className="license-symbol"><ShieldCheck size={23} /></div>
                  <span className="free-badge">PLANO ATUAL</span>
                </div>
                <span className="eyebrow">SUA ASSINATURA</span>
                <h2>Free <span>Plan</span></h2>
                <p>Você está utilizando a versão gratuita da NEXUS.</p>
                <div className="license-divider" />
                <div className="license-detail">
                  <span>Status da licença</span>
                  <strong><CheckCircle2 size={14} /> Ativa</strong>
                </div>
                <button className="secondary-button" onClick={() => setPagina("Minha licença")}>
                  Gerenciar licença <ArrowUpRight size={15} />
                </button>
              </div>
            </section>

            <footer className="app-footer">
              <span>© 2026 NEXUS OPTIMIZER</span>
              <span>YOUR PC. YOUR PERFORMANCE. YOUR CONTROL.</span>
              <span>VERSION 0.1.0</span>
            </footer>
          </div>
                ) : pagina === "Limpeza" ? (
          <TempCleaner />
        ) : (
          <div className="empty-page">
            <div className="empty-icon"><Power size={30} /></div>
            <span className="eyebrow">NEXUS OPTIMIZER</span>
            <h1>{pagina}</h1>
            <p>Esta seção está sendo preparada e estará disponível em breve.</p>
            <button className="secondary-button" onClick={() => setPagina("Dashboard")}>
              Voltar ao Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
