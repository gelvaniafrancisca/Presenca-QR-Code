import "./ConfiguracoesAdmin.css";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  ArrowLeft,
  Save,
  User,
  Bell,
  Shield,
  Database,
  Mail,
  Globe,
  Monitor,
  Smartphone,
  Lock,
  Key,
  RefreshCw,
  Download,
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Clock,
  Calendar,
  Activity,
  Server,
  Cloud,
  HardDrive,
  Wifi,
  Users,
  GraduationCap,
  School,
  BookOpen,
} from "lucide-react";
import { useState } from "react";

export default function ConfiguracoesAdmin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("geral");
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [configuracoes, setConfiguracoes] = useState({
    // Configurações Gerais
    sistemaNome: "QR Presence",
    sistemaVersao: "2.0.0",
    sistemaLogo: "/logo.png",
    idioma: "pt-PT",
    fusoHorario: "Europe/Lisbon",
    
    // Configurações de Notificações
    notificacoesEmail: true,
    notificacoesPush: true,
    notificacoesSMS: false,
    alertaPresenca: true,
    alertaNotas: true,
    alertaFaltas: true,
    
    // Configurações de Segurança
    duasFatores: false,
    tempoSessao: 60,
    tentativasLogin: 5,
    politicaSenha: "media",
    
    // Configurações de Backup
    backupAutomatico: true,
    frequenciaBackup: "diario",
    backupHorario: "02:00",
    manterBackups: 30,
    
    // Configurações de API
    apiUrl: "https://api.qrpresence.com",
    apiKey: "••••••••••••••••",
  });

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleChange = (key, value) => {
    setConfiguracoes({ ...configuracoes, [key]: value });
  };

  const tabs = [
    { id: "geral", label: "Geral", icon: <Settings size={18} /> },
    { id: "notificacoes", label: "Notificações", icon: <Bell size={18} /> },
    { id: "seguranca", label: "Segurança", icon: <Shield size={18} /> },
    { id: "backup", label: "Backup", icon: <Database size={18} /> },
    { id: "api", label: "API", icon: <Server size={18} /> },
  ];

  return (
    <div className="config-admin-container">
      {/* Sidebar do Admin */}
      <aside className="config-admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="logo-icon">
              <Settings size={28} />
            </div>
            <div className="brand-text">
              <h3>QR Presence</h3>
              <span>Configurações</span>
            </div>
          </div>
        </div>

        <div className="sidebar-info">
          <div className="info-icon">
            <Settings size={24} />
          </div>
          <div className="info-text">
            <h4>Configurações</h4>
            <p>Personalize o sistema</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-link" onClick={() => navigate("/dashboardadmin")}>
            <ArrowLeft size={20} />
            <span>Voltar ao Dashboard</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="versao-info">
            <span>Versão {configuracoes.sistemaVersao}</span>
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="config-admin-main">
        <header className="config-admin-header">
          <div className="header-title">
            <h1>Configurações do Sistema</h1>
            <p>Personalize e configure o sistema de acordo com suas necessidades</p>
          </div>
          
          <div className="header-actions">
            <button className="btn-save-header" onClick={handleSave}>
              <Save size={18} />
              <span>Salvar Alterações</span>
            </button>
          </div>
        </header>

        {/* Mensagem de Sucesso */}
        {saveSuccess && (
          <div className="success-message">
            <CheckCircle size={20} />
            <span>Configurações salvas com sucesso!</span>
          </div>
        )}

        {/* Tabs */}
        <div className="tabs-container">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Conteúdo das Tabs */}
        <div className="config-content">
          {/* Tab Geral */}
          {activeTab === "geral" && (
            <div className="config-section">
              <div className="section-header">
                <Globe size={20} />
                <h3>Configurações Gerais</h3>
                <p>Configure as informações básicas do sistema</p>
              </div>

              <div className="config-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nome do Sistema</label>
                    <input 
                      type="text" 
                      value={configuracoes.sistemaNome}
                      onChange={(e) => handleChange("sistemaNome", e.target.value)}
                    />
                    <small>Nome que aparece no cabeçalho do sistema</small>
                  </div>
                  <div className="form-group">
                    <label>Versão</label>
                    <input 
                      type="text" 
                      value={configuracoes.sistemaVersao}
                      onChange={(e) => handleChange("sistemaVersao", e.target.value)}
                    />
                    <small>Versão atual do sistema</small>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Idioma Padrão</label>
                    <select 
                      value={configuracoes.idioma}
                      onChange={(e) => handleChange("idioma", e.target.value)}
                    >
                      <option value="pt-PT">Português (Portugal)</option>
                      <option value="pt-BR">Português (Brasil)</option>
                      <option value="en-US">English (US)</option>
                      <option value="en-GB">English (UK)</option>
                      <option value="es-ES">Español</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Fuso Horário</label>
                    <select 
                      value={configuracoes.fusoHorario}
                      onChange={(e) => handleChange("fusoHorario", e.target.value)}
                    >
                      <option value="Europe/Lisbon">Europe/Lisbon (WET)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                      <option value="America/Sao_Paulo">America/São Paulo (BRT)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Logo do Sistema</label>
                  <div className="upload-area">
                    <Upload size={24} />
                    <div>
                      <p>Clique ou arraste para fazer upload</p>
                      <small>Formatos: PNG, JPG, SVG. Tamanho máximo: 2MB</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Notificações */}
          {activeTab === "notificacoes" && (
            <div className="config-section">
              <div className="section-header">
                <Bell size={20} />
                <h3>Configurações de Notificações</h3>
                <p>Configure como os usuários recebem notificações</p>
              </div>

              <div className="config-form">
                <div className="toggle-group">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Mail size={18} />
                      <div>
                        <strong>Notificações por Email</strong>
                        <p>Enviar notificações por email</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.notificacoesEmail}
                        onChange={(e) => handleChange("notificacoesEmail", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Monitor size={18} />
                      <div>
                        <strong>Notificações Push</strong>
                        <p>Notificações no navegador</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.notificacoesPush}
                        onChange={(e) => handleChange("notificacoesPush", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Smartphone size={18} />
                      <div>
                        <strong>Notificações por SMS</strong>
                        <p>Enviar SMS para os usuários</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.notificacoesSMS}
                        onChange={(e) => handleChange("notificacoesSMS", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="separator"></div>

                <div className="section-subtitle">
                  <AlertCircle size={16} />
                  <span>Alertas Automáticos</span>
                </div>

                <div className="toggle-group">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Activity size={18} />
                      <div>
                        <strong>Alerta de Presença</strong>
                        <p>Notificar quando aluno falta</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.alertaPresenca}
                        onChange={(e) => handleChange("alertaPresenca", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div className="toggle-item">
                    <div className="toggle-info">
                      <GraduationCap size={18} />
                      <div>
                        <strong>Alerta de Notas</strong>
                        <p>Notificar quando nota é lançada</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.alertaNotas}
                        onChange={(e) => handleChange("alertaNotas", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div className="toggle-item">
                    <div className="toggle-info">
                      <Clock size={18} />
                      <div>
                        <strong>Alerta de Faltas</strong>
                        <p>Notificar quando atingir limite de faltas</p>
                      </div>
                    </div>
                    <label className="switch">
                      <input 
                        type="checkbox" 
                        checked={configuracoes.alertaFaltas}
                        onChange={(e) => handleChange("alertaFaltas", e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Segurança */}
          {activeTab === "seguranca" && (
            <div className="config-section">
              <div className="section-header">
                <Shield size={20} />
                <h3>Configurações de Segurança</h3>
                <p>Configure as políticas de segurança do sistema</p>
              </div>

              <div className="config-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Tempo de Sessão (minutos)</label>
                    <input 
                      type="number" 
                      value={configuracoes.tempoSessao}
                      onChange={(e) => handleChange("tempoSessao", e.target.value)}
                    />
                    <small>Tempo máximo de inatividade</small>
                  </div>
                  <div className="form-group">
                    <label>Tentativas de Login</label>
                    <input 
                      type="number" 
                      value={configuracoes.tentativasLogin}
                      onChange={(e) => handleChange("tentativasLogin", e.target.value)}
                    />
                    <small>Número de tentativas antes de bloquear</small>
                  </div>
                </div>

                <div className="form-group">
                  <label>Política de Senha</label>
                  <select 
                    value={configuracoes.politicaSenha}
                    onChange={(e) => handleChange("politicaSenha", e.target.value)}
                  >
                    <option value="baixa">Baixa - Apenas 6 caracteres</option>
                    <option value="media">Média - 8 caracteres, letras e números</option>
                    <option value="alta">Alta - 10+ caracteres, maiúsculas, minúsculas, números e símbolos</option>
                  </select>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <Lock size={18} />
                    <div>
                      <strong>Autenticação de Dois Fatores</strong>
                      <p>Requer código adicional no login</p>
                    </div>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={configuracoes.duasFatores}
                      onChange={(e) => handleChange("duasFatores", e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="security-actions">
                  <button className="btn-security">
                    <Key size={16} />
                    <span>Alterar Chave de API</span>
                  </button>
                  <button className="btn-security">
                    <RefreshCw size={16} />
                    <span>Resetar Senhas</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Backup */}
          {activeTab === "backup" && (
            <div className="config-section">
              <div className="section-header">
                <Database size={20} />
                <h3>Configurações de Backup</h3>
                <p>Configure os backups automáticos da base de dados</p>
              </div>

              <div className="config-form">
                <div className="toggle-item">
                  <div className="toggle-info">
                    <Cloud size={18} />
                    <div>
                      <strong>Backup Automático</strong>
                      <p>Realizar backup automaticamente</p>
                    </div>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={configuracoes.backupAutomatico}
                      onChange={(e) => handleChange("backupAutomatico", e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Frequência de Backup</label>
                    <select 
                      value={configuracoes.frequenciaBackup}
                      onChange={(e) => handleChange("frequenciaBackup", e.target.value)}
                    >
                      <option value="horario">A cada hora</option>
                      <option value="diario">Diário</option>
                      <option value="semanal">Semanal</option>
                      <option value="mensal">Mensal</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Horário do Backup</label>
                    <input 
                      type="time" 
                      value={configuracoes.backupHorario}
                      onChange={(e) => handleChange("backupHorario", e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Manter Backups (dias)</label>
                  <input 
                    type="number" 
                    value={configuracoes.manterBackups}
                    onChange={(e) => handleChange("manterBackups", e.target.value)}
                  />
                  <small>Backups mais antigos serão removidos automaticamente</small>
                </div>

                <div className="backup-actions">
                  <button className="btn-backup">
                    <Download size={16} />
                    <span>Backup Agora</span>
                  </button>
                  <button className="btn-restore">
                    <Upload size={16} />
                    <span>Restaurar Backup</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab API */}
          {activeTab === "api" && (
            <div className="config-section">
              <div className="section-header">
                <Server size={20} />
                <h3>Configurações de API</h3>
                <p>Configure as integrações com sistemas externos</p>
              </div>

              <div className="config-form">
                <div className="form-group">
                  <label>URL da API</label>
                  <input 
                    type="text" 
                    value={configuracoes.apiUrl}
                    onChange={(e) => handleChange("apiUrl", e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Chave de API</label>
                  <div className="password-input">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      value={configuracoes.apiKey}
                      onChange={(e) => handleChange("apiKey", e.target.value)}
                    />
                    <button onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="api-info">
                  <div className="api-status">
                    <Wifi size={16} />
                    <span>Status da API:</span>
                    <strong className="online">Online</strong>
                  </div>
                  <div className="api-status">
                    <Activity size={16} />
                    <span>Última requisição:</span>
                    <strong>Há 2 minutos</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Botão Salvar Fixo */}
        <div className="save-footer">
          <button className="btn-save-footer" onClick={handleSave}>
            <Save size={18} />
            <span>Salvar Todas as Configurações</span>
          </button>
        </div>
      </main>
    </div>
  );
}