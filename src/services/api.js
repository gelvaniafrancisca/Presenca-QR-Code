const API_URL = "http://localhost:8000"; // troca depois para o teu backend real

// ====================== LOGIN ======================
export async function loginUser({ email, senha }) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, senha }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        msg: data?.msg || "Erro ao fazer login",
      };
    }

    return data; // esperado: { token: "..." }
  } catch (error) {
    return {
      msg: "Erro de conexão com o servidor",
    };
  }
}

// ====================== CADASTRO ======================
export async function registerUser({ nome, email, senha, escola }) {
  try {
    const response = await fetch(`${API_URL}/cadastro`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome,
        email,
        senha,
        escola,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        msg: data?.msg || "Erro ao cadastrar usuário",
      };
    }

    return data;
  } catch (error) {
    return {
      msg: "Erro de conexão com o servidor",
    };
  }
}