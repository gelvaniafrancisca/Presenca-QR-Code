import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import qrCode from "../assets/kinsta-qr-code.png";
import imagemFundo from "../assets/qr code.png";
import "./cadastro.css";

export default function Cadastro() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [escola, setEscola] = useState("");
  const [mensagemErro, setMensagemErro] = useState("");

  const fazerCadastro = async (e) => {
    e.preventDefault();
    setMensagemErro("");

    if (senha !== confirmarSenha) {
      setMensagemErro("As senhas não coincidem.");
      return;
    }

    if (!escola) {
      setMensagemErro("Selecione a escola.");
      return;
    }

    try {
      alert("Cadastro realizado com sucesso.");
      navigate("/login");
    } catch (erro) {
      setMensagemErro("Erro ao conectar com o servidor.");
    }
  };

  return (
    <div className="container-principal">
      <div className="cartao-login">

        <div className="lado-esquerdo">
          <div className="marca">
            <div className="logo">
              <img src={qrCode} alt="Logo QR" className="logo-img" />
            </div>
            <h3>Sistema de Presenças</h3>
          </div>

          <h2>Criar Conta</h2>

          {mensagemErro && (
            <p className="mensagem-erro">{mensagemErro}</p>
          )}

          <form onSubmit={fazerCadastro} className="formulario">

            <input
              type="text"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="campo-input"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="campo-input"
              required
            />

            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="campo-input"
              required
            />

            <input
              type="password"
              placeholder="Confirmar senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="campo-input"
              required
            />

            <select
              value={escola}
              onChange={(e) => setEscola(e.target.value)}
              className="campo-input"
              required
            >
              <option value="">Selecione o Instituto</option>
              <option>IPDDF</option>
              <option>IMIL</option>
              <option>IMEL</option>
            </select>

            <button type="submit" className="botao-entrar">
              Cadastrar
            </button>

            <p>
              Já tem conta?{" "}
              <Link to="/login" className="link-destaque">
                Entrar
              </Link>
            </p>

          </form>
        </div>

        <div
          className="lado-direito"
          style={{
            backgroundImage: `url(${imagemFundo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="overlay"></div>
          <div className="conteudo-overlay">
            <h2>Junte-se ao sistema</h2>
            <p>Gestão de presenças com QR Code.</p>
          </div>
        </div>

      </div>
    </div>
  );
}