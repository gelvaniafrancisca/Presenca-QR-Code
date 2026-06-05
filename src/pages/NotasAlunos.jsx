import "./NotasAlunos.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  TrendingUp,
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
  Download,
  Filter,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  Star,
  Users,
  Calendar,
  Clock,
  Activity,
  QrCode,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function NotasAlunos() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const alunos = [
    {  nome: "Ana Silva", nota: 15, faltas: 2, status: "aprovado", turma: "TDS-2024" },
    {  nome: "Carlos Mendes", nota: 12, faltas: 4, status: "aprovado", turma: "TDS-2024" },
    {  nome: "Maria José", nota: 18, faltas: 1, status: "aprovado", turma: "TDS-2024" },
    {  nome: "Pedro Santos", nota: 8, faltas: 5, status: "reprovado", turma: "TDS-2024" },
    {  nome: "Sofia Costa", nota: 16, faltas: 0, status: "aprovado", turma: "TDS-2024" },
    {  nome: "Rafael Lima", nota: 9, faltas: 3, status: "reprovado", turma: "TDS-2024" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const mediaGeral = alunos.reduce((a, b) => a + b.nota, 0) / alunos.length;
  const aprovados = alunos.filter(a => a.nota >= 10).length;
  const reprovados = alunos.filter(a => a.nota < 10).length;
  const taxaAprovacao = ((aprovados / alunos.length) * 100).toFixed(1);

  const getNotaColor = (nota) => {
    if (nota >= 16) return "excelente";
    if (nota >= 14) return "bom";
    if (nota >= 10) return "regular";
    return "baixo";
  };

  const getStatusIcon = (nota) => {
    return nota >= 10 ? <CheckCircle size={14} /> : <XCircle size={14} />;
  };

  const filteredAlunos = alunos.filter(aluno => {
    const matchesSearch = aluno.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || 
      (filterStatus === "aprovado" && aluno.nota >= 10) ||
      (filterStatus === "reprovado" && aluno.nota < 10);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="notas-container">
      
      <aside className="notas-sidebar">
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

          <NavLink to="/NotasAlunos" className="nav-link active">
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
              <span>Formador de Programação</span>
            </div>
          </div>
          <button className="sidebar-settings">
            <Settings size={20} />
          </button>
        </div>
      </aside>

      
      <main className="notas-main">
        <header className="notas-header">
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
            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Terminar Sessão</span>
            </button>
          </div>
        </header>

        
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>Gestão de <span>Notas</span></h1>
            <p>Lançamento e acompanhamento de notas dos alunos</p>
            <div className="quick-stats">
              <span className="quick-stat">
                <Activity size={14} />
                Turma Ativa: MD-12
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
            <div className="stat-icon alunos-gradient">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{alunos.length}</div>
              <div className="stat-label">Total de Alunos</div>
              <div className="stat-trend neutral">
                <span>Matriculados</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-gradient">
              <TrendingUp size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mediaGeral.toFixed(1)}</div>
              <div className="stat-label">Média Geral</div>
              <div className="stat-trend up">
                <TrendingUp size={12} />
                <span>Turma</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon aprovados-gradient">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{aprovados}</div>
              <div className="stat-label">Alunos Aprovados</div>
              <div className="stat-trend up">
                <span>{taxaAprovacao}%</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon reprovados-gradient">
              <XCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{reprovados}</div>
              <div className="stat-label">Alunos Reprovados</div>
              <div className="stat-trend down">
                <span>{((reprovados / alunos.length) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>

        
        <div className="notas-table-container">
          <div className="table-header">
            <div className="table-title">
              <h3>Lançamento de Notas</h3>
              <p>Registo de notas da turma MD-12</p>
            </div>
            
            <div className="table-filters">
              <select 
                className="filter-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">Todos os alunos</option>
                <option value="aprovado">Apenas aprovados</option>
                <option value="reprovado">Apenas reprovados</option>
              </select>
              
              <button className="btn-export">
                <Download size={16} />
                <span>Exportar notas</span>
              </button>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Turma</th>
                  <th>Nota</th>
                  <th>Desempenho</th>
                  <th>Status</th>
                  <th>Faltas</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredAlunos.map((aluno) => (
                  <tr key={aluno.id}>
                    <td className="student-info">
                      <div className="student-avatar-placeholder">
                        {aluno.nome.charAt(0)}
                      </div>
                      <div className="student-details">
                        <strong>{aluno.nome}</strong>
                        
                      </div>
                    </td>
                    <td>
                      <span className="turma-badge">{aluno.turma}</span>
                    </td>
                    <td>
                      <div className={`nota-badge ${getNotaColor(aluno.nota)}`}>
                        <Star size={12} />
                        <span>{aluno.nota}</span>
                        <span className="nota-max">/20</span>
                      </div>
                    </td>
                    <td>
                      <div className="progress-bar">
                        <div 
                          className={`progress-fill ${getNotaColor(aluno.nota)}`}
                          style={{ width: `${(aluno.nota / 20) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                    <td>
                      <div className={`status-badge ${aluno.nota >= 10 ? 'aprovado' : 'reprovado'}`}>
                        {getStatusIcon(aluno.nota)}
                        <span>{aluno.nota >= 10 ? 'Aprovado' : 'Reprovado'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="faltas-badge">
                        <span>{aluno.faltas}</span>
                        <span className="faltas-unit">falta(s)</span>
                      </div>
                    </td>
                    <td>
                      <button className="action-menu">
                        <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

         
          <div className="legenda-container">
            <div className="legenda-title">
              <Award size={16} />
              <span>Legenda de Classificação</span>
            </div>
            <div className="legenda-items">
              <div className="legenda-item">
                <div className="legenda-cor excelente"></div>
                <span>Excelente (16-20)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor bom"></div>
                <span>Bom (14-15.9)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor regular"></div>
                <span>Regular (10-13.9)</span>
              </div>
              <div className="legenda-item">
                <div className="legenda-cor baixo"></div>
                <span>Insuficiente (0-9.9)</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}