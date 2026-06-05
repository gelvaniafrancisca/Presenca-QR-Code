import "./AlunoDashboard.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  BookOpen,
  Clock3,
  TrendingUp,
  User,
  LogOut,
  Bell,
  Calendar,
  Clock,
  Activity,
  CheckCircle,
  XCircle,
  Award,
  Users,
  ChevronRight,
  QrCode,
  Settings,
  HelpCircle,
  Star,
  FileText,
  AlertCircle as AlertCircleIcon,
  BarChart3,
  Target,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function AlunoDashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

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
    faltas: 3,
    totalFaltas: 8,
    presencaPercentual: 92,
    foto: "https://i.pravatar.cc/150?img=1",
    matricula: "20260001",
  };

  const disciplinas = [
    { id: 1, nome: "Programação Web", nota: 16, faltas: 1, status: "aprovado", professor: "Lúcio Oliveira" },
    { id: 2, nome: "Banco de Dados", nota: 14, faltas: 2, status: "aprovado", professor: "Maria Santos" },
    { id: 3, nome: "Estrutura de Dados", nota: 15, faltas: 0, status: "aprovado", professor: "Carlos Lima" },
    { id: 4, nome: "Engenharia Software", nota: 13, faltas: 2, status: "aprovado", professor: "Lúcio Oliveira" },
    { id: 5, nome: "Sistemas Operativos", nota: 12, faltas: 3, status: "recuperacao", professor: "Ana Costa" },
  ];

  const proximasAulas = [
    { id: 1, disciplina: "Programação Web", horario: "08:00 - 09:30", sala: "Lab 01", professor: "Lúcio Oliveira" },
    { id: 2, disciplina: "Banco de Dados", horario: "09:45 - 11:15", sala: "Lab 02", professor: "Maria Santos" },
    { id: 3, disciplina: "Estrutura de Dados", horario: "11:30 - 13:00", sala: "Lab 01", professor: "Carlos Lima" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getNotaColor = (nota) => {
    if (nota >= 16) return "excelente";
    if (nota >= 14) return "bom";
    if (nota >= 10) return "regular";
    return "baixo";
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "aprovado": return <CheckCircle size={14} />;
      case "recuperacao": return <AlertCircleIcon size={14} />;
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

  const notificacoes = [
    { id: 1, mensagem: "Nova nota lançada em Programação Web", data: "Hoje, 10:30", lida: false },
    { id: 2, mensagem: "Aula cancelada - Sistemas Operativos", data: "Ontem, 15:20", lida: false },
    { id: 3, mensagem: "Trabalho prático entregue com sucesso", data: "02/12/2026", lida: true },
  ];

  const unreadCount = notificacoes.filter(n => !n.lida).length;

  return (
    <div className="aluno-container">
      {/* Sidebar do Aluno */}
      <aside className="aluno-sidebar">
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
          <NavLink to="/aluno" className="nav-link active">
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          
          <NavLink to="/alunoturma" className="nav-link">
            <Users size={20} />
            <span>Minha Turma</span>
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
      <main className="aluno-main">
        <header className="aluno-header">
          <div className="header-welcome">
            <h2>Dashboard do Aluno</h2>
            <p>Bem-vindo de volta, <span>{aluno.nome}</span>!</p>
          </div>
          
          <div className="header-actions">
            <div className="notifications-wrapper">
              <button 
                className="icon-btn notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="notification-badge">{unreadCount}</span>
                )}
              </button>
              
              {showNotifications && (
                <div className="notifications-dropdown">
                  <div className="dropdown-header">
                    <h4>Notificações</h4>
                    <button className="mark-all-read">Marcar todas</button>
                  </div>
                  <div className="notifications-list">
                    {notificacoes.map(notif => (
                      <div key={notif.id} className={`notification-item ${!notif.lida ? 'unread' : ''}`}>
                        <div className="notification-content">
                          <p>{notif.mensagem}</p>
                          <span>{notif.data}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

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
            <p>Acompanhe seu desempenho acadêmico e mantenha-se informado</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                {aluno.turma}
              </span>
              <span className="quick-stat">
                <Calendar size={14} />
                Ano Letivo: 2026/2026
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
            <div className="stat-icon presenca-gradient">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{aluno.presencaPercentual}%</div>
              <div className="stat-label">Presença</div>
              <div className="stat-trend up">
                <span>Acima da média</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon faltas-gradient">
              <XCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{aluno.faltas}</div>
              <div className="stat-label">Faltas no Mês</div>
              <div className="stat-trend neutral">
                <span>Total: {aluno.totalFaltas}</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon disciplinas-gradient">
              <BookOpen size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{disciplinas.length}</div>
              <div className="stat-label">Disciplinas</div>
              <div className="stat-trend neutral">
                <span>Matriculado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progresso Acadêmico e Próximas Aulas */}
        <div className="two-columns">
          {/* Desempenho por Disciplina */}
          <div className="desempenho-card">
            <div className="card-header">
              <h3>
                <BarChart3 size={16} />
                <span>Desempenho por Disciplina</span>
              </h3>
              <button className="view-all">Ver todas</button>
            </div>
            <div className="disciplinas-list">
              {disciplinas.map(disciplina => (
                <div key={disciplina.id} className="disciplina-item">
                  <div className="disciplina-info">
                    <div className="disciplina-nome">
                      <strong>{disciplina.nome}</strong>
                      <span className="disciplina-professor">{disciplina.professor}</span>
                    </div>
                    <div className="disciplina-stats">
                      <div className="nota-disciplina">
                        <Star size={12} />
                        <span className={getNotaColor(disciplina.nota)}>
                          {disciplina.nota}
                        </span>
                      </div>
                      <div className={`status-disciplina ${disciplina.status}`}>
                        {getStatusIcon(disciplina.status)}
                        <span>{getStatusText(disciplina.status)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="progresso-disciplina">
                    <div className="progress-label">
                      <span>Progresso</span>
                      <span>{Math.round((disciplina.nota / 20) * 100)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className={`progress-fill ${getNotaColor(disciplina.nota)}`}
                        style={{ width: `${(disciplina.nota / 20) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Próximas Aulas */}
          <div className="aulas-card">
            <div className="card-header">
              <h3>
                <Clock3 size={16} />
                <span>Próximas Aulas</span>
              </h3>
              <button className="view-all">Ver horário completo</button>
            </div>
            <div className="aulas-list">
              {proximasAulas.map(aula => (
                <div key={aula.id} className="aula-item">
                  <div className="aula-horario">
                    <Clock size={16} />
                    <span>{aula.horario}</span>
                  </div>
                  <div className="aula-info">
                    <strong>{aula.disciplina}</strong>
                    <div className="aula-detalhes">
                      <span>{aula.professor}</span>
                      <span>•</span>
                      <span>{aula.sala}</span>
                    </div>
                  </div>
                  <ChevronRight size={16} className="aula-arrow" />
                </div>
              ))}
            </div>

            {/* Resumo de Presenças */}
            <div className="presenca-resumo">
              <div className="presenca-header">
                <Target size={16} />
                <span>Registo de Presenças</span>
              </div>
              <div className="presenca-stats">
                <div className="presenca-stat">
                  <CheckCircle size={20} />
                  <div>
                    <strong>{disciplinas.length * 20 - aluno.totalFaltas}</strong>
                    <span>Presenças</span>
                  </div>
                </div>
                <div className="presenca-stat">
                  <XCircle size={20} />
                  <div>
                    <strong>{aluno.totalFaltas}</strong>
                    <span>Faltas Totais</span>
                  </div>
                </div>
                <div className="presenca-stat">
                  <Clock size={20} />
                  <div>
                    <strong>{aluno.presencaPercentual}%</strong>
                    <span>Frequência</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Últimas Atividades */}
        <div className="atividades-card">
          <div className="card-header">
            <h3>
              <FileText size={16} />
              <span>Últimas Atividades</span>
            </h3>
            <button className="view-all">Ver histórico</button>
          </div>
          <div className="atividades-list">
            <div className="atividade-item">
              <div className="atividade-icon">
                <FileText size={16} />
              </div>
              <div className="atividade-info">
                <strong>Trabalho prático entregue</strong>
                <p>Programação Web - Projeto Final</p>
              </div>
              <div className="atividade-data">Hoje, 14:30</div>
            </div>
            <div className="atividade-item">
              <div className="atividade-icon">
                <CheckCircle size={16} />
              </div>
              <div className="atividade-info">
                <strong>Presença registada</strong>
                <p>Banco de Dados - Aula concluída</p>
              </div>
              <div className="atividade-data">Ontem, 11:15</div>
            </div>
            <div className="atividade-item">
              <div className="atividade-icon">
                <TrendingUp size={16} />
              </div>
              <div className="atividade-info">
                <strong>Nota publicada</strong>
                <p>Estrutura de Dados - Avaliação 2</p>
              </div>
              <div className="atividade-data">02/12/2026</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}