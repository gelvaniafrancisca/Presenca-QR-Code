import "./CursosAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Search,
  Eye,
  Clock,
  Users,
  Award,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  Download,
  Filter,
  GraduationCap,
  School,
  BarChart3,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function CursosAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterNivel, setFilterNivel] = useState("all");
  const [selectedCurso, setSelectedCurso] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");

  const [cursos, setCursos] = useState([
    {
      id: 1,
      nome: "Tecnologia e Sistemas de Informação",
      nivel: "Licenciatura",
      duracao: "3 anos",
      cargaHoraria: "1800 horas",
      alunos: 320,
      turmas: 12,
      modulos: 24,
      status: "Ativo",
      coordenador: "Dr. João Silva",
      descricao: "Curso focado em desenvolvimento de software e sistemas de informação",
      anoCriacao: 2020,
    },
    {
      id: 2,
      nome: "Redes e Comunicações",
      nivel: "Licenciatura",
      duracao: "3 anos",
      cargaHoraria: "1800 horas",
      alunos: 180,
      turmas: 6,
      modulos: 20,
      status: "Ativo",
      coordenador: "Eng. Maria Santos",
      descricao: "Formação em infraestrutura de redes e telecomunicações",
      anoCriacao: 2019,
    },
    {
      id: 3,
      nome: "Programação Web",
      nivel: "Curso Técnico",
      duracao: "1 ano",
      cargaHoraria: "600 horas",
      alunos: 95,
      turmas: 4,
      modulos: 12,
      status: "Ativo",
      coordenador: "Prof. Carlos Lima",
      descricao: "Especialização em desenvolvimento web full-stack",
      anoCriacao: 2021,
    },
    {
      id: 4,
      nome: "Segurança Informática",
      nivel: "Pós-Graduação",
      duracao: "1.5 anos",
      cargaHoraria: "900 horas",
      alunos: 65,
      turmas: 2,
      modulos: 10,
      status: "Ativo",
      coordenador: "Dr. Paulo Silva",
      descricao: "Especialização em cibersegurança e proteção de dados",
      anoCriacao: 2022,
    },
    {
      id: 5,
      nome: "Análise de Dados",
      nivel: "Pós-Graduação",
      duracao: "1 ano",
      cargaHoraria: "600 horas",
      alunos: 120,
      turmas: 4,
      modulos: 8,
      status: "Inativo",
      coordenador: "Prof. Ana Costa",
      descricao: "Formação em big data e business intelligence",
      anoCriacao: 2021,
    },
  ]);

  const niveis = ["Licenciatura", "Curso Técnico", "Pós-Graduação", "Mestrado"];

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este curso?")) {
      setCursos(cursos.filter(curso => curso.id !== id));
    }
  };

  const handleEdit = (curso) => {
    setSelectedCurso(curso);
    setModalMode("edit");
    setShowModal(true);
  };

  const handleView = (curso) => {
    setSelectedCurso(curso);
    setModalMode("view");
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedCurso(null);
    setModalMode("add");
    setShowModal(true);
  };

  const filteredCursos = cursos.filter(curso => {
    const matchesSearch = curso.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         curso.coordenador.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || curso.status === filterStatus;
    const matchesNivel = filterNivel === "all" || curso.nivel === filterNivel;
    return matchesSearch && matchesStatus && matchesNivel;
  });

  const ativos = cursos.filter(c => c.status === "Ativo").length;
  const inativos = cursos.filter(c => c.status === "Inativo").length;
  const totalAlunos = cursos.reduce((acc, c) => acc + c.alunos, 0);
  const totalTurmas = cursos.reduce((acc, c) => acc + c.turmas, 0);
  const mediaAlunosPorCurso = Math.round(totalAlunos / cursos.length);

  return (
    <div className="cursos-admin-container">
      {/* Sidebar do Admin */}
      <aside className="cursos-admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <BookOpen size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Gestão de Cursos</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <BookOpen size={24} />
          </div>
          <div className="info-text">
            <h4>Cursos</h4>
            <p>Gerencie todos os cursos</p>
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
              <GraduationCap size={14} />
              <span>{cursos.length} Cursos</span>
            </div>
            <div className="stat-mini">
              <Users size={14} />
              <span>{ativos} Ativos</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="cursos-admin-main">
        <header className="cursos-admin-header">
          <div className="header-title">
            <h1>Gestão de Cursos</h1>
            <p>Administre todos os cursos do sistema</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-export">
              <Download size={18} />
              <span>Exportar</span>
            </button>
            <button className="btn-add" onClick={handleAdd}>
              <Plus size={18} />
              <span>Novo Curso</span>
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-bg">
              <BookOpen size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{cursos.length}</div>
              <div className="stat-label">Total de Cursos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon ativos-bg">
              <CheckCircle size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{ativos}</div>
              <div className="stat-label">Cursos Ativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon alunos-bg">
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{totalAlunos}</div>
              <div className="stat-label">Total de Alunos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon media-bg">
              <BarChart3 size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mediaAlunosPorCurso}</div>
              <div className="stat-label">Média por Curso</div>
            </div>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="filters-section">
          <div className="search-bar">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por nome do curso ou coordenador..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filters">
            <select 
              className="filter-select"
              value={filterNivel}
              onChange={(e) => setFilterNivel(e.target.value)}
            >
              <option value="all">Todos os Níveis</option>
              {niveis.map(nivel => (
                <option key={nivel} value={nivel}>{nivel}</option>
              ))}
            </select>
            
            <select 
              className="filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Todos os Status</option>
              <option value="Ativo">Ativos</option>
              <option value="Inativo">Inativos</option>
            </select>
          </div>
        </div>

        {/* Tabela de Cursos */}
        <div className="cursos-table-container">
          <div className="table-header">
            <h3>Lista de Cursos</h3>
            <div className="table-stats">
              <span>{filteredCursos.length} cursos encontrados</span>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Curso</th>
                  <th>Nível</th>
                  <th>Duração</th>
                  <th>Carga Horária</th>
                  <th>Alunos</th>
                  <th>Turmas</th>
                  <th>Módulos</th>
                  <th>Coordenador</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredCursos.map((curso) => (
                  <tr key={curso.id}>
                    <td className="curso-nome">
                      <div className="curso-icon">
                        <BookOpen size={16} />
                      </div>
                      <div>
                        <strong>{curso.nome}</strong>
                        <small>Criado em {curso.anoCriacao}</small>
                      </div>
                    </td>
                    <td className="nivel-cell">
                      <GraduationCap size={14} />
                      <span>{curso.nivel}</span>
                    </td>
                    <td className="duracao-cell">
                      <Clock size={14} />
                      <span>{curso.duracao}</span>
                    </td>
                    <td className="carga-cell">
                      <Clock size={14} />
                      <span>{curso.cargaHoraria}</span>
                    </td>
                    <td className="alunos-cell">
                      <Users size={14} />
                      <span>{curso.alunos}</span>
                    </td>
                    <td className="turmas-cell">
                      <School size={14} />
                      <span>{curso.turmas}</span>
                    </td>
                    <td className="modulos-cell">
                      <Award size={14} />
                      <span>{curso.modulos}</span>
                    </td>
                    <td className="coordenador-cell">
                      <span>{curso.coordenador}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${curso.status === 'Ativo' ? 'active' : 'inactive'}`}>
                        {curso.status === 'Ativo' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {curso.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="view-btn" onClick={() => handleView(curso)} title="Ver detalhes">
                        <Eye size={16} />
                      </button>
                      <button className="edit-btn" onClick={() => handleEdit(curso)} title="Editar">
                        <Edit size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(curso.id)} title="Excluir">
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
            <span>Estatísticas dos Cursos</span>
          </div>
          <div className="resumo-grid">
            <div className="resumo-card">
              <div className="resumo-icon alunos">
                <Users size={20} />
              </div>
              <div className="resumo-info">
                <h4>{totalAlunos}</h4>
                <p>Total de Alunos</p>
                <span>Matriculados</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon turmas">
                <School size={20} />
              </div>
              <div className="resumo-info">
                <h4>{totalTurmas}</h4>
                <p>Total de Turmas</p>
                <span>Ativas</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon modulos">
                <Award size={20} />
              </div>
              <div className="resumo-info">
                <h4>{cursos.reduce((acc, c) => acc + c.modulos, 0)}</h4>
                <p>Total de Módulos</p>
                <span>Disciplinas</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon ativos">
                <TrendingUp size={20} />
              </div>
              <div className="resumo-info">
                <h4>{Math.round((ativos / cursos.length) * 100)}%</h4>
                <p>Taxa de Atividade</p>
                <span>Cursos ativos</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de Adicionar/Editar/Visualizar Curso */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalMode === "add" && "Novo Curso"}
                {modalMode === "edit" && "Editar Curso"}
                {modalMode === "view" && "Detalhes do Curso"}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              {modalMode === "view" && selectedCurso && (
                <div className="view-mode">
                  <div className="view-header">
                    <div className="view-icon">
                      <BookOpen size={48} />
                    </div>
                    <div>
                      <h3>{selectedCurso.nome}</h3>
                      <span className={`status-badge ${selectedCurso.status === 'Ativo' ? 'active' : 'inactive'}`}>
                        {selectedCurso.status}
                      </span>
                    </div>
                  </div>
                  <div className="view-details">
                    <div className="detail-row">
                      <GraduationCap size={16} />
                      <span>Nível: {selectedCurso.nivel}</span>
                    </div>
                    <div className="detail-row">
                      <Clock size={16} />
                      <span>Duração: {selectedCurso.duracao}</span>
                    </div>
                    <div className="detail-row">
                      <Clock size={16} />
                      <span>Carga Horária: {selectedCurso.cargaHoraria}</span>
                    </div>
                    <div className="detail-row">
                      <Users size={16} />
                      <span>Total de Alunos: {selectedCurso.alunos}</span>
                    </div>
                    <div className="detail-row">
                      <School size={16} />
                      <span>Turmas: {selectedCurso.turmas}</span>
                    </div>
                    <div className="detail-row">
                      <Award size={16} />
                      <span>Módulos: {selectedCurso.modulos}</span>
                    </div>
                    <div className="detail-row">
                      <Calendar size={16} />
                      <span>Ano de Criação: {selectedCurso.anoCriacao}</span>
                    </div>
                    <div className="detail-row">
                      <UserIcon size={16} />
                      <span>Coordenador: {selectedCurso.coordenador}</span>
                    </div>
                    <div className="detail-row full-width">
                      <p><strong>Descrição:</strong> {selectedCurso.descricao}</p>
                    </div>
                  </div>
                </div>
              )}

              {(modalMode === "add" || modalMode === "edit") && (
                <>
                  <div className="form-group">
                    <label>Nome do Curso</label>
                    <input type="text" placeholder="Ex: Tecnologia e Sistemas de Informação" defaultValue={selectedCurso?.nome} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nível</label>
                      <select defaultValue={selectedCurso?.nivel}>
                        <option>Licenciatura</option>
                        <option>Curso Técnico</option>
                        <option>Pós-Graduação</option>
                        <option>Mestrado</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Duração</label>
                      <input type="text" placeholder="Ex: 3 anos" defaultValue={selectedCurso?.duracao} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Carga Horária</label>
                      <input type="text" placeholder="Ex: 1800 horas" defaultValue={selectedCurso?.cargaHoraria} />
                    </div>
                    <div className="form-group">
                      <label>Ano de Criação</label>
                      <input type="number" placeholder="2020" defaultValue={selectedCurso?.anoCriacao} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Número de Módulos</label>
                      <input type="number" placeholder="24" defaultValue={selectedCurso?.modulos} />
                    </div>
                    <div className="form-group">
                      <label>Status</label>
                      <select defaultValue={selectedCurso?.status}>
                        <option>Ativo</option>
                        <option>Inativo</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Coordenador do Curso</label>
                    <input type="text" placeholder="Nome do coordenador" defaultValue={selectedCurso?.coordenador} />
                  </div>
                  <div className="form-group">
                    <label>Descrição do Curso</label>
                    <textarea rows="4" placeholder="Descrição detalhada do curso..." defaultValue={selectedCurso?.descricao}></textarea>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancelar</button>
              {(modalMode === "add" || modalMode === "edit") && (
                <button className="btn-save">Salvar</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}