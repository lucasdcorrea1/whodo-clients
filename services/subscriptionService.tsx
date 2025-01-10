import axios from "axios";

export const getUserSubscriptions = async (token) => {
  const response = await axios.get("https://apihml.codecrafterrs.com.br/api/v1/order/subscriptions", {
    headers: {
      Accept: "*/*",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createSubscription = async (token, value) => {
  const payload = {
    imputModel: {
      value: value, // Ajuste para enviar o valor corretamente
    },
  };

  try {
    const response = await axios.post(
      "https://apihml.codecrafterrs.com.br/api/v1/order/subscription",
      payload,
      {
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    // Lançar o erro detalhado para tratamento no componente
    throw error.response?.data || { message: "Erro desconhecido." };
  }
};
