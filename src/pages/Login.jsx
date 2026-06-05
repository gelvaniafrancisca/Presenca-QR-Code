import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import qrCode from "../assets/kinsta-qr-code.png";
import imagemFundo from "../assets/qr code.png";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagemErro, setMensagemErro] = useState("");

  const fazerLogin = async (e) => {
    e.preventDefault();
    setMensagemErro("");

    try {
      const resposta = await loginUser({ email, senha });

      if (resposta?.token) {
        localStorage.setItem("token", resposta.token);
        alert("Login feito com sucesso");
        navigate("/"); // ou dashboard
      } else {
        setMensagemErro(resposta?.msg || "Erro ao fazer login");
      }
    } catch (erro) {
      setMensagemErro("Erro ao conectar com o servidor");
    }
  };

  return (
    <div className="container-principal">
      <div className="cartao-login">

        {/* esquerda */}
        <div className="lado-esquerdo">
          <div className="marca">
            <div className="logo">
              <img src={qrCode} alt="Logo QR" className="logo-img" />
            </div>
            <h3>Sistema de Presenças</h3>
          </div>

          <h2>Entrar</h2>

          {mensagemErro && (
            <p className="mensagem-erro">{mensagemErro}</p>
          )}

          <form onSubmit={fazerLogin} className="formulario">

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

            <div className="links-row">
              <a href="#" className="link-esqueci-senha">
                Esqueceu a senha?
              </a>

              <a
                href="#"
                className="link-destaque"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/cadastro");
                }}
              >
                Cadastre-se
              </a>
            </div>

            <button type="submit" className="botao-entrar">
              Entrar
            </button>
          </form>
        </div>

        {/* direita */}
        <div
          className="lado-direito"
          style={{
            backgroundImage: `url(${imagemFundo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            position: "relative",
          }}
        >
          <div className="overlay"></div>

          <div className="conteudo-overlay">
            <h2>Controlo inteligente de presenças</h2>
            <p>
              Registe alunos automaticamente com QR Code e reduza erros manuais.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}