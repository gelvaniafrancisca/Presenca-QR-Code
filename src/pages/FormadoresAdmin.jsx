import "./FormadoresAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Search,
  Eye,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  UserCheck,
  UserX,
  Award,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  Filter,
  X,
  Save,
  User,
} from "lucide-react";
import { useState } from "react";

export default function FormadoresAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedFormador, setSelectedFormador] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [showFilters, setShowFilters] = useState(false);

  const [formadores, setFormadores] = useState([
    {
      id: 1,
      nome: "Lúcio Oliveira",
      email: "lucio.oliveira@email.com",
      telefone: "912345678",
      especialidade: "Programação Web, Banco de Dados",
      disciplinas: ["Programação Web", "Engenharia Software"],
      turmas: ["TDS-2024", "TDS-2023"],
      dataContratacao: "2020-03-15",
      status: "Ativo",
      cargaHoraria: 40,
      avaliacao: 4.8,
      formacao: "Mestrado em Engenharia Informática",
    },
    {
      id: 2,
      nome: "Maria Santos",
      email: "maria.santos@email.com",
      telefone: "923456789",
      especialidade: "Banco de Dados, SQL",
      disciplinas: ["Banco de Dados", "Modelagem de Dados"],
      turmas: ["TDS-2024", "TDS-2025"],
      dataContratacao: "2021-01-10",
      status: "Ativo",
      cargaHoraria: 35,
      avaliacao: 4.9,
      formacao: "Doutoramento em Ciência da Computação",
    },
    {
      id: 3,
      nome: "Carlos Lima",
      email: "carlos.lima@email.com",
      telefone: "934567890",
      especialidade: "Estrutura de Dados, Algoritmos",
      disciplinas: ["Estrutura de Dados", "Algoritmos Avançados"],
      turmas: ["TDS-2024"],
      dataContratacao: "2019-08-20",
      status: "Ativo",
      cargaHoraria: 30,
      avaliacao: 4.7,
      formacao: "Mestrado em Ciência da Computação",
    },
    {
      id: 4,
      nome: "Ana Costa",
      email: "ana.costa@email.com",
      telefone: "945678901",
      especialidade: "Sistemas Operativos, Redes",
      disciplinas: ["Sistemas Operativos", "Redes de Computadores"],
      turmas: ["TDS-2023", "TDS-2024"],
      dataContratacao: "2022-02-01",
      status: "Ativo",
      cargaHoraria: 40,
      avaliacao: 4.6,
      formacao: "Licenciatura em Redes",
    },
    {
      id: 5,
      nome: "Paulo Silva",
      email: "paulo.silva@email.com",
      telefone: "956789012",
      especialidade: "Redes, Segurança",
      disciplinas: ["Redes de Computadores", "Segurança Informática"],
      turmas: ["TDS-2025"],
      dataContratacao: "2023-01-15",
      status: "Inativo",
      cargaHoraria: 20,
      avaliacao: 4.5,
      formacao: "Mestrado em Segurança Informática",
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este formador?")) {
      setFormadores(formadores.filter(f => f.id !== id));
    }
  };

  const handleEdit = (formador) => {
    setSelectedFormador(formador);
    setModalMode("edit");
    setShowModal(true);
  };

  const handleView = (formador) => {
    setSelectedFormador(formador);
    setModalMode("view");
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedFormador(null);
    setModalMode("add");
    setShowModal(true);
  };

  const handleSave = () => {
    if (modalMode === "add") {
      const newId = Math.max(...formadores.map(f => f.id)) + 1;
      const newFormador = { ...selectedFormador, id: newId };
      setFormadores([...formadores, newFormador]);
    } else if (modalMode === "edit" && selectedFormador) {
      setFormadores(formadores.map(f => f.id === selectedFormador.id ? selectedFormador : f));
    }
    setShowModal(false);
    setSelectedFormador(null);
  };

  const filteredFormadores = formadores.filter(formador => {
    const matchesSearch = formador.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formador.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formador.especialidade.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || formador.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const ativos = formadores.filter(f => f.status === "Ativo").length;
  const inativos = formadores.filter(f => f.status === "Inativo").length;
  const totalDisciplinas = [...new Set(formadores.flatMap(f => f.disciplinas))].length;
  const mediaAvaliacao = (formadores.reduce((acc, f) => acc + f.avaliacao, 0) / formadores.length).toFixed(1);
  const mediaCargaHoraria = Math.round(formadores.reduce((acc, f) => acc + f.cargaHoraria, 0) / formadores.length);

  return (
    <div className="formadores-admin-container">
      {/* Sidebar */}
      <aside className="formadores-admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <GraduationCap size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Gestão de Formadores</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <GraduationCap size={24} />
          </div>
          <div className="info-text">
            <h4>Formadores</h4>
            <p>Gerencie todos os formadores</p>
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
      <main className="formadores-admin-main">
        <header className="formadores-admin-header">
          <div className="header-title">
            <h1>Gestão de Formadores</h1>
            <p>Administre todos os formadores do sistema</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-export">
              <Download size={18} />
              <span>Exportar</span>
            </button>
            <button className="btn-add" onClick={handleAdd}>
              <Plus size={18} />
              <span>Novo Formador</span>
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-bg">
              <GraduationCap size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{formadores.length}</div>
              <div className="stat-label">Total de Formadores</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon ativos-bg">
              <UserCheck size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{ativos}</div>
              <div className="stat-label">Formadores Ativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon inativos-bg">
              <UserX size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{inativos}</div>
              <div className="stat-label">Formadores Inativos</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon avaliacao-media-bg">
              <Award size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mediaAvaliacao}</div>
              <div className="stat-label">Avaliação Média</div>
            </div>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="filters-section">
          <div className="search-bar">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por nome, email ou especialidade..." 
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
          </div>
        </div>

        {/* Tabela de Formadores */}
        <div className="formadores-table-container">
          <div className="table-header">
            <h3>Lista de Formadores</h3>
            <div className="table-stats">
              {filteredFormadores.length} formadores encontrados
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Formador</th>
                  <th>Contacto</th>
                  <th>Especialidade</th>
                  <th>Disciplinas</th>
                  <th>Turmas</th>
                  <th>Carga</th>
                  <th>Avaliação</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredFormadores.map((formador) => (
                  <tr key={formador.id}>
                    <td className="nome-cell">
                      <div className="formador-avatar">
                        {formador.nome.charAt(0)}
                      </div>
                      <div className="nome-info">
                        <strong>{formador.nome}</strong>
                        <span>ID: {formador.id}</span>
                      </div>
                    </td>
                    <td className="contacto-cell">
                      <div className="contacto-item">
                        <Mail size={14} />
                        <span>{formador.email}</span>
                      </div>
                      <div className="contacto-item">
                        <Phone size={14} />
                        <span>{formador.telefone}</span>
                      </div>
                    </td>
                    <td className="especialidade-cell">
                      <Award size={14} />
                      <span>{formador.especialidade}</span>
                    </td>
                    <td className="disciplinas-cell">
                      <div className="tags-list">
                        {formador.disciplinas.map((d, i) => (
                          <span key={i} className="tag disciplina">{d}</span>
                        ))}
                      </div>
                    </td>
                    <td className="turmas-cell">
                      <div className="tags-list">
                        {formador.turmas.map((t, i) => (
                          <span key={i} className="tag turma">{t}</span>
                        ))}
                      </div>
                    </td>
                    <td className="carga-cell">
                      <Clock size={14} />
                      <span>{formador.cargaHoraria}h/sem</span>
                    </td>
                    <td className="avaliacao-cell">
                      <div className={`avaliacao-badge ${formador.avaliacao >= 4.5 ? 'alta' : 'media'}`}>
                        <Award size={12} />
                        <span>{formador.avaliacao}</span>
                      </div>
                    </td>
                    <td>
                      <div className={`status-badge ${formador.status === 'Ativo' ? 'active' : 'inactive'}`}>
                        {formador.status === 'Ativo' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {formador.status}
                      </div>
                    </td>
                    <td className="actions-cell">
                      <button className="action-btn view" onClick={() => handleView(formador)} title="Ver detalhes">
                        <Eye size={16} />
                      </button>
                      <button className="action-btn edit" onClick={() => handleEdit(formador)} title="Editar">
                        <Edit size={16} />
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(formador.id)} title="Excluir">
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
            <GraduationCap size={18} />
            <span>Resumo dos Formadores</span>
          </div>
          <div className="resumo-grid">
            <div className="resumo-card">
              <div className="resumo-icon avaliacao">
                <Award size={20} />
              </div>
              <div className="resumo-info">
                <h4>{mediaAvaliacao}</h4>
                <p>Avaliação Média</p>
                <span>de 5.0</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon carga">
                <Clock size={20} />
              </div>
              <div className="resumo-info">
                <h4>{mediaCargaHoraria}</h4>
                <p>Carga Horária Média</p>
                <span>horas/semana</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon disciplinas">
                <BookOpen size={20} />
              </div>
              <div className="resumo-info">
                <h4>{totalDisciplinas}</h4>
                <p>Disciplinas</p>
                <span>lecionadas</span>
              </div>
            </div>
            <div className="resumo-card">
              <div className="resumo-icon turmas">
                <GraduationCap size={20} />
              </div>
              <div className="resumo-info">
                <h4>{[...new Set(formadores.flatMap(f => f.turmas))].length}</h4>
                <p>Turmas</p>
                <span>atribuídas</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalMode === "add" && "Novo Formador"}
                {modalMode === "edit" && "Editar Formador"}
                {modalMode === "view" && "Detalhes do Formador"}
              </h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              {modalMode === "view" && selectedFormador && (
                <div className="view-mode">
                  <div className="view-avatar">
                    <div className="large-avatar">{selectedFormador.nome.charAt(0)}</div>
                    <h3>{selectedFormador.nome}</h3>
                    <div className={`status-badge ${selectedFormador.status === 'Ativo' ? 'active' : 'inactive'}`}>
                      {selectedFormador.status === 'Ativo' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {selectedFormador.status}
                    </div>
                  </div>

                  <div className="info-grid">
                    <div className="info-item">
                      <Mail size={16} />
                      <div>
                        <label>Email</label>
                        <p>{selectedFormador.email}</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <Phone size={16} />
                      <div>
                        <label>Telefone</label>
                        <p>{selectedFormador.telefone}</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <Calendar size={16} />
                      <div>
                        <label>Data de Contratação</label>
                        <p>{new Date(selectedFormador.dataContratacao).toLocaleDateString('pt-PT')}</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <Award size={16} />
                      <div>
                        <label>Formação</label>
                        <p>{selectedFormador.formacao}</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <Clock size={16} />
                      <div>
                        <label>Carga Horária</label>
                        <p>{selectedFormador.cargaHoraria}h/semana</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <BookOpen size={16} />
                      <div>
                        <label>Disciplinas</label>
                        <div className="tags-list">
                          {selectedFormador.disciplinas.map((d, i) => (
                            <span key={i} className="tag disciplina">{d}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {(modalMode === "add" || modalMode === "edit") && (
                <form className="modal-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nome Completo</label>
                      <input 
                        type="text" 
                        placeholder="Nome do formador" 
                        value={selectedFormador?.nome || ''}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, nome: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input 
                        type="email" 
                        placeholder="email@exemplo.com" 
                        value={selectedFormador?.email || ''}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Telefone</label>
                      <input 
                        type="tel" 
                        placeholder="912345678" 
                        value={selectedFormador?.telefone || ''}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, telefone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Data de Contratação</label>
                      <input 
                        type="date" 
                        value={selectedFormador?.dataContratacao || ''}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, dataContratacao: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Especialidade</label>
                    <input 
                      type="text" 
                      placeholder="Área de especialização" 
                      value={selectedFormador?.especialidade || ''}
                      onChange={(e) => setSelectedFormador({ ...selectedFormador, especialidade: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Formação Académica</label>
                    <input 
                      type="text" 
                      placeholder="Licenciatura/Mestrado/Doutoramento" 
                      value={selectedFormador?.formacao || ''}
                      onChange={(e) => setSelectedFormador({ ...selectedFormador, formacao: e.target.value })}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Carga Horária (h/semana)</label>
                      <input 
                        type="number" 
                        placeholder="40" 
                        value={selectedFormador?.cargaHoraria || 40}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, cargaHoraria: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Status</label>
                      <select 
                        value={selectedFormador?.status || 'Ativo'}
                        onChange={(e) => setSelectedFormador({ ...selectedFormador, status: e.target.value })}
                      >
                        <option>Ativo</option>
                        <option>Inativo</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Avaliação (0-5)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      min="0"
                      max="5"
                      placeholder="4.5" 
                      value={selectedFormador?.avaliacao || 4.5}
                      onChange={(e) => setSelectedFormador({ ...selectedFormador, avaliacao: parseFloat(e.target.value) })}
                    />
                  </div>
                </form>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                Cancelar
              </button>
              {(modalMode === "add" || modalMode === "edit") && (
                <button className="btn-save" onClick={handleSave}>
                  <Save size={16} />
                  Salvar
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}