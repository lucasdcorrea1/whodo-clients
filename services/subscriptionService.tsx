import axios from "axios";

export const getUserSubscriptions = async (token: string) => {
  const response = await axios.get("https://apihml.codecrafterrs.com.br/api/v1/order/subscriptions", {
    headers: {
      Accept: "*/*",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};