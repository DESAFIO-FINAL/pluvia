
import {
  CloudRain,
  Sun,
  Droplets,
  Sprout,
  Bell,
  ChevronDown,
  MapPin,
  CloudSun,
  CalendarDays,
} from 'lucide-react'

import './App.css'

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <a href="/" className="brand">
          <div className="brand-icon">
            <Droplets size={25} />
          </div>
          <span>pluvia</span>
        </a>

        <nav className="navigation">
          <a href="#" className="active">Visão geral</a>
          <a href="#">Minhas propriedades</a>
          <a href="#">Histórico climático</a>
        </nav>

        <div className="user-area">
          <button className="notification-button">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
          <div className="user-avatar">J</div>
          <span className="user-name">João</span>
          <ChevronDown size={16} />
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <div>
            <p className="eyebrow">QUARTA-FEIRA, 09 DE DEZEMBRO</p>
            <h1>Bom dia, João! <span>☀️</span></h1>
            <p className="welcome-description">
              Acompanhe as condições climáticas e cuide melhor da sua produção.
            </p>
          </div>

          <button className="property-selector">
            <MapPin size={18} />
            <span>Fazenda Boa Vista</span>
            <ChevronDown size={17} />
          </button>
        </section>

        <section className="property-banner">
          <div className="property-info">
            <span className="property-label">SUA PROPRIEDADE</span>
            <h2>Fazenda Boa Vista</h2>
            <p><MapPin size={15} /> Esteio, Rio Grande do Sul</p>
          </div>
          <div className="property-crop">
            <Sprout size={35} />
            <div>
              <span>Cultura principal</span>
              <strong>Milho</strong>
            </div>
          </div>
        </section>

        <section className="section-heading">
          <div>
            <h2>Resumo climático</h2>
            <p>Veja como estão as condições na sua propriedade.</p>
          </div>
          <span className="updated-label">
            <CalendarDays size={15} /> Dados demonstrativos
          </span>
        </section>

        <section className="metrics-grid">
          <article className="metric-card">
            <div className="metric-top">
              <span>Precipitação</span>
              <div className="metric-icon blue"><CloudRain size={21} /></div>
            </div>
            <strong className="metric-value">12 mm</strong>
            <span className="metric-description">Acumulado nos últimos 7 dias</span>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span>Temperatura</span>
              <div className="metric-icon orange"><Sun size={21} /></div>
            </div>
            <strong className="metric-value">27°C</strong>
            <span className="metric-description">Temperatura atual demonstrativa</span>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span>Umidade do solo</span>
              <div className="metric-icon green"><Droplets size={21} /></div>
            </div>
            <strong className="metric-value">58%</strong>
            <span className="metric-description">Valor ilustrativo</span>
          </article>

          <article className="metric-card risk-card">
            <div className="metric-top">
              <span>Risco de estiagem</span>
              <div className="metric-icon yellow"><Sprout size={21} /></div>
            </div>
            <strong className="metric-value">Moderado</strong>
            <span className="risk-indicator">
              <span></span> Atenção às condições climáticas
            </span>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel forecast-panel">
            <div className="panel-heading">
              <div>
                <h2>Previsão do tempo</h2>
                <p>Próximos dias na sua região</p>
              </div>
              <CloudSun size={25} />
            </div>

            <div className="forecast-list">
              <div className="forecast-day">
                <span>Hoje</span>
                <CloudSun size={25} />
                <strong>27°</strong>
                <span>18°</span>
                <small>20%</small>
              </div>
              <div className="forecast-day">
                <span>Quinta</span>
                <CloudRain size={25} />
                <strong>25°</strong>
                <span>17°</span>
                <small>70%</small>
              </div>
              <div className="forecast-day">
                <span>Sexta</span>
                <Sun size={25} />
                <strong>29°</strong>
                <span>19°</span>
                <small>10%</small>
              </div>
              <div className="forecast-day">
                <span>Sábado</span>
                <CloudSun size={25} />
                <strong>26°</strong>
                <span>18°</span>
                <small>30%</small>
              </div>
              <div className="forecast-day">
                <span>Domingo</span>
                <CloudRain size={25} />
                <strong>24°</strong>
                <span>16°</span>
                <small>60%</small>
              </div>
            </div>
            <p className="demo-note">Previsão fictícia para demonstração da interface.</p>
          </article>

          <article className="panel alert-panel">
            <div className="panel-heading">
              <div>
                <h2>Alertas e recomendações</h2>
                <p>Cuidados com sua produção</p>
              </div>
              <Bell size={22} />
            </div>

            <div className="alert-content">
              <div className="alert-symbol">
                <Droplets size={22} />
              </div>
              <div>
                <strong>Atenção à disponibilidade de água</strong>
                <p>
                  Acompanhe a previsão de chuvas e planeje o uso dos recursos
                  hídricos da propriedade.
                </p>
                <span>Alerta demonstrativo</span>
              </div>
            </div>
          </article>
        </section>

        <footer className="footer">
          <Sprout size={17} />
          <span>Pluvia — Mais informação para cuidar da sua terra.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
