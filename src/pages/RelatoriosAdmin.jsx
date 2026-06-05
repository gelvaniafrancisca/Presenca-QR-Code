import "./RelatoriosAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  FileBarChart,
  ArrowLeft,
  Download,
  Calendar,
  Users,
  GraduationCap,
  School,
  BookOpen,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Award,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  Filter,
} from "lucide-react";
import { useState } from "react";

export default function RelatoriosAdmin() {
  const navigate = useNavigate();
  const [periodo, setPeriodo] = useState("ano");
  const [tipoRelatorio, setTipoRelatorio] = useState("geral");

  const dados = {
    alunos: 320,
    alunosAtivos: 298,
    alunosInativos: 22,
    formadores: 18,
    formadoresAtivos: 16,
    turmas: 12,
    turmasAtivas: 10,
    cursos: 5,
    aprovados: 272,
    reprovados: 48,
    taxaAprovacao: 85,
    mediaGeral: 14.2,
    presencaMedia: 87,
  };

  const relatoriosDisponiveis = [
    { id: 1, nome: "Relatório de Alunos", descricao: "Lista completa de alunos matriculados", icone: <Users size={20} />, cor: "#3b82f6" },
    { id: 2, nome: "Relatório de Formadores", descricao: "Dados dos formadores ativos", icone: <GraduationCap size={20} />, cor: "#8b5cf6" },
    { id: 3, nome: "Relatório de Turmas", descricao: "Informações das turmas", icone: <School size={20} />, cor: "#10b981" },
    { id: 4, nome: "Relatório de Cursos", descricao: "Detalhes dos cursos oferecidos", icone: <BookOpen size={20} />, cor: "#f59e0b" },
    { id: 5, nome: "Relatório de Notas", descricao: "Desempenho acadêmico por aluno", icone: <BarChart3 size={20} />, cor: "#ec4899" },
    { id: 6, nome: "Relatório de Presenças", descricao: "Frequência e assiduidade", icone: <Activity size={20} />, cor: "#06b6d4" },
  ];

  const handleExportar = () => {
    alert("Relatório exportado com sucesso!");
  };

  const handleGerarRelatorio = () => {
    alert(`Gerando relatório ${tipoRelatorio} para o período selecionado`);
  };

  return (
    <div className="relatorios-container">
      {/* Sidebar do Admin */}
      <aside className="relatorios-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <FileBarChart size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Relatórios</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <BarChart3 size={24} />
          </div>
          <div className="info-text">
            <h4>Sistema de Relatórios</h4>
            <p>Análise completa de dados</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-link" onClick={() => navigate("/dashboardadmin")}>
            <ArrowLeft size={20} />
            <span>Voltar ao Dashboard</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="date-info">
            <Calendar size={16} />
            <span>{new Date().toLocaleDateString('pt-PT')}</span>
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="relatorios-main">
        <header className="relatorios-header">
          <div className="header-title">
            <h1>Relatórios do Sistema</h1>
            <p>Análise completa e estatísticas da plataforma</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-export" onClick={handleExportar}>
              <Download size={18} />
              <span>Exportar Todos</span>
            </button>
          </div>
        </header>

        {/* Filtros */}
        <div className="filtros-section">
          <div className="filtros-header">
            <Filter size={18} />
            <span>Filtros de Relatórios</span>
          </div>
          <div className="filtros-grid">
            <div className="filtro-group">
              <label>Tipo de Relatório</label>
              <select value={tipoRelatorio} onChange={(e) => setTipoRelatorio(e.target.value)}>
                <option value="geral">Relatório Geral</option>
                <option value="alunos">Relatório de Alunos</option>
                <option value="formadores">Relatório de Formadores</option>
                <option value="turmas">Relatório de Turmas</option>
                <option value="notas">Relatório de Notas</option>
                <option value="presencas">Relatório de Presenças</option>
              </select>
            </div>
            <div className="filtro-group">
              <label>Período</label>
              <select value={periodo} onChange={(e) => setPeriodo(e.target.value)}>
                <option value="mes">Este Mês</option>
                <option value="trimestre">Este Trimestre</option>
                <option value="semestre">Este Semestre</option>
                <option value="ano">Este Ano</option>
                <option value="todos">Todos os Períodos</option>
              </select>
            </div>
            <div className="filtro-group">
              <label>&nbsp;</label>
              <button className="btn-gerar" onClick={handleGerarRelatorio}>
                <BarChart3 size={18} />
                <span>Gerar Relatório</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cards Estatísticos */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon alunos-bg">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{dados.alunos}</div>
              <div className="stat-label">Total de Alunos</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>{dados.alunosAtivos} ativos</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon aprovados-bg">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{dados.aprovados}</div>
              <div className="stat-label">Alunos Aprovados</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>{dados.taxaAprovacao}% taxa</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon reprovados-bg">
              <XCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{dados.reprovados}</div>
              <div className="stat-label">Alunos Reprovados</div>
              <div className="stat-trend down">
                <TrendingDown size={12} />
                <span>{Math.round((dados.reprovados / dados.alunos) * 100)}% taxa</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-bg">
              <Award size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{dados.mediaGeral}</div>
              <div className="stat-label">Média Geral</div>
              <div className="stat-trend neutral">
                <span>valores/20</span>
              </div>
            </div>
          </div>
        </div>

        {/* Relatórios Disponíveis */}
        <div className="relatorios-grid">
          <div className="section-header">
            <h3>Relatórios Disponíveis</h3>
            <p>Selecione um relatório para visualizar ou exportar</p>
          </div>
          <div className="cards-relatorios">
            {relatoriosDisponiveis.map(rel => (
              <div key={rel.id} className="relatorio-card">
                <div className="relatorio-icon" style={{ backgroundColor: `${rel.cor}20`, color: rel.cor }}>
                  {rel.icone}
                </div>
                <div className="relatorio-info">
                  <h4>{rel.nome}</h4>
                  <p>{rel.descricao}</p>
                </div>
                <button className="relatorio-btn">
                  <Download size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tabela de Resumo */}
        <div className="tabela-container">
          <div className="tabela-header">
            <h3>Resumo Estatístico Detalhado</h3>
            <button className="btn-export-tabela">
              <Download size={16} />
              <span>Exportar</span>
            </button>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Indicador</th>
                  <th>Quantidade</th>
                  <th>Percentual</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Total de Alunos</td>
                  <td>{dados.alunos}</td>
                  <td>100%</td>
                  <td><span className="status-badge info">Total</span></td>
                </tr>
                <tr>
                  <td>Alunos Ativos</td>
                  <td>{dados.alunosAtivos}</td>
                  <td>{Math.round((dados.alunosAtivos / dados.alunos) * 100)}%</td>
                  <td><span className="status-badge success">Ativos</span></td>
                </tr>
                <tr>
                  <td>Alunos Inativos</td>
                  <td>{dados.alunosInativos}</td>
                  <td>{Math.round((dados.alunosInativos / dados.alunos) * 100)}%</td>
                  <td><span className="status-badge warning">Inativos</span></td>
                </tr>
                <tr>
                  <td>Total de Formadores</td>
                  <td>{dados.formadores}</td>
                  <td>100%</td>
                  <td><span className="status-badge info">Total</span></td>
                </tr>
                <tr>
                  <td>Formadores Ativos</td>
                  <td>{dados.formadoresAtivos}</td>
                  <td>{Math.round((dados.formadoresAtivos / dados.formadores) * 100)}%</td>
                  <td><span className="status-badge success">Ativos</span></td>
                </tr>
                <tr>
                  <td>Total de Turmas</td>
                  <td>{dados.turmas}</td>
                  <td>100%</td>
                  <td><span className="status-badge info">Total</span></td>
                </tr>
                <tr>
                  <td>Turmas Ativas</td>
                  <td>{dados.turmasAtivas}</td>
                  <td>{Math.round((dados.turmasAtivas / dados.turmas) * 100)}%</td>
                  <td><span className="status-badge success">Ativas</span></td>
                </tr>
                <tr>
                  <td>Total de Cursos</td>
                  <td>{dados.cursos}</td>
                  <td>100%</td>
                  <td><span className="status-badge info">Total</span></td>
                </tr>
                <tr>
                  <td>Alunos Aprovados</td>
                  <td>{dados.aprovados}</td>
                  <td>{dados.taxaAprovacao}%</td>
                  <td><span className="status-badge success">Aprovados</span></td>
                </tr>
                <tr>
                  <td>Alunos Reprovados</td>
                  <td>{dados.reprovados}</td>
                  <td>{Math.round((dados.reprovados / dados.alunos) * 100)}%</td>
                  <td><span className="status-badge error">Reprovados</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumo Rápido */}
        <div className="resumo-rapido">
          <div className="resumo-header">
            <PieChart size={18} />
            <span>Resumo Rápido</span>
          </div>
          <div className="resumo-grid">
            <div className="resumo-item">
              <div className="resumo-label">
                <Activity size={14} />
                <span>Taxa de Presença</span>
              </div>
              <div className="resumo-valor">{dados.presencaMedia}%</div>
              <div className="resumo-bar">
                <div className="resumo-fill" style={{ width: `${dados.presencaMedia}%` }}></div>
              </div>
            </div>
            <div className="resumo-item">
              <div className="resumo-label">
                <Award size={14} />
                <span>Taxa de Aprovação</span>
              </div>
              <div className="resumo-valor">{dados.taxaAprovacao}%</div>
              <div className="resumo-bar">
                <div className="resumo-fill success" style={{ width: `${dados.taxaAprovacao}%` }}></div>
              </div>
            </div>
            <div className="resumo-item">
              <div className="resumo-label">
                <Clock size={14} />
                <span>Média Geral</span>
              </div>
              <div className="resumo-valor">{dados.mediaGeral}/20</div>
              <div className="resumo-bar">
                <div className="resumo-fill info" style={{ width: `${(dados.mediaGeral / 20) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}