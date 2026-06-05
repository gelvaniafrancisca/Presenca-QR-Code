import "./DashboardAdmin.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  School,
  FileBarChart,
  Settings,
  LogOut,
  Bell,
  Search,
  Calendar,
  Clock,
  Activity,
  TrendingUp,
  UserPlus,
  UserCheck,
  AlertCircle,
  BarChart3,
  ChevronRight,
  QrCode,
  HelpCircle,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function DashboardAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const admin = {
    nome: "Administrador",
    email: "admin@qrsistema.com",
    foto: "https://i.pravatar.cc/150?img=8",
    
  };

  const dados = {
    alunos: 320,
    formadores: 18,
    turmas: 12,
    cursos: 5,
    alunosAtivos: 298,
    alunosInativos: 22,
    formadoresAtivos: 16,
    formadoresInativos: 2,
    turmasAtivas: 10,
    turmasInativas: 2,
  };

  const notificacoes = [
    { id: 1, mensagem: "Novo aluno registado no sistema", data: "Hoje, 10:30", lida: false, tipo: "success" },
    { id: 2, mensagem: "Formador solicita alteração de horário", data: "Hoje, 09:15", lida: false, tipo: "warning" },
    { id: 3, mensagem: "Relatório mensal disponível para download", data: "Ontem, 16:20", lida: true, tipo: "info" },
    { id: 4, mensagem: "Nova turma criada com sucesso", data: "02/12/2024", lida: false, tipo: "success" },
  ];

  const atividadesRecentes = [
    { id: 1, acao: "Novo aluno adicionado", usuario: "Admin", data: "Hoje, 10:30", detalhe: "João Silva" },
    { id: 2, acao: "Turma TDS-2024 atualizada", usuario: "Admin", data: "Hoje, 09:15", detalhe: "Horário ajustado" },
    { id: 3, acao: "Formador registado", usuario: "Admin", data: "Ontem, 16:20", detalhe: "Maria Santos" },
    { id: 4, acao: "Novo curso criado", usuario: "Admin", data: "02/12/2024", detalhe: "Cloud Computing" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const unreadCount = notificacoes.filter(n => !n.lida).length;

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  return (
    <div className="admin-container">
      {/* Sidebar do Admin */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <QrCode size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Administração</span>
            </div>
          </div>
        </div>

        <div className="user-info-sidebar">
          <div className="user-avatar">
            <img src={admin.foto} alt={admin.nome} />
          </div>
          <div className="user-details-sidebar">
            <h4>{admin.nome}</h4>
            <span>{admin.role}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboardadmin" className="nav-link active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/alunosadmin" className="nav-link">
            <Users size={20} />
            <span>Alunos</span>
          </NavLink>

          <NavLink to="/formadoresadmin" className="nav-link">
            <GraduationCap size={20} />
            <span>Formadores</span>
          </NavLink>

          <NavLink to="/turmasadmin" className="nav-link">
            <School size={20} />
            <span>Turmas</span>
          </NavLink>

          <NavLink to="/cursosadmin" className="nav-link">
            <BookOpen size={20} />
            <span>Cursos</span>
          </NavLink>

          <NavLink to="/relatoriosadmin" className="nav-link">
            <FileBarChart size={20} />
            <span>Relatórios</span>
          </NavLink>

          <NavLink to="/configuracoesadmin" className="nav-link">
            <Settings size={20} />
            <span>Configurações</span>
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
      <main className="admin-main">
        <header className="admin-header">
          <div className="header-search">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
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
                        <div className={`notification-icon ${notif.tipo}`}>
                          {notif.tipo === 'success' && <UserCheck size={14} />}
                          {notif.tipo === 'warning' && <AlertCircle size={14} />}
                          {notif.tipo === 'info' && <Bell size={14} />}
                        </div>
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
            <h1>Bem-vindo, <span>{admin.nome}</span>!</h1>
            <p>Painel de controlo do sistema - Visão geral e gestão completa</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                Sistema operacional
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
            <div className="stat-icon alunos-gradient">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{formatNumber(dados.alunos)}</div>
              <div className="stat-label">Total de Alunos</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>+12 este mês</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon formadores-gradient">
              <GraduationCap size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{formatNumber(dados.formadores)}</div>
              <div className="stat-label">Total de Formadores</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>+2 este mês</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon turmas-gradient">
              <School size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{formatNumber(dados.turmas)}</div>
              <div className="stat-label">Total de Turmas</div>
              <div className="stat-trend neutral">
                <span>{dados.turmasAtivas} ativas</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon cursos-gradient">
              <BookOpen size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{formatNumber(dados.cursos)}</div>
              <div className="stat-label">Total de Cursos</div>
              <div className="stat-trend neutral">
                <span>Ativos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gráficos e Resumos */}
        <div className="two-columns">
          {/* Resumo de Status */}
          <div className="status-card">
            <div className="card-header">
              <h3>Resumo de Status</h3>
              <button className="view-all">Ver detalhes</button>
            </div>
            <div className="status-list">
              <div className="status-item">
                <div className="status-info">
                  <Users size={16} />
                  <span>Alunos Ativos</span>
                </div>
                <div className="status-value">
                  <strong>{dados.alunosAtivos}</strong>
                  <span className="success">({Math.round((dados.alunosAtivos / dados.alunos) * 100)}%)</span>
                </div>
              </div>
              <div className="status-item">
                <div className="status-info">
                  <Users size={16} />
                  <span>Alunos Inativos</span>
                </div>
                <div className="status-value">
                  <strong>{dados.alunosInativos}</strong>
                  <span className="warning">({Math.round((dados.alunosInativos / dados.alunos) * 100)}%)</span>
                </div>
              </div>
              <div className="status-item">
                <div className="status-info">
                  <GraduationCap size={16} />
                  <span>Formadores Ativos</span>
                </div>
                <div className="status-value">
                  <strong>{dados.formadoresAtivos}</strong>
                  <span className="success">({Math.round((dados.formadoresAtivos / dados.formadores) * 100)}%)</span>
                </div>
              </div>
              <div className="status-item">
                <div className="status-info">
                  <GraduationCap size={16} />
                  <span>Formadores Inativos</span>
                </div>
                <div className="status-value">
                  <strong>{dados.formadoresInativos}</strong>
                  <span className="warning">({Math.round((dados.formadoresInativos / dados.formadores) * 100)}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Atividades Recentes */}
          <div className="atividades-card">
            <div className="card-header">
              <h3>Atividades Recentes</h3>
              <button className="view-all">Ver histórico</button>
            </div>
            <div className="atividades-list">
              {atividadesRecentes.map((atividade) => (
                <div key={atividade.id} className="atividade-item">
                  <div className="atividade-icon">
                    <Activity size={14} />
                  </div>
                  <div className="atividade-info">
                    <strong>{atividade.acao}</strong>
                    <p>{atividade.detalhe}</p>
                  </div>
                  <div className="atividade-meta">
                    <span className="atividade-usuario">{atividade.usuario}</span>
                    <span className="atividade-data">{atividade.data}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="acoes-rapidas">
          <div className="acoes-header">
            <h3>Ações Rápidas</h3>
            <p>Gerencie o sistema com um clique</p>
          </div>
          <div className="acoes-grid">
            <button className="acao-card" onClick={() => navigate("/alunosadmin")}>
              <div className="acao-icon">
                <UserPlus size={24} />
              </div>
              <div>
                <strong>Adicionar Aluno</strong>
                <span>Registar novo aluno</span>
              </div>
              <ChevronRight size={18} />
            </button>
            <button className="acao-card" onClick={() => navigate("/formadoresadmin")}>
              <div className="acao-icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <strong>Adicionar Formador</strong>
                <span>Registar novo formador</span>
              </div>
              <ChevronRight size={18} />
            </button>
            <button className="acao-card" onClick={() => navigate("/turmasadmin")}>
              <div className="acao-icon">
                <School size={24} />
              </div>
              <div>
                <strong>Criar Turma</strong>
                <span>Nova turma</span>
              </div>
              <ChevronRight size={18} />
            </button>
            <button className="acao-card" onClick={() => navigate("/cursosadmin")}>
              <div className="acao-icon">
                <BookOpen size={24} />
              </div>
              <div>
                <strong>Adicionar Curso</strong>
                <span>Novo curso</span>
              </div>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

       
        
      
      </main>
    </div>
  );
}