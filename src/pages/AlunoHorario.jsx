import "./AlunoHorario.css";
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
  Award,
  Users,
  QrCode,
  Settings,
  HelpCircle,
  MapPin,
  User as UserIcon,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function AlunoHorario() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDia, setSelectedDia] = useState("Segunda");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const aluno = {
    id: 1,
    nome: "Ana Silva",
    turma: "TDS-2024",
    foto: "https://i.pravatar.cc/150?img=1",
  };

  const horarioCompleto = [
    { 
      id: 1, 
      dia: "Segunda", 
      hora: "08:00 - 09:30", 
      disciplina: "Programação Web",
      professor: "Lúcio Oliveira",
      sala: "Lab 01",
      tipo: "Teórica-Prática"
    },
    { 
      id: 2, 
      dia: "Segunda", 
      hora: "09:45 - 11:15", 
      disciplina: "Banco de Dados",
      professor: "Maria Santos",
      sala: "Lab 02",
      tipo: "Teórica"
    },
    { 
      id: 3, 
      dia: "Segunda", 
      hora: "11:30 - 13:00", 
      disciplina: "Estrutura de Dados",
      professor: "Carlos Lima",
      sala: "Lab 01",
      tipo: "Prática"
    },
    { 
      id: 4, 
      dia: "Terça", 
      hora: "08:00 - 09:30", 
      disciplina: "Engenharia Software",
      professor: "Lúcio Oliveira",
      sala: "Sala 03",
      tipo: "Teórica"
    },
    { 
      id: 5, 
      dia: "Terça", 
      hora: "09:45 - 11:15", 
      disciplina: "Sistemas Operativos",
      professor: "Ana Costa",
      sala: "Lab 02",
      tipo: "Teórica-Prática"
    },
    { 
      id: 6, 
      dia: "Terça", 
      hora: "11:30 - 13:00", 
      disciplina: "Redes de Computadores",
      professor: "Paulo Silva",
      sala: "Lab 01",
      tipo: "Prática"
    },
    { 
      id: 7, 
      dia: "Quarta", 
      hora: "08:00 - 09:30", 
      disciplina: "Programação Web",
      professor: "Lúcio Oliveira",
      sala: "Lab 01",
      tipo: "Teórica-Prática"
    },
    { 
      id: 8, 
      dia: "Quarta", 
      hora: "09:45 - 11:15", 
      disciplina: "Banco de Dados",
      professor: "Maria Santos",
      sala: "Lab 02",
      tipo: "Prática"
    },
    { 
      id: 9, 
      dia: "Quarta", 
      hora: "11:30 - 13:00", 
      disciplina: "Metodologias Ágeis",
      professor: "Lúcio Oliveira",
      sala: "Sala 03",
      tipo: "Teórica"
    },
    { 
      id: 10, 
      dia: "Quinta", 
      hora: "08:00 - 09:30", 
      disciplina: "Estrutura de Dados",
      professor: "Carlos Lima",
      sala: "Lab 01",
      tipo: "Teórica"
    },
    { 
      id: 11, 
      dia: "Quinta", 
      hora: "09:45 - 11:15", 
      disciplina: "Engenharia Software",
      professor: "Lúcio Oliveira",
      sala: "Sala 03",
      tipo: "Prática"
    },
    { 
      id: 12, 
      dia: "Quinta", 
      hora: "11:30 - 13:00", 
      disciplina: "Sistemas Operativos",
      professor: "Ana Costa",
      sala: "Lab 02",
      tipo: "Teórica"
    },
    { 
      id: 13, 
      dia: "Sexta", 
      hora: "08:00 - 09:30", 
      disciplina: "Redes de Computadores",
      professor: "Paulo Silva",
      sala: "Lab 01",
      tipo: "Teórica-Prática"
    },
    { 
      id: 14, 
      dia: "Sexta", 
      hora: "09:45 - 11:15", 
      disciplina: "Programação Web",
      professor: "Lúcio Oliveira",
      sala: "Lab 01",
      tipo: "Prática"
    },
  ];

  const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getHorariosPorDia = (dia) => {
    return horarioCompleto.filter(h => h.dia === dia);
  };

  const aulasHoje = getHorariosPorDia(selectedDia);
  const totalAulasSemana = horarioCompleto.length;

  return (
    <div className="aluno-horario-container">
      {/* Sidebar */}
      <aside className="aluno-horario-sidebar">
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
          <NavLink to="/alunodashboard" className="nav-link">
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/minhasnotas" className="nav-link">
            <TrendingUp size={20} />
            <span>Minhas Notas</span>
          </NavLink>

          <NavLink to="/alunoturma" className="nav-link">
            <Users size={20} />
            <span>Minha Turma</span>
          </NavLink>

          <NavLink to="/alunohorario" className="nav-link active">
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
      <main className="aluno-horario-main">
        <header className="aluno-horario-header">
          <div className="header-welcome">
            <h2>Meu Horário</h2>
            <p>Visualize seu horário de aulas semanal</p>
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
            <p>Consulte seu horário de aulas e mantenha-se organizado</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                {aluno.turma}
              </span>
              <span className="quick-stat">
                <Calendar size={14} />
                1º Semestre 2024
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
            <div className="stat-icon aulas-gradient">
              <Clock3 size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalAulasSemana}</div>
              <div className="stat-label">Total de Aulas</div>
              <div className="stat-trend neutral">
                <span>Por semana</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon dias-gradient">
              <Calendar size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">5</div>
              <div className="stat-label">Dias Letivos</div>
              <div className="stat-trend neutral">
                <span>Segunda a Sexta</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon carga-gradient">
              <Activity size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">20</div>
              <div className="stat-label">Carga Horária</div>
              <div className="stat-trend neutral">
                <span>Horas/semana</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon hoje-gradient">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{getHorariosPorDia(selectedDia).length}</div>
              <div className="stat-label">Aulas Hoje</div>
              <div className="stat-trend up">
                <span>{selectedDia}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seletor de Dias */}
        <div className="dia-selector">
          {diasSemana.map(dia => (
            <button
              key={dia}
              className={`dia-btn ${selectedDia === dia ? 'active' : ''}`}
              onClick={() => setSelectedDia(dia)}
            >
              {dia}
            </button>
          ))}
        </div>

        {/* Grade de Horários */}
        <div className="horario-table-container">
          <div className="table-header">
            <div className="table-title">
              <h3>Horário de Aulas - {selectedDia}</h3>
              <p>Detalhamento das aulas do dia</p>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Horário</th>
                  <th>Disciplina</th>
                  <th>Professor</th>
                  <th>Sala</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {aulasHoje.length > 0 ? (
                  aulasHoje.map((aula) => (
                    <tr key={aula.id}>
                      <td className="horario-cell">
                        <Clock size={14} />
                        <span>{aula.hora}</span>
                      </td>
                      <td className="disciplina-cell">
                        <strong>{aula.disciplina}</strong>
                      </td>
                      <td className="professor-cell">
                        <UserIcon size={14} />
                        <span>{aula.professor}</span>
                      </td>
                      <td className="sala-cell">
                        <MapPin size={14} />
                        <span>{aula.sala}</span>
                      </td>
                      <td className="tipo-cell">
                        <span className={`tipo-badge ${aula.tipo === 'Teórica' ? 'teorica' : aula.tipo === 'Prática' ? 'pratica' : 'teorica-pratica'}`}>
                          {aula.tipo}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-data">
                      <Calendar size={32} />
                      <p>Nenhuma aula agendada para este dia</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legenda */}
        <div className="legenda-container">
          <div className="legenda-title">
            <Award size={16} />
            <span>Legenda:</span>
          </div>
          <div className="legenda-items">
            <div className="legenda-item">
              <span className="tipo-badge teorica">Teórica</span>
              <span>Aula teórica</span>
            </div>
            <div className="legenda-item">
              <span className="tipo-badge pratica">Prática</span>
              <span>Aula prática</span>
            </div>
            <div className="legenda-item">
              <span className="tipo-badge teorica-pratica">Teórica-Prática</span>
              <span>Aula mista</span>
            </div>
          </div>
        </div>

        {/* Resumo Semanal */}
        <div className="resumo-semanal">
          <div className="resumo-header">
            <Calendar size={18} />
            <span>Resumo Semanal</span>
          </div>
          <div className="resumo-grid">
            {diasSemana.map(dia => {
              const aulas = getHorariosPorDia(dia);
              return (
                <div key={dia} className="resumo-dia">
                  <div className="resumo-dia-nome">{dia}</div>
                  <div className="resumo-dia-aulas">
                    <Clock3 size={12} />
                    <span>{aulas.length} aulas</span>
                  </div>
                  <div className="resumo-dia-horas">
                    <Activity size={12} />
                    <span>{aulas.length * 1.5} horas</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}