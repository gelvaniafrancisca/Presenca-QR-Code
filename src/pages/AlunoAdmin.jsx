import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Users, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  Download,
  Filter,
  CheckCircle,
  XCircle,
  Mail,
  Phone,
  Calendar,
  MapPin,
  UserCheck,
  UserX,
  MoreVertical,
  ChevronRight,
  GraduationCap,
  School,
  Activity
} from "lucide-react";
import { useState } from "react";
import "./AlunosAdmin.css";

export default function AlunosAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterTurma, setFilterTurma] = useState("all");
  const [selectedAluno, setSelectedAluno] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [alunos, setAlunos] = useState([
    { 
      id: 1, 
      nome: "Ana Silva", 
      email: "ana.silva@email.com", 
      telefone: "912345678",
      turma: "TDS-2024", 
      curso: "Tecnologia e Sistemas de Informação",
      dataNascimento: "15/03/2000",
      status: "Ativo",
      matricula: "20240001",
      faltas: 2,
      media: 15.5
    },
    { 
      id: 2, 
      nome: "Carlos Mendes", 
      email: "carlos.mendes@email.com", 
      telefone: "923456789",
      turma: "TDS-2024", 
      curso: "Tecnologia e Sistemas de Informação",
      dataNascimento: "22/07/2001",
      status: "Ativo",
      matricula: "20240002",
      faltas: 4,
      media: 12.0
    },
    { 
      id: 3, 
      nome: "Maria José", 
      email: "maria.jose@email.com", 
      telefone: "934567890",
      turma: "TDS-2023", 
      curso: "Tecnologia e Sistemas de Informação",
      dataNascimento: "10/11/1999",
      status: "Inativo",
      matricula: "20230015",
      faltas: 12,
      media: 8.5
    },
    { 
      id: 4, 
      nome: "Pedro Santos", 
      email: "pedro.santos@email.com", 
      telefone: "945678901",
      turma: "TDS-2024", 
      curso: "Tecnologia e Sistemas de Informação",
      dataNascimento: "05/05/2000",
      status: "Ativo",
      matricula: "20240003",
      faltas: 1,
      media: 16.0
    },
    { 
      id: 5, 
      nome: "Sofia Costa", 
      email: "sofia.costa@email.com", 
      telefone: "956789012",
      turma: "TDS-2025", 
      curso: "Redes e Comunicações",
      dataNascimento: "30/09/2001",
      status: "Ativo",
      matricula: "20250001",
      faltas: 0,
      media: 17.5
    },
  ]);

  const turmas = ["TDS-2024", "TDS-2023", "TDS-2025"];

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este aluno?")) {
      setAlunos(alunos.filter(aluno => aluno.id !== id));
    }
  };

  const handleEdit = (aluno) => {
    setSelectedAluno(aluno);
    setShowModal(true);
  };

  const handleView = (aluno) => {
    setSelectedAluno(aluno);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedAluno(null);
    setShowModal(true);
  };

  const filteredAlunos = alunos.filter(aluno => {
    const matchesSearch = aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         aluno.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         aluno.matricula.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || aluno.status === filterStatus;
    const matchesTurma = filterTurma === "all" || aluno.turma === filterTurma;
    return matchesSearch && matchesStatus && matchesTurma;
  });

  const ativos = alunos.filter(a => a.status === "Ativo").length;
  const inativos = alunos.filter(a => a.status === "Inativo").length;
  const mediaGeral = (alunos.reduce((acc, a) => acc + a.media, 0) / alunos.length).toFixed(1);

  return (
    <div className="alunos-admin-container">
      {/* Sidebar do Admin */}
      <aside className="alunos-admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <Users size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Gestão de Alunos</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <Users size={24} />
          </div>
          <div className="info-text">
            <h4>Alunos</h4>
            <p>Gerencie todos os alunos</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-link" onClick={() => navigate("/dashboardadmin")}>
            <ArrowLeft size={20} />
            <span>Voltar ao Dashboard</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="stats-mini">
            <div className="stat-mini">
              <UserCheck size={14} />
              <span>{ativos} Ativos</span>
            </div>
            <div className="stat-mini">
              <UserX size={14} />
              <span>{inativos} Inativos</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="alunos-admin-main">
        <header className="alunos-admin-header">
          <div className="header-title">
            <h1>Gestão de Alunos</h1>
            <p>Administre todos os alunos do sistema</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-export">
              <Download size={18} />
              <span>Exportar</span>
            </button>
            <button className="btn-add" onClick={handleAdd}>
              <Plus size={18} />
              <span>Novo Aluno</span>
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-bg">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{alunos.length}</div>
              <div className="stat-label">Total de Alunos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon ativos-bg">
              <UserCheck size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{ativos}</div>
              <div className="stat-label">Alunos Ativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon inativos-bg">
              <UserX size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{inativos}</div>
              <div className="stat-label">Alunos Inativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-bg">
              <GraduationCap size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mediaGeral}</div>
              <div className="stat-label">Média Geral</div>
            </div>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="filters-section">
          <div className="search-bar">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por nome, email ou matrícula..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filters">
            <select 
              className="filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Todos os Status</option>
              <option value="Ativo">Ativos</option>
              <option value="Inativo">Inativos</option>
            </select>
            
            <select 
              className="filter-select"
              value={filterTurma}
              onChange={(e) => setFilterTurma(e.target.value)}
            >
              <option value="all">Todas as Turmas</option>
              {turmas.map(turma => (
                <option key={turma} value={turma}>{turma}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabela de Alunos */}
        <div className="alunos-table-container">
          <div className="table-header">
            <h3>Lista de Alunos</h3>
            <div className="table-stats">
              <span>{filteredAlunos.length} alunos encontrados</span>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Matrícula</th>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Turma</th>
                  <th>Faltas</th>
                  <th>Média</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlunos.map((aluno) => (
                  <tr key={aluno.id}>
                    <td className="matricula-cell">{aluno.matricula}</td>
                    <td className="nome-cell">
                      <div className="aluno-avatar">
                        {aluno.nome.charAt(0)}
                      </div>
                      <div>
                        <strong>{aluno.nome}</strong>
                        <small>{aluno.curso}</small>
                      </div>
                    </td>
                    <td className="email-cell">
                      <Mail size={14} />
                      <span>{aluno.email}</span>
                    </td>
                    <td className="turma-cell">
                      <School size={14} />
                      <span>{aluno.turma}</span>
                    </td>
                    <td className="faltas-cell">
                      <Activity size={14} />
                      <span>{aluno.faltas}</span>
                    </td>
                    <td className="media-cell">
                      <span className={`media-value ${aluno.media >= 10 ? 'approved' : 'failed'}`}>
                        {aluno.media}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${aluno.status === 'Ativo' ? 'active' : 'inactive'}`}>
                        {aluno.status === 'Ativo' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {aluno.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="view-btn" onClick={() => handleView(aluno)} title="Ver detalhes">
                        <Eye size={16} />
                      </button>
                      <button className="edit-btn" onClick={() => handleEdit(aluno)} title="Editar">
                        <Edit size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(aluno.id)} title="Excluir">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumo Rápido */}
        <div className="resumo-rapido">
          <div className="resumo-header">
            <Users size={18} />
            <span>Resumo dos Alunos</span>
          </div>
          <div className="resumo-grid">
            <div className="resumo-card">
              <div className="resumo-icon ativo">
                <UserCheck size={20} />
              </div>
              <div className="resumo-info">
                <h4>{ativos}</h4>
                <p>Alunos Ativos</p>
                <span>{Math.round((ativos / alunos.length) * 100)}% do total</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon inativo">
                <UserX size={20} />
              </div>
              <div className="resumo-info">
                <h4>{inativos}</h4>
                <p>Alunos Inativos</p>
                <span>{Math.round((inativos / alunos.length) * 100)}% do total</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon aprovados">
                <CheckCircle size={20} />
              </div>
              <div className="resumo-info">
                <h4>{alunos.filter(a => a.media >= 10).length}</h4>
                <p>Alunos Aprovados</p>
                <span>Média ≥ 10</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon reprovados">
                <XCircle size={20} />
              </div>
              <div className="resumo-info">
                <h4>{alunos.filter(a => a.media < 10).length}</h4>
                <p>Alunos Reprovados</p>
                <span>Média &lt; 10</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de Adicionar/Editar/Visualizar Aluno */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedAluno ? (selectedAluno === selectedAluno && "Detalhes do Aluno") : "Novo Aluno"}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Nome Completo</label>
                <input type="text" placeholder="Nome do aluno" defaultValue={selectedAluno?.nome} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="email@exemplo.com" defaultValue={selectedAluno?.email} />
                </div>
                <div className="form-group">
                  <label>Telefone</label>
                  <input type="tel" placeholder="912345678" defaultValue={selectedAluno?.telefone} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Data de Nascimento</label>
                  <input type="date" defaultValue={selectedAluno?.dataNascimento?.split('/').reverse().join('-')} />
                </div>
                <div className="form-group">
                  <label>Matrícula</label>
                  <input type="text" placeholder="Nº de matrícula" defaultValue={selectedAluno?.matricula} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Turma</label>
                  <select defaultValue={selectedAluno?.turma}>
                    <option>TDS-2024</option>
                    <option>TDS-2023</option>
                    <option>TDS-2025</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select defaultValue={selectedAluno?.status}>
                    <option>Ativo</option>
                    <option>Inativo</option>
                  </select>
                </div>
              </div>
              {selectedAluno && (
                <div className="info-aluno">
                  <h4>Informações Acadêmicas</h4>
                  <div className="info-row">
                    <span>Faltas:</span>
                    <strong>{selectedAluno.faltas}</strong>
                  </div>
                  <div className="info-row">
                    <span>Média:</span>
                    <strong className={selectedAluno.media >= 10 ? 'approved' : 'failed'}>{selectedAluno.media}</strong>
                  </div>
                  <div className="info-row">
                    <span>Status Acadêmico:</span>
                    <strong>{selectedAluno.media >= 10 ? "Aprovado" : "Reprovado"}</strong>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn-save">Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}