import "./TurmasAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  School,
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Search,
  Users,
  Calendar,
  Clock,
  MapPin,
  User,
  MoreVertical,
  Eye,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function TurmasAdmin() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTurma, setSelectedTurma] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [turmas, setTurmas] = useState([
    {
      id: 1,
      nome: "TDS-2024",
      curso: "Tecnologia e Sistemas de Informação",
      formador: "Lúcio Oliveira",
      alunos: 28,
      sala: "Lab 01",
      horario: "18:00 - 22:00",
      ano: "3º Ano",
      status: "Ativa",
    },
    {
      id: 2,
      nome: "TDS-2023",
      curso: "Tecnologia e Sistemas de Informação",
      formador: "Lúcio Oliveira",
      alunos: 25,
      sala: "Lab 02",
      horario: "18:00 - 22:00",
      ano: "4º Ano",
      status: "Ativa",
    },
    {
      id: 3,
      nome: "TDS-2025",
      curso: "Tecnologia e Sistemas de Informação",
      formador: "Maria Santos",
      alunos: 30,
      sala: "Lab 03",
      horario: "18:00 - 22:00",
      ano: "2º Ano",
      status: "Ativa",
    },
    {
      id: 4,
      nome: "REDES-2024",
      curso: "Redes e Comunicações",
      formador: "Paulo Silva",
      alunos: 22,
      sala: "Lab 04",
      horario: "09:00 - 13:00",
      ano: "3º Ano",
      status: "Inativa",
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm("Tem certeza que deseja excluir esta turma?")) {
      setTurmas(turmas.filter(turma => turma.id !== id));
    }
  };

  const handleEdit = (turma) => {
    setSelectedTurma(turma);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedTurma(null);
    setShowModal(true);
  };

  const filteredTurmas = turmas.filter(turma =>
    turma.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    turma.curso.toLowerCase().includes(searchTerm.toLowerCase()) ||
    turma.formador.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const turmasAtivas = turmas.filter(t => t.status === "Ativa").length;
  const totalAlunos = turmas.reduce((acc, t) => acc + t.alunos, 0);

  return (
    <div className="turmas-admin-container">
      {/* Sidebar do Admin */}
      <aside className="turmas-admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <School size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Gestão de Turmas</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <School size={24} />
          </div>
          <div className="info-text">
            <h4>Turmas</h4>
            <p>Gerencie todas as turmas</p>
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
              <School size={14} />
              <span>{turmas.length} Turmas</span>
            </div>
            <div className="stat-mini">
              <Users size={14} />
              <span>{turmasAtivas} Ativas</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="turmas-admin-main">
        <header className="turmas-admin-header">
          <div className="header-title">
            <h1>Gestão de Turmas</h1>
            <p>Administre todas as turmas do sistema</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-add" onClick={handleAdd}>
              <Plus size={18} />
              <span>Nova Turma</span>
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon turmas-bg">
              <School size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{turmas.length}</div>
              <div className="stat-label">Total de Turmas</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon ativas-bg">
              <School size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{turmasAtivas}</div>
              <div className="stat-label">Turmas Ativas</div>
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
              <Users size={28} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{Math.round(totalAlunos / turmas.length)}</div>
              <div className="stat-label">Média por Turma</div>
            </div>
          </div>
        </div>

        {/* Barra de Pesquisa */}
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar por nome, curso ou formador..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tabela de Turmas */}
        <div className="turmas-table-container">
          <div className="table-header">
            <h3>Lista de Turmas</h3>
            <div className="table-stats">
              <span>{filteredTurmas.length} turmas encontradas</span>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Turma</th>
                  <th>Curso</th>
                  <th>Formador</th>
                  <th>Alunos</th>
                  <th>Sala</th>
                  <th>Horário</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredTurmas.map((turma) => (
                  <tr key={turma.id}>
                    <td className="turma-nome">
                      <div className="turma-icon">
                        <School size={16} />
                      </div>
                      <div>
                        <strong>{turma.nome}</strong>
                        <small>{turma.ano}</small>
                      </div>
                    </td>
                    <td>{turma.curso}</td>
                    <td className="formador-cell">
                      <User size={14} />
                      <span>{turma.formador}</span>
                    </td>
                    <td className="alunos-cell">
                      <Users size={14} />
                      <span>{turma.alunos}</span>
                    </td>
                    <td className="sala-cell">
                      <MapPin size={14} />
                      <span>{turma.sala}</span>
                    </td>
                    <td className="horario-cell">
                      <Clock size={14} />
                      <span>{turma.horario}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${turma.status === 'Ativa' ? 'active' : 'inactive'}`}>
                        {turma.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="edit-btn" onClick={() => handleEdit(turma)} title="Editar">
                        <Edit size={16} />
                      </button>
                      <button className="view-btn" title="Ver detalhes">
                        <Eye size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(turma.id)} title="Excluir">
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
            <School size={18} />
            <span>Resumo das Turmas</span>
          </div>
          <div className="resumo-grid">
            {turmas.map(turma => (
              <div key={turma.id} className="resumo-card">
                <div className="resumo-card-header">
                  <School size={20} className="resumo-icon" />
                  <span className={`status ${turma.status === 'Ativa' ? 'active' : 'inactive'}`}>
                    {turma.status}
                  </span>
                </div>
                <div className="resumo-card-body">
                  <h4>{turma.nome}</h4>
                  <p>{turma.curso}</p>
                  <div className="resumo-details">
                    <span><Users size={12} /> {turma.alunos} alunos</span>
                    <span><MapPin size={12} /> {turma.sala}</span>
                  </div>
                </div>
                <div className="resumo-card-footer">
                  <span className="formador">{turma.formador}</span>
                  <ChevronRight size={16} className="arrow" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal de Adicionar/Editar Turma */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedTurma ? "Editar Turma" : "Nova Turma"}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Nome da Turma</label>
                <input type="text" placeholder="Ex: TDS-2024" defaultValue={selectedTurma?.nome} />
              </div>
              <div className="form-group">
                <label>Curso</label>
                <select defaultValue={selectedTurma?.curso}>
                  <option>Tecnologia e Sistemas de Informação</option>
                  <option>Redes e Comunicações</option>
                  <option>Programação Web</option>
                </select>
              </div>
              <div className="form-group">
                <label>Formador Responsável</label>
                <input type="text" placeholder="Nome do formador" defaultValue={selectedTurma?.formador} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Sala</label>
                  <input type="text" placeholder="Sala/Laboratório" defaultValue={selectedTurma?.sala} />
                </div>
                <div className="form-group">
                  <label>Horário</label>
                  <input type="text" placeholder="Ex: 18:00 - 22:00" defaultValue={selectedTurma?.horario} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Ano</label>
                  <select defaultValue={selectedTurma?.ano}>
                    <option>1º Ano</option>
                    <option>2º Ano</option>
                    <option>3º Ano</option>
                    <option>4º Ano</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select defaultValue={selectedTurma?.status}>
                    <option>Ativa</option>
                    <option>Inativa</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Número de Alunos</label>
                <input type="number" placeholder="0" defaultValue={selectedTurma?.alunos} />
              </div>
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