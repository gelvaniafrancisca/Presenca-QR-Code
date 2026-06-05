import "./MinhasNotas.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  BookOpen,
  Clock3,
  TrendingUp,
  User,
  LogOut,
  Calendar,
  Clock,
  Activity,
  CheckCircle,
  XCircle,
  Award,
  Users,
  QrCode,
  Settings,
  HelpCircle,
  AlertCircle,
  BarChart3,
  Target,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function MinhasNotas() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const aluno = {
    id: 1,
    nome: "Ana Silva",
    email: "ana.silva@escola.com",
    turma: "MT-12",
    curso: "Tecnologia e Sistemas de Informação",
    mediaGeral: 15.5,
    foto: "https://i.pravatar.cc/150?img=1",
    matricula: "20260001",
  };

  const disciplinas = [
    { 
      id: 1, 
      nome: "Programação Web", 
      notaProva: 14,
      notaTrabalho: 16,
      notaParticipacao: 15,
      notaAssiduidade: 18,
      notaPontualidade: 17,
      notaFinal: 15.5,
      faltas: 2,
      status: "aprovado",
      Formador: "Lúcio Oliveira",
      classificacao: "bom"
    },
    { 
      id: 2, 
      nome: "Banco de Dados", 
      notaProva: 12,
      notaTrabalho: 11,
      notaParticipacao: 13,
      notaAssiduidade: 10,
      notaPontualidade: 12,
      notaFinal: 11.8,
      faltas: 4,
      status: "aprovado",
      Formador: "Lucio Oliveira",
      classificacao: "suficiente"
    },
    { 
      id: 3, 
      nome: "Estrutura de Dados", 
      notaProva: 15,
      notaTrabalho: 14,
      notaParticipacao: 16,
      notaAssiduidade: 17,
      notaPontualidade: 15,
      notaFinal: 15.2,
      faltas: 0,
      status: "aprovado",
      Formador: "Lucio Oliveira",
      classificacao: "bom"
    },
    { 
      id: 4, 
      nome: "Engenharia Software", 
      notaProva: 13,
      notaTrabalho: 12,
      notaParticipacao: 14,
      notaAssiduidade: 11,
      notaPontualidade: 13,
      notaFinal: 12.7,
      faltas: 2,
      status: "aprovado",
      Formador: "Lúcio Oliveira",
      classificacao: "suficiente"
    },
    { 
      id: 5, 
      nome: "Sistemas Operativos", 
      notaProva: 10,
      notaTrabalho: 11,
      notaParticipacao: 9,
      notaAssiduidade: 8,
      notaPontualidade: 10,
      notaFinal: 9.8,
      faltas: 3,
      status: "recuperacao",
      Formador: "Lucio Oliveira",
      classificacao: "insuficiente"
    },
  ];

  const pesos = {
    prova: 0.35,
    trabalho: 0.25,
    participacao: 0.15,
    assiduidade: 0.15,
    pontualidade: 0.10
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "aprovado": return <CheckCircle size={14} />;
      case "recuperacao": return <AlertCircle size={14} />;
      default: return <XCircle size={14} />;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case "aprovado": return "Aprovado";
      case "recuperacao": return "Recuperação";
      default: return "Reprovado";
    }
  };

  const getClassificacaoText = (classificacao) => {
    switch(classificacao) {
      case "excelente": return "Excelente";
      case "bom": return "Bom";
      case "suficiente": return "Suficiente";
      default: return "Insuficiente";
    }
  };

  const getNotaColor = (nota) => {
    if (nota >= 18) return "excelente";
    if (nota >= 14) return "bom";
    if (nota >= 10) return "suficiente";
    return "insuficiente";
  };

  const aprovados = disciplinas.filter(d => d.status === "aprovado").length;
  const recuperacao = disciplinas.filter(d => d.status === "recuperacao").length;
  const reprovados = disciplinas.filter(d => d.status === "reprovado").length;

  return (
    <div className="minhas-notas-container">
      {/* Sidebar do Aluno */}
      <aside className="minhas-notas-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <QrCode size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Área do Aluno</span>
            </div>
          </div>
        </div>

        <div className="user-info-sidebar">
          <div className="user-avatar">
            <img src={aluno.foto} alt={aluno.nome} />
          </div>
          <div className="user-details-sidebar">
            <h4>{aluno.nome}</h4>
            <span>{aluno.turma}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/aluno" className="nav-link">
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/Minhasnotas" className="nav-link active">
            <TrendingUp size={20} />
            <span>Minhas Notas</span>
          </NavLink>

          <NavLink to="/alunohorario" className="nav-link">
            <Clock3 size={20} />
            <span>Meu Horário</span>
          </NavLink>

          <NavLink to="/aluno/perfil" className="nav-link">
            <User size={20} />
            <span>Meu Perfil</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-settings">
            <Settings size={20} />
          </button>
          <button className="sidebar-help">
            <HelpCircle size={20} />
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="minhas-notas-main">
        <header className="minhas-notas-header">
          <div className="header-welcome">
            <h2>Minhas Notas</h2>
            <p>Acompanhe seu desempenho acadêmico</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Sair</span>
            </button>
          </div>
        </header>

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>Olá, <span>{aluno.nome}</span>!</h1>
            <p>Visualize suas notas e acompanhe seu progresso</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                {aluno.turma}
              </span>
              <span className="quick-stat">
                <Calendar size={14} />
                1º Semestre 2026
              </span>
            </div>
          </div>
          <div className="datetime-card">
            <Calendar size={16} />
            <span>{currentTime.toLocaleDateString('pt-PT')}</span>
            <div className="separator"></div>
            <Clock size={16} />
            <span>{currentTime.toLocaleTimeString('pt-PT')}</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon media-gradient">
              <Award size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{aluno.mediaGeral.toFixed(1)}</div>
              <div className="stat-label">Média Geral</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>valores/20</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon aprovados-gradient">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{aprovados}</div>
              <div className="stat-label">Disciplinas Aprovadas</div>
              <div className="stat-trend up">
                <span>(≥10 valores)</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon recuperacao-gradient">
              <AlertCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{recuperacao}</div>
              <div className="stat-label">Em Recuperação</div>
              <div className="stat-trend neutral">
                <span>Nota entre 10-14</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon disciplinas-gradient">
              <BookOpen size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{disciplinas.length}</div>
              <div className="stat-label">Total Disciplinas</div>
              <div className="stat-trend neutral">
                <span>Matriculado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabela de Notas por Disciplina */}
        <div className="notas-table-container">
          <div className="table-header">
            <div className="table-title">
              <h3>Boletim de Notas</h3>
              <p>Detalhamento das notas por disciplina e critérios de avaliação</p>
            </div>
          </div>

          {/* Legenda de Pesos */}
          <div className="pesos-legenda">
            <div className="pesos-title">
              <Target size={14} />
              <span>Pesos dos Critérios de Avaliação:</span>
            </div>
            <div className="pesos-items">
              <div className="peso-item">
                <span className="peso-cor prova"></span>
                <span>Prova: {pesos.prova * 100}%</span>
              </div>
              <div className="peso-item">
                <span className="peso-cor trabalho"></span>
                <span>Trabalho: {pesos.trabalho * 100}%</span>
              </div>
              <div className="peso-item">
                <span className="peso-cor participacao"></span>
                <span>Participação: {pesos.participacao * 100}%</span>
              </div>
              <div className="peso-item">
                <span className="peso-cor assiduidade"></span>
                <span>Assiduidade: {pesos.assiduidade * 100}%</span>
              </div>
              <div className="peso-item">
                <span className="peso-cor pontualidade"></span>
                <span>Pontualidade: {pesos.pontualidade * 100}%</span>
              </div>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Disciplina</th>
                  <th>Formador</th>
                  <th>Prova<br/><span className="th-sub">(35%)</span></th>
                  <th>Trabalho<br/><span className="th-sub">(25%)</span></th>
                  <th>Participação<br/><span className="th-sub">(15%)</span></th>
                  <th>Assiduidade<br/><span className="th-sub">(15%)</span></th>
                  <th>Pontualidade<br/><span className="th-sub">(10%)</span></th>
                  <th>Faltas</th>
                  <th>Nota<br/>Final</th>
                  <th>Classificação</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {disciplinas.map((disciplina) => {
                  const notaColor = getNotaColor(disciplina.notaFinal);
                  
                  return (
                    <tr key={disciplina.id}>
                      <td className="disciplina-info">
                        <div className="disciplina-avatar">
                          {disciplina.nome.charAt(0)}
                        </div>
                        <div className="disciplina-nome">
                          <strong>{disciplina.nome}</strong>
                        </div>
                      </td>
                      <td>
                        <span className="Formador-badge">{disciplina.Formador}</span>
                      </td>
                      <td>
                        <span className={`nota-valor ${getNotaColor(disciplina.notaProva)}`}>
                          {disciplina.notaProva}
                        </span>
                      </td>
                      <td>
                        <span className={`nota-valor ${getNotaColor(disciplina.notaTrabalho)}`}>
                          {disciplina.notaTrabalho}
                        </span>
                      </td>
                      <td>
                        <span className={`nota-valor ${getNotaColor(disciplina.notaParticipacao)}`}>
                          {disciplina.notaParticipacao}
                        </span>
                      </td>
                      <td>
                        <span className={`nota-valor ${getNotaColor(disciplina.notaAssiduidade)}`}>
                          {disciplina.notaAssiduidade}
                        </span>
                      </td>
                      <td>
                        <span className={`nota-valor ${getNotaColor(disciplina.notaPontualidade)}`}>
                          {disciplina.notaPontualidade}
                        </span>
                      </td>
                      <td>
                        <div className="faltas-info">
                          <span className="faltas-count">{disciplina.faltas}</span>
                        </div>
                      </td>
                      <td>
                        <div className={`nota-final ${notaColor}`}>
                          <strong>{disciplina.notaFinal.toFixed(1)}</strong>
                          <span className="nota-max">/20</span>
                        </div>
                      </td>
                      <td>
                        <span className={`classificacao-badge ${disciplina.classificacao}`}>
                          {getClassificacaoText(disciplina.classificacao)}
                        </span>
                      </td>
                      <td>
                        <div className={`status-badge ${disciplina.status}`}>
                          {getStatusIcon(disciplina.status)}
                          <span>{getStatusText(disciplina.status)}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legenda de Classificação */}
          <div className="legenda-container">
            <div className="legenda-title">
              <Award size={16} />
              <span>Legenda de Classificação:</span>
            </div>
            <div className="legenda-items">
              <div className="legenda-item">
                <div className="legenda-cor excelente"></div>
                <span>Excelente (18-20)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor bom"></div>
                <span>Bom (14-17.9)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor suficiente"></div>
                <span>Suficiente (10-13.9)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor insuficiente"></div>
                <span>Insuficiente (&lt;10)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resumo de Desempenho */}
        <div className="resumo-desempenho">
          <div className="resumo-header">
            <BarChart3 size={18} />
            <span>Resumo de Desempenho</span>
          </div>
          <div className="resumo-grid">
            <div className="resumo-item">
              <div className="resumo-icon green">
                <CheckCircle size={20} />
              </div>
              <div>
                <strong>{aprovados}</strong>
                <span>Disciplinas Aprovadas</span>
              </div>
            </div>
            <div className="resumo-item">
              <div className="resumo-icon yellow">
                <AlertCircle size={20} />
              </div>
              <div>
                <strong>{recuperacao}</strong>
                <span>Disciplinas em Recuperação</span>
              </div>
            </div>
            <div className="resumo-item">
              <div className="resumo-icon red">
                <XCircle size={20} />
              </div>
              <div>
                <strong>{reprovados}</strong>
                <span>Disciplinas Reprovadas</span>
              </div>
            </div>
            <div className="resumo-item">
              <div className="resumo-icon blue">
                <Award size={20} />
              </div>
              <div>
                <strong>{aluno.mediaGeral.toFixed(1)}</strong>
                <span>Média Geral</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}