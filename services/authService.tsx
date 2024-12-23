import axios from "axios";

const API_URL = "https://apihml.codecrafterrs.com.br/api/v1";

export const loginUser = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email,
    password,
  });

  // Salvar token e usuário no localStorage
  const { token, user } = response.data.data;
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return response.data;
};

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  cpfCnpj: string
) => {
  const response = await axios.post(`${API_URL}/user`, {
    name,
    email,
    password,
    CpfCnpj: cpfCnpj,
  });

  // Após o registro, pode-se optar por já realizar o login automaticamente.
  return response.data;
};

// Função para recuperar o token do localStorage
export const getToken = () => localStorage.getItem("token");

// Função para recuperar o usuário do localStorage
export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Função para limpar os dados do localStorage no logout
export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
