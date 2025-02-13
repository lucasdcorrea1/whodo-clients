import axios from "axios";

const API_GO_URL = "https://walrus-app-hpj92.ondigitalocean.app";

// Define a tipagem para a resposta do GPT
interface GPTMessage {
  content: string;
}

interface GPTChoice {
  message: GPTMessage;
}

interface GPTResponse {
  choices: GPTChoice[];
}

// Defina a interface de Template de acordo com a estrutura da resposta.
// Ajuste os campos conforme sua necessidade.
export interface Template {
  id: number;
  name: string;
  // Adicione outros campos conforme a estrutura da sua API
}

export const IAService = {
  async getSEOData(prompt: string): Promise<string> {
    // Faz a chamada POST para /api/gpt
    const response = await axios.post<GPTResponse>(
      `${API_GO_URL}/api/gpt`,
      { prompt },
      { headers: { "Content-Type": "application/json" } }
    );

    return response.data.choices[0].message.content;
  },

  async getTemplateById(templateId: string | number): Promise<Template> {
    const response = await axios.get<Template>(
      `${API_GO_URL}/templates/${templateId}`
    );
    return response.data;
  },

  async getChatResponse(prompt: string): Promise<string> {
    const response = await fetch("/api/gpt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    return data.message;
  },
};
