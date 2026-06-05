import "./Dashboard.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Pencil,
  BarChart3,
  Clock3,
  Users,
  UserCircle,
  Settings,
  Bell,
  CheckCircle,
  XCircle,
  LogOut,
  TrendingUp,
  QrCode,
  Camera,
  Download,
  Search,
  MoreVertical,
  Calendar,
  Clock,
  Award,
  UserCheck,
  UserX,
  School,
  Activity,
  AlertCircle,
  ChevronRight,
  Eye,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);
  
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Novo aluno registado no sistema", read: false, time: "5 minutos atrás", type: "info" },
    { id: 2, message: "QR Code da turma TDS-2024 foi atualizado", read: false, time: "1 hora atrás", type: "success" },
    { id: 3, message: "Relatório de presenças disponível para download", read: true, time: "2 horas atrás", type: "warning" },
    { id: 4, message: "Atualização do sistema disponível", read: false, time: "1 dia atrás", type: "info" },
  ]);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const alunos = [
    {
      
      nome: "Ana Silva",
      presente: true,
      justificativa: "-",
      faltas: 2,
      turma: "MD-12",
      foto: "https://i.pravatar.cc/150?img=1",
      horario: "08:30",
    },
    {
      
      nome: "Carlos Mendes",
      presente: false,
      justificativa: "Atestado Médico",
      faltas: 4,
      turma: "MD-12",
      foto: "https://i.pravatar.cc/150?img=2",
      horario: "--:--",
    },
    {
     
      nome: "Maria José",
      presente: true,
      justificativa: "-",
      faltas: 1,
      turma: "MD-12",
      foto: "https://i.pravatar.cc/150?img=3",
      horario: "08:28",
    },
    {
      
      nome: "Pedro Santos",
      presente: false,
      justificativa: "Motivo Pessoal",
      faltas: 3,
      turma: "MD-12",
      foto: "https://i.pravatar.cc/150?img=4",
      horario: "--:--",
    },
    {
      
      nome: "Sofia Costa",
      presente: true,
      justificativa: "-",
      faltas: 0,
      turma: "MD-12",
      foto: "https://i.pravatar.cc/150?img=5",
      horario: "08:29",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleQRScan = () => {
    console.log("Abrindo scanner de QR Code");
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const presentes = alunos.filter(aluno => aluno.presente).length;
  const ausentes = alunos.filter(aluno => !aluno.presente).length;
  const percentualPresenca = ((presentes / alunos.length) * 100).toFixed(1);

  const filteredAlunos = alunos.filter(aluno => {
    const matchesSearch = aluno.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || 
      (filterStatus === "present" && aluno.presente) ||
      (filterStatus === "absent" && !aluno.presente);
    return matchesSearch && matchesFilter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle size={14} />;
      case 'warning': return <AlertCircle size={14} />;
      default: return <Bell size={14} />;
    }
  };

  return (
    <div className="dashboard-container">
    
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <QrCode size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Sistema de Controlo</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className="nav-link active">
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/NotasAlunos" className="nav-link">
            <Pencil size={20} />
            <span>Notas dos Alunos</span>
          </NavLink>

          <NavLink to="/relatorios" className="nav-link">
            <BarChart3 size={20} />
            <span>Relatórios</span>
          </NavLink>

          <NavLink to="/horarios" className="nav-link">
            <Clock3 size={20} />
            <span>Horários</span>
          </NavLink>

          <NavLink to="/Turmas" className="nav-link">
            <School size={20} />
            <span>Turmas</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <UserCircle size={42} />
            <div className="user-details">
              <p>Lúcio Oliveira</p>
              <span>Formador Principal</span>
            </div>
          </div>
          <button className="sidebar-settings">
            <Settings size={20} />
          </button>
        </div>
      </aside>

      
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-search">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar aluno por nome..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="header-actions">
            <div className="notifications-wrapper" ref={notificationRef}>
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
                    <div className="dropdown-title">
                      <Bell size={16} />
                      <h4>Notificações</h4>
                    </div>
                    {unreadCount > 0 && (
                      <button className="mark-all-read" onClick={markAllAsRead}>
                        <Eye size={12} />
                        <span>Marcar todas como lidas</span>
                      </button>
                    )}
                  </div>
                  
                  <div className="notifications-list">
                    {notifications.length > 0 ? (
                      notifications.map(notif => (
                        <div 
                          key={notif.id} 
                          className={`notification-item ${!notif.read ? 'unread' : ''}`}
                          onClick={() => markAsRead(notif.id)}
                        >
                          <div className={`notification-icon ${notif.type}`}>
                            {getNotificationIcon(notif.type)}
                          </div>
                          <div className="notification-content">
                            <p className="notification-message">{notif.message}</p>
                            <span className="notification-time">{notif.time}</span>
                          </div>
                          {!notif.read && <div className="unread-dot"></div>}
                        </div>
                      ))
                    ) : (
                      <div className="no-notifications">
                        <Bell size={32} />
                        <p>Nenhuma notificação</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button className="btn-qr-scan" onClick={handleQRScan}>
              <Camera size={16} />
              <span>Scanear QR Code</span>
            </button>

            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Terminar Sessão</span>
            </button>
          </div>
        </header>

   
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>Bem-vindo, <span>Lúcio Oliveira</span></h1>
            <p>Painel de controlo de presenças por QR Code</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                Turma Ativa: TDS-2024
              </span>
              <span className="quick-stat">
                <Users size={14} />
                Total Alunos: {alunos.length}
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

     
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon present-gradient">
              <UserCheck size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{presentes}</div>
              <div className="stat-label">Alunos Presentes</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>+12% hoje</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon absent-gradient">
              <UserX size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{ausentes}</div>
              <div className="stat-label">Alunos Ausentes</div>
              <div className="stat-trend down">
                <TrendingUp size={12} />
                <span>-5% hoje</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon turma-gradient">
              <School size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">3</div>
              <div className="stat-label">Turmas Ativas</div>
              <div className="stat-trend neutral">
                <span>Este semestre</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-gradient">
              <Award size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{percentualPresenca}%</div>
              <div className="stat-label">Taxa de Presença</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>Acima da média</span>
              </div>
            </div>
          </div>
        </div>

        
        <div className="attendance-table-container">
          <div className="table-header">
            <div className="table-title">
              <h3>Registo de Presenças e Faltas</h3>
              <p>Lista de alunos da turma MD-12</p>
            </div>
            
            <div className="table-filters">
              <select 
                className="filter-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">Todos os alunos</option>
                <option value="present">Apenas presentes</option>
                <option value="absent">Apenas ausentes</option>
              </select>
              
              <button className="btn-export">
                <Download size={16} />
                <span>Exportar relatório</span>
              </button>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Status</th>
                  <th>Hora de registo</th>
                  <th>Justificativa</th>
                  <th>Total faltas</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredAlunos.map((aluno) => (
                  <tr key={aluno.id}>
                    <td className="student-info">
                      <img src={aluno.foto} alt={aluno.nome} className="student-avatar" />
                      <div className="student-details">
                        <strong>{aluno.nome}</strong>
                        <span>{aluno.turma}</span>
                      </div>
                    </td>
                    <td>
                      {aluno.presente ? (
                        <div className="status-badge present">
                          <CheckCircle size={12} />
                          <span>Presente</span>
                        </div>
                      ) : (
                        <div className="status-badge absent">
                          <XCircle size={12} />
                          <span>Ausente</span>
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="time-badge">
                        <Clock size={12} />
                        <span>{aluno.horario}</span>
                      </div>
                    </td>
                    <td className="justificativa-cell">
                      {aluno.justificativa !== "-" ? (
                        <span className="justificativa-text">{aluno.justificativa}</span>
                      ) : (
                        <span className="no-justificativa">—</span>
                      )}
                    </td>
                    <td>
                      <div className="faltas-badge">
                        <span>{aluno.faltas}</span>
                        <span className="faltas-unit">falta(s)</span>
                      </div>
                    </td>
                    <td>
                      <button className="action-menu">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          
          <div className="qr-scanner-card">
            <div className="scanner-content">
              <div className="scanner-icon">
                <QrCode size={24} />
              </div>
              <div className="scanner-info">
                <h4>Leitura Rápida por QR Code</h4>
                <p>Utilize a câmara para escanear o código QR do aluno e registar presença automaticamente</p>
              </div>
              <button className="btn-scan-now" onClick={handleQRScan}>
                <Camera size={16} />
                <span>Abrir Scanner</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}