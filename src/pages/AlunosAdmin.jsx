import "./AlunosAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  Users,
  ArrowLeft,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Download,
  Filter,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  School,
  GraduationCap,
  BarChart3,
  TrendingUp,
  UserCheck,
  UserX,
} from "lucide-react";
import { useState } from "react";

export default function AlunosAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterTurma, setFilterTurma] = useState("all");
  const [selectedAluno, setSelectedAluno] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");

  const [alunos, setAlunos] = useState([
    {
      id: 1,
      nome: "Ana Silva",
      email: "ana.silva@email.com",
      telefone: "912345678",
      dataNascimento: "2000-03-15",
      turma: "TDS-2024",
      curso: "Tecnologia e Sistemas de Informação",
      matricula: "20240001",
      faltas: 2,
      media: 15.5,
      status: "Ativo",
    },
    {
      id: 2,
      nome: "Carlos Mendes",
      email: "carlos.mendes@email.com",
      telefone: "923456789",
      dataNascimento: "2001-07-22",
      turma: "TDS-2024",
      curso: "Tecnologia e Sistemas de Informação",
      matricula: "20240002",
      faltas: 4,
      media: 12.0,
      status: "Ativo",
    },
    {
      id: 3,
      nome: "Maria José",
      email: "maria.jose@email.com",
      telefone: "934567890",
      dataNascimento: "1999-11-10",
      turma: "TDS-2023",
      curso: "Tecnologia e Sistemas de Informação",
      matricula: "20230015",
      faltas: 12,
      media: 8.5,
      status: "Inativo",
    },
    {
      id: 4,
      nome: "Pedro Santos",
      email: "pedro.santos@email.com",
      telefone: "945678901",
      dataNascimento: "2000-05-05",
      turma: "TDS-2024",
      curso: "Tecnologia e Sistemas de Informação",
      matricula: "20240003",
      faltas: 1,
      media: 16.0,
      status: "Ativo",
    },
    {
      id: 5,
      nome: "Sofia Costa",
      email: "sofia.costa@email.com",
      telefone: "956789012",
      dataNascimento: "2001-09-30",
      turma: "TDS-2025",
      curso: "Redes e Comunicações",
      matricula: "20250001",
      faltas: 0,
      media: 17.5,
      status: "Ativo",
    },
  ]);

  const turmas = ["TDS-2024", "TDS-2023", "TDS-2025"];

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este aluno?")) {
      setAlunos(alunos.filter((aluno) => aluno.id !== id));
    }
  };

  const handleEdit = (aluno) => {
    setSelectedAluno(aluno);
    setModalMode("edit");
    setShowModal(true);
  };

  const handleView = (aluno) => {
    setSelectedAluno(aluno);
    setModalMode("view");
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedAluno(null);
    setModalMode("add");
    setShowModal(true);
  };

  const filteredAlunos = alunos.filter((aluno) => {
    const matchesSearch =
      aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.matricula.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || aluno.status === filterStatus;
    const matchesTurma = filterTurma === "all" || aluno.turma === filterTurma;
    return matchesSearch && matchesStatus && matchesTurma;
  });

  const ativos = alunos.filter((a) => a.status === "Ativo").length;
  const inativos = alunos.filter((a) => a.status === "Inativo").length;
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
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{ativos}</div>
              <div className="stat-label">Alunos Ativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon inativos-bg">
              <XCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{inativos}</div>
              <div className="stat-label">Alunos Inativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-bg">
              <BarChart3 size={28} />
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
              {turmas.map((turma) => (
                <option key={turma} value={turma}>
                  {turma}
                </option>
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
                      <div className="aluno-avatar">{aluno.nome.charAt(0)}</div>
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
                      <Calendar size={14} />
                      <span>{aluno.faltas}</span>
                    </td>
                    <td className="media-cell">
                      <span className={`media-value ${aluno.media >= 10 ? "approved" : "failed"}`}>
                        {aluno.media}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${aluno.status === "Ativo" ? "active" : "inactive"}`}>
                        {aluno.status === "Ativo" ? <CheckCircle size={12} /> : <XCircle size={12} />}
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
            <TrendingUp size={18} />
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
                <h4>{alunos.filter((a) => a.media >= 10).length}</h4>
                <p>Alunos Aprovados</p>
                <span>Média ≥ 10</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon reprovados">
                <XCircle size={20} />
              </div>
              <div className="resumo-info">
                <h4>{alunos.filter((a) => a.media < 10).length}</h4>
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
              <h3>
                {modalMode === "add" && "Novo Aluno"}
                {modalMode === "edit" && "Editar Aluno"}
                {modalMode === "view" && "Detalhes do Aluno"}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              {modalMode === "view" && selectedAluno && (
                <div className="view-mode">
                  <div className="view-avatar">
                    <div className="large-avatar">{selectedAluno.nome.charAt(0)}</div>
                    <h3>{selectedAluno.nome}</h3>
                    <span className={`status-badge ${selectedAluno.status === "Ativo" ? "active" : "inactive"}`}>
                      {selectedAluno.status}
                    </span>
                  </div>
                  <div className="view-details">
                    <div className="detail-row">
                      <Mail size={16} />
                      <span>{selectedAluno.email}</span>
                    </div>
                    <div className="detail-row">
                      <Phone size={16} />
                      <span>{selectedAluno.telefone}</span>
                    </div>
                    <div className="detail-row">
                      <Calendar size={16} />
                      <span>Data Nascimento: {new Date(selectedAluno.dataNascimento).toLocaleDateString("pt-PT")}</span>
                    </div>
                    <div className="detail-row">
                      <GraduationCap size={16} />
                      <span>Matrícula: {selectedAluno.matricula}</span>
                    </div>
                    <div className="detail-row">
                      <School size={16} />
                      <span>Turma: {selectedAluno.turma}</span>
                    </div>
                    <div className="detail-row">
                      <Users size={16} />
                      <span>Curso: {selectedAluno.curso}</span>
                    </div>
                    <div className="detail-row">
                      <Calendar size={16} />
                      <span>Faltas: {selectedAluno.faltas}</span>
                    </div>
                    <div className="detail-row">
                      <BarChart3 size={16} />
                      <span>Média: {selectedAluno.media}</span>
                    </div>
                  </div>
                </div>
              )}

              {(modalMode === "add" || modalMode === "edit") && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nome Completo</label>
                      <input type="text" placeholder="Nome do aluno" defaultValue={selectedAluno?.nome} />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input type="email" placeholder="email@exemplo.com" defaultValue={selectedAluno?.email} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Telefone</label>
                      <input type="tel" placeholder="912345678" defaultValue={selectedAluno?.telefone} />
                    </div>
                    <div className="form-group">
                      <label>Data de Nascimento</label>
                      <input type="date" defaultValue={selectedAluno?.dataNascimento} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Matrícula</label>
                      <input type="text" placeholder="Nº de matrícula" defaultValue={selectedAluno?.matricula} />
                    </div>
                    <div className="form-group">
                      <label>Turma</label>
                      <select defaultValue={selectedAluno?.turma}>
                        <option>TDS-2024</option>
                        <option>TDS-2023</option>
                        <option>TDS-2025</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Curso</label>
                      <select defaultValue={selectedAluno?.curso}>
                        <option>Tecnologia e Sistemas de Informação</option>
                        <option>Redes e Comunicações</option>
                        <option>Programação Web</option>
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
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                Cancelar
              </button>
              {(modalMode === "add" || modalMode === "edit") && <button className="btn-save">Salvar</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}