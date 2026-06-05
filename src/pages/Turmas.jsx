import "./Turmas.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Pencil,
  BarChart3,
  Clock3,
  School,
  UserCircle,
  Settings,
  Bell,
  LogOut,
  Search,
  Plus,
  Users,
  BookOpen,
  Calendar,
  Clock,
  Activity,
  QrCode,
  User,
  CheckCircle,
  XCircle,
  TrendingUp,
  MoreVertical,
  Eye,
  Edit3,
  Trash2,
  Download,
  Filter,
  ChevronRight,
  GraduationCap,
  MapPin,
  Award,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Turmas() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTurma, setSelectedTurma] = useState(null);
  const [showAlunosModal, setShowAlunosModal] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Dados das turmas
  const [turmas, setTurmas] = useState([
    { 
      id: 1, 
      nome: "MT-08", 
      curso: "Tecnologia e Sistemas de Informação",
      ano: "3º Ano",
      turno: "Pós-Laboral",
      sala: "Lab 01",
      alunos: 28,
      alunosPresentes: 24,
      mediaGeral: 14.2,
      horario: "18:00 - 22:00",
      professor: "Lúcio Oliveira"
    },
    { 
      id: 2, 
      nome: "MT-12", 
      curso: "Tecnologia e Sistemas de Informação",
      ano: "4º Ano",
      turno: "Pós-Laboral",
      sala: "Lab 02",
      alunos: 25,
      alunosPresentes: 22,
      mediaGeral: 15.8,
      horario: "18:00 - 22:00",
      professor: "Lúcio Oliveira"
    },
    { 
      id: 3, 
      nome: "MT-14", 
      curso: "Tecnologia e Sistemas de Informação",
      ano: "2º Ano",
      turno: "Pós-Laboral",
      sala: "Lab 03",
      alunos: 30,
      alunosPresentes: 27,
      mediaGeral: 13.5,
      horario: "18:00 - 22:00",
      professor: "Lúcio Oliveira"
    },
    { 
      id: 4, 
      nome:"MT-16", 
      curso: "Redes e Comunicações",
      ano: "3º Ano",
      turno: "Diurno",
      sala: "Lab 04",
      alunos: 22,
      alunosPresentes: 20,
      mediaGeral: 14.5,
      horario: "09:00 - 13:00",
      professor: "Lúcio Oliveira"
    },
  ]);

  
  const alunosPorTurma = {
    1: [
      { id: 1, nome: "Ana Silva", numero: 1, faltas: 2, nota: 15, status: "aprovado" },
      { id: 2, nome: "Carlos Mendes", numero: 2, faltas: 4, nota: 12, status: "aprovado" },
      { id: 3, nome: "Maria José", numero: 3, faltas: 1, nota: 18, status: "aprovado" },
      { id: 4, nome: "Pedro Santos", numero: 4, faltas: 5, nota: 8, status: "reprovado" },
      { id: 5, nome: "Sofia Costa", numero: 5, faltas: 0, nota: 16, status: "aprovado" },
      { id: 6, nome: "Rafael Lima", numero: 6, faltas: 3, nota: 9, status: "reprovado" },
      { id: 7, nome: "Beatriz Sousa", numero: 7, faltas: 2, nota: 14, status: "aprovado" },
      { id: 8, nome: "Lucas Andrade", numero: 8, faltas: 1, nota: 17, status: "aprovado" },
    ],
    2: [
      { id: 9, nome: "João Silva", numero: 1, faltas: 1, nota: 16, status: "aprovado" },
      { id: 10, nome: "Mariana Costa", numero: 2, faltas: 2, nota: 15, status: "aprovado" },
    ],
    3: [
      { id: 11, nome: "Fernanda Lima", numero: 1, faltas: 2, nota: 14, status: "aprovado" },
      { id: 12, nome: "Rodrigo Alves", numero: 2, faltas: 3, nota: 13, status: "aprovado" },
    ],
    4: [
      { id: 13, nome: "Camila Rocha", numero: 1, faltas: 1, nota: 16, status: "aprovado" },
      { id: 14, nome: "Thiago Souza", numero: 2, faltas: 2, nota: 14, status: "aprovado" },
    ],
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleViewAlunos = (turma) => {
    setSelectedTurma(turma);
    setShowAlunosModal(true);
  };

  const totalAlunos = turmas.reduce((acc, t) => acc + t.alunos, 0);
  const totalPresentes = turmas.reduce((acc, t) => acc + t.alunosPresentes, 0);
  const mediaGeralTurmas = (turmas.reduce((acc, t) => acc + t.mediaGeral, 0) / turmas.length).toFixed(1);

  const filteredTurmas = turmas.filter(turma =>
    turma.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    turma.curso.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    return status === "aprovado" ? "#22c55e" : "#ef4444";
  };

  return (
    <div className="turmas-container">
 
      <aside className="turmas-sidebar">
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
          <NavLink to="/dashboard" className="nav-link">
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/NotasAlunos" className="nav-link">
            <Pencil size={20} />
            <span>Lançar Notas</span>
          </NavLink>

          <NavLink to="/relatorios" className="nav-link">
            <BarChart3 size={20} />
            <span>Relatórios</span>
          </NavLink>

          <NavLink to="/horarios" className="nav-link">
            <Clock3 size={20} />
            <span>Horários</span>
          </NavLink>

          <NavLink to="/Turmas" className="nav-link active">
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

      {/* Conteúdo Principal */}
      <main className="turmas-main">
        <header className="turmas-header">
          <div className="header-search">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar turma por nome ou curso..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="header-actions">
            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Terminar Sessão</span>
            </button>
          </div>
        </header>

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>Minhas <span>Turmas</span></h1>
            <p>Gestão completa das turmas e alunos</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                Ano Letivo: 2024/2025
              </span>
              <span className="quick-stat">
                <Calendar size={14} />
                1º Semestre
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
            <div className="stat-icon turmas-gradient">
              <School size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{turmas.length}</div>
              <div className="stat-label">Total de Turmas</div>
              <div className="stat-trend neutral">
                <span>Ativas</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon alunos-gradient">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalAlunos}</div>
              <div className="stat-label">Total de Alunos</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>Matriculados</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon presentes-gradient">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalPresentes}</div>
              <div className="stat-label">Presentes Hoje</div>
              <div className="stat-trend up">
                <span>{Math.round((totalPresentes / totalAlunos) * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-gradient">
              <Award size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mediaGeralTurmas}</div>
              <div className="stat-label">Média Geral</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>valores/20</span>
              </div>
            </div>
          </div>
        </div>

       
        <div className="turmas-grid">
          {filteredTurmas.map(turma => (
            <div key={turma.id} className="turma-card">
              <div className="turma-card-header">
                <div className="turma-header-info">
                  <div className="turma-icon">
                    <School size={24} />
                  </div>
                  <div>
                    <h3>{turma.nome}</h3>
                    <p>{turma.curso}</p>
                  </div>
                </div>
                <button className="turma-menu">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="turma-card-body">
                <div className="turma-details">
                  <div className="detail-item">
                    <GraduationCap size={14} />
                    <span>{turma.ano}</span>
                  </div>
                  <div className="detail-item">
                    <Clock size={14} />
                    <span>{turma.turno}</span>
                  </div>
                  <div className="detail-item">
                    <MapPin size={14} />
                    <span>{turma.sala}</span>
                  </div>
                  <div className="detail-item">
                    <User size={14} />
                    <span>{turma.professor}</span>
                  </div>
                </div>

                <div className="turma-stats">
                  <div className="turma-stat">
                    <Users size={16} />
                    <div>
                      <strong>{turma.alunos}</strong>
                      <span>Alunos</span>
                    </div>
                  </div>
                  <div className="turma-stat">
                    <CheckCircle size={16} />
                    <div>
                      <strong>{turma.alunosPresentes}</strong>
                      <span>Presentes</span>
                    </div>
                  </div>
                  <div className="turma-stat">
                    <TrendingUp size={16} />
                    <div>
                      <strong>{turma.mediaGeral}</strong>
                      <span>Média</span>
                    </div>
                  </div>
                </div>

                <div className="progress-section">
                  <div className="progress-label">
                    <span>Taxa de Presença</span>
                    <span>{Math.round((turma.alunosPresentes / turma.alunos) * 100)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${(turma.alunosPresentes / turma.alunos) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="turma-card-footer">
                <button className="btn-view" onClick={() => handleViewAlunos(turma)}>
                  <Eye size={16} />
                  <span>Ver Alunos</span>
                </button>
                <button className="btn-horario">
                  <Clock3 size={16} />
                  <span>{turma.horario}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

       
        <button className="btn-add-turma">
          <Plus size={18} />
          <span>Criar Nova Turma</span>
        </button>
      </main>

     
      {showAlunosModal && selectedTurma && (
        <div className="modal-overlay" onClick={() => setShowAlunosModal(false)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>Alunos da Turma {selectedTurma.nome}</h3>
                <p>{selectedTurma.curso} • {selectedTurma.alunos} alunos matriculados</p>
              </div>
              <button className="modal-close" onClick={() => setShowAlunosModal(false)}>
                <XCircle size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="alunos-stats">
                <div className="aluno-stat">
                  <CheckCircle size={18} />
                  <span>Aprovados: {alunosPorTurma[selectedTurma.id]?.filter(a => a.status === "aprovado").length || 0}</span>
                </div>
                <div className="aluno-stat">
                  <XCircle size={18} />
                  <span>Reprovados: {alunosPorTurma[selectedTurma.id]?.filter(a => a.status === "reprovado").length || 0}</span>
                </div>
                <div className="aluno-stat">
                  <TrendingUp size={18} />
                  <span>Média: {selectedTurma.mediaGeral}</span>
                </div>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Nº</th>
                      <th>Nome do Aluno</th>
                      <th>Faltas</th>
                      <th>Nota Final</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alunosPorTurma[selectedTurma.id]?.map(aluno => (
                      <tr key={aluno.id}>
                        <td>{aluno.numero}</td>
                        <td className="aluno-nome">
                          <div className="aluno-avatar">
                            {aluno.nome.charAt(0)}
                          </div>
                          {aluno.nome}
                        </td>
                        <td>
                          <span className="faltas-count">{aluno.faltas}</span>
                        </td>
                        <td>
                          <span className={`nota-final ${aluno.nota >= 10 ? 'aprovado' : 'reprovado'}`}>
                            {aluno.nota}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${aluno.status}`}>
                            {aluno.status === "aprovado" ? <CheckCircle size={12} /> : <XCircle size={12} />}
                            {aluno.status === "aprovado" ? "Aprovado" : "Reprovado"}
                          </span>
                        </td>
                        <td>
                          <button className="view-aluno-btn" title="Ver detalhes">
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-export-modal">
                <Download size={16} />
                <span>Exportar Lista</span>
              </button>
              <button className="btn-close-modal" onClick={() => setShowAlunosModal(false)}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}