import "./Horarios.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Pencil,
  BarChart3,
  Clock3,
  School,
  UserCircle,
  Settings,
  LogOut,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  QrCode,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Horarios() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTurma, setSelectedTurma] = useState("MT-12");
  const [showModal, setShowModal] = useState(false);
  const [editingHorario, setEditingHorario] = useState(null);

 
  const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  
 
  const horariosPadrao = [
    { hora: "08:00 - 10:00", periodo: "Manhã" },
    { hora: "10:00 - 12:00", periodo: "Manhã" },
    { hora: "12:30 - 14:00", periodo: "Manhã" },
    { hora: "14:00 - 16:00", periodo: "Tarde" },
    { hora: "16:00 - 18:00", periodo: "Tarde" },
  ];


  const [horarios, setHorarios] = useState({
    "MT-08": [
      { dia: "Segunda", horarioId: 1, disciplina: "Programação Web", professor: "Lúcio Oliveira", sala: "Sala 01", cor: "#6366f1" },
      { dia: "Segunda", horarioId: 2, disciplina: "Banco de Dados", professor: "Maria Santos", sala: "Sala 02", cor: "#10b981" },
      { dia: "Terça", horarioId: 1, disciplina: "Estrutura de Dados", professor: "Carlos Lima", sala: "Sala 01", cor: "#f59e0b" },
      { dia: "Terça", horarioId: 2, disciplina: "Engenharia Software", professor: "Lúcio Oliveira", sala: "Sala 03", cor: "#8b5cf6" },
      { dia: "Quarta", horarioId: 1, disciplina: "Sistemas Operativos", professor: "Ana Costa", sala: "Sala 02", cor: "#ec4899" },
      { dia: "Quarta", horarioId: 2, disciplina: "Redes de Computadores", professor: "Paulo Silva", sala: "Sala 01", cor: "#14b8a6" },
      { dia: "Quinta", horarioId: 1, disciplina: "Programação Web", professor: "Lúcio Oliveira", sala: "Sala 01", cor: "#6366f1" },
      { dia: "Quinta", horarioId: 2, disciplina: "Banco de Dados", professor: "Maria Santos", sala: "Sala 02", cor: "#10b981" },
      { dia: "Sexta", horarioId: 1, disciplina: "Metodologias Ágeis", professor: "Lúcio Oliveira", sala: "Sala 03", cor: "#f59e0b" },
    ],
    "MT-12": [
      { dia: "Segunda", horarioId: 1, disciplina: "Arquitetura Web", professor: "Lúcio Oliveira", sala: "Sala 01", cor: "#6366f1" },
      { dia: "Terça", horarioId: 1, disciplina: "Cloud Computing", professor: "Ana Costa", sala: "Sala 02", cor: "#10b981" },
      { dia: "Quarta", horarioId: 1, disciplina: "Segurança Informática", professor: "Paulo Silva", sala: "Sala 01", cor: "#8b5cf6" },
    ],
    "MT-14": [
      { dia: "Segunda", horarioId: 1, disciplina: "Fundamentos Web", professor: "Lúcio Oliveira", sala: "Sala 01", cor: "#6366f1" },
      { dia: "Quarta", horarioId: 1, disciplina: "Algoritmos", professor: "Carlos Lima", sala: "Sala 02", cor: "#f59e0b" },
      { dia: "Sexta", horarioId: 1, disciplina: "Introdução BD", professor: "Maria Santos", sala: "Sala 01", cor: "#10b981" },
    ]
  });

  const turmas = ["MT-08", "MT-10", "MT-12", " MT-14", "MT-16", ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getHorarioByDia = (dia) => {
    const horariosTurma = horarios[selectedTurma] || [];
    return horariosTurma.filter(h => h.dia === dia);
  };

  const getHorarioInfo = (horarioId) => {
    return horariosPadrao.find(h => h.id === horarioId);
  };

  const handleAddHorario = () => {
    setEditingHorario(null);
    setShowModal(true);
  };

  const handleEditHorario = (horario) => {
    setEditingHorario(horario);
    setShowModal(true);
  };

  const handleSaveHorario = (novoHorario) => {
    if (editingHorario) {
    
      const updatedHorarios = horarios[selectedTurma].map(h => 
        h.dia === editingHorario.dia && h.horarioId === editingHorario.horarioId ? novoHorario : h
      );
      setHorarios({ ...horarios, [selectedTurma]: updatedHorarios });
    } else {
      
      setHorarios({ 
        ...horarios, 
        [selectedTurma]: [...(horarios[selectedTurma] || []), novoHorario] 
      });
    }
    setShowModal(false);
  };

  const handleDeleteHorario = (dia, horarioId) => {
    if (window.confirm("Tem certeza que deseja remover este horário?")) {
      const updatedHorarios = horarios[selectedTurma].filter(h => 
        !(h.dia === dia && h.horarioId === horarioId)
      );
      setHorarios({ ...horarios, [selectedTurma]: updatedHorarios });
    }
  };

  const weekDays = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

  return (
    <div className="horarios-container">
    
      <aside className="horarios-sidebar">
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

          <NavLink to="/horarios" className="nav-link active">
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

      {/* Conteúdo Principal */}
      <main className="horarios-main">
        <header className="horarios-header">
          <div className="header-title">
            <h2>Gestão de Horários</h2>
            <p>Visualize e gerencie os horários das turmas</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Terminar Sessão</span>
            </button>
          </div>
        </header>

       
        <div className="turma-selector">
          <div className="turma-info">
            <School size={20} />
            <span>Selecione a Turma:</span>
          </div>
          <div className="turma-buttons">
            {turmas.map(turma => (
              <button
                key={turma}
                className={`turma-btn ${selectedTurma === turma ? 'active' : ''}`}
                onClick={() => setSelectedTurma(turma)}
              >
                {turma}
              </button>
            ))}
          </div>
          <button className="add-horario-btn" onClick={handleAddHorario}>
            <Plus size={18} />
            <span>Adicionar Aula</span>
          </button>
        </div>

        
        <div className="horario-grid">
          
          <div className="grid-header">
            <div className="time-col">
              <Clock size={18} />
              <span>Horário</span>
            </div>
            {diasSemana.map(dia => (
              <div key={dia} className="day-col">
                <span className="day-name">{dia}</span>
              </div>
            ))}
          </div>

          
          {horariosPadrao.map(horario => (
            <div key={horario.id} className="grid-row">
              <div className="time-cell">
                <span className="time">{horario.hora}</span>
                <span className="periodo">{horario.periodo}</span>
              </div>
              
              {diasSemana.map(dia => {
                const aula = getHorarioByDia(dia).find(a => a.horarioId === horario.id);
                return (
                  <div key={`${dia}-${horario.id}`} className="aula-cell">
                    {aula ? (
                      <div 
                        className="aula-card"
                        style={{ borderLeftColor: aula.cor }}
                      >
                        <div className="aula-disciplina">
                          <span className="disciplina-nome">{aula.disciplina}</span>
                          <div className="aula-actions">
                            <button 
                              className="aula-edit" 
                              onClick={() => handleEditHorario(aula)}
                              title="Editar"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button 
                              className="aula-delete" 
                              onClick={() => handleDeleteHorario(dia, horario.id)}
                              title="Remover"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                        <div className="aula-professor">
                          <User size={10} />
                          <span>{aula.professor}</span>
                        </div>
                        <div className="aula-sala">
                          <MapPin size={10} />
                          <span>{aula.sala}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="aula-empty">
                        <span>—</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        
        <div className="legenda-horarios">
          <div className="legenda-title">
            <CalendarIcon size={16} />
            <span>Informações:</span>
          </div>
          <div className="legenda-items">
            <div className="legenda-item">
              <div className="legenda-cor"></div>
              <span>Aula atribuída</span>
            </div>
            <div className="legenda-item">
              <div className="legenda-cor empty"></div>
              <span>Horário livre</span>
            </div>
            <div className="legenda-item">
              <Edit3 size={12} />
              <span>Editar aula</span>
            </div>
            <div className="legenda-item">
              <Trash2 size={12} />
              <span>Remover aula</span>
            </div>
          </div>
        </div>
      </main>

     
      {showModal && (
        <HorarioModal
          onClose={() => setShowModal(false)}
          onSave={handleSaveHorario}
          editingHorario={editingHorario}
          diasSemana={diasSemana}
          horariosPadrao={horariosPadrao}
          selectedTurma={selectedTurma}
        />
      )}
    </div>
  );
}


function HorarioModal({ onClose, onSave, editingHorario, diasSemana, horariosPadrao, selectedTurma }) {
  const [formData, setFormData] = useState({
    dia: editingHorario?.dia || diasSemana[0],
    horarioId: editingHorario?.horarioId || horariosPadrao[0].id,
    disciplina: editingHorario?.disciplina || "",
    professor: editingHorario?.professor || "",
    sala: editingHorario?.sala || "",
    cor: editingHorario?.cor || "#6366f1",
  });

  const cores = [
    "#6366f1", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", 
    "#14b8a6", "#3b82f6", "#ef4444", "#06b6d4", "#84cc16"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.disciplina && formData.professor && formData.sala) {
      onSave(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editingHorario ? "Editar Aula" : "Adicionar Nova Aula"}</h3>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Dia da Semana</label>
            <select 
              value={formData.dia} 
              onChange={(e) => setFormData({ ...formData, dia: e.target.value })}
              required
            >
              {diasSemana.map(dia => (
                <option key={dia} value={dia}>{dia}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Horário</label>
            <select 
              value={formData.horarioId} 
              onChange={(e) => setFormData({ ...formData, horarioId: parseInt(e.target.value) })}
              required
            >
              {horariosPadrao.map(horario => (
                <option key={horario.id} value={horario.id}>
                  {horario.hora} - {horario.periodo}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Disciplina</label>
            <input 
              type="text" 
              value={formData.disciplina} 
              onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
              placeholder="Ex: Programação Web"
              required
            />
          </div>

          <div className="form-group">
            <label>Professor</label>
            <input 
              type="text" 
              value={formData.professor} 
              onChange={(e) => setFormData({ ...formData, professor: e.target.value })}
              placeholder="Nome do professor"
              required
            />
          </div>

          <div className="form-group">
            <label>Sala/Laboratório</label>
            <input 
              type="text" 
              value={formData.sala} 
              onChange={(e) => setFormData({ ...formData, sala: e.target.value })}
              placeholder="Ex: Sala 01, Sala 03"
              required
            />
          </div>

          <div className="form-group">
            <label>Cor da Disciplina</label>
            <div className="cores-selector">
              {cores.map(cor => (
                <button
                  key={cor}
                  type="button"
                  className={`cor-btn ${formData.cor === cor ? 'active' : ''}`}
                  style={{ backgroundColor: cor }}
                  onClick={() => setFormData({ ...formData, cor })}
                />
              ))}
            </div>
          </div>

          <div className="modal-buttons">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-save">
              <Save size={16} />
              <span>{editingHorario ? "Salvar Alterações" : "Adicionar Aula"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}