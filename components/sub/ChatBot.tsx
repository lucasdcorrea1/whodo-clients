"use client";

import React, { useState, useEffect, useRef } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { IAService } from "@/services/IAService";
import { useNotification } from "@/contexts/NotificationContext";

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([
    { sender: "bot", text: "Olá! Sou o assistente virtual da Brillify. Como posso te ajudar hoje?" }
  ]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { showNotification } = useNotification();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const extractJSON = (responseText: string): { response: string } => {
    try {
      console.log("Resposta bruta da IA:", responseText);
      
      const jsonStart = responseText.indexOf("{");
      const jsonEnd = responseText.lastIndexOf("}") + 1;
      if (jsonStart === -1 || jsonEnd === -1) {
        throw new Error("Resposta da IA não está no formato esperado.");
      }
      return JSON.parse(responseText.substring(jsonStart, jsonEnd));
    } catch (error) {
      console.error("Falha ao processar a resposta da IA:", responseText);
      return { response: "Desculpe, não consegui entender sua pergunta." };
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    
    try {
      const prompt = `Você é um assistente virtual da Brillify e deve agir como um funcionário de suporte. Sua resposta deve estar **EXCLUSIVAMENTE** no seguinte formato JSON, sem qualquer outro texto antes ou depois:\n\n{\n  \"response\": \"Aqui vai a resposta clara e objetiva sobre a Brillify.\"\n}\n\nSe a pergunta não for relacionada à Brillify, responda educadamente que só pode responder perguntas sobre a empresa.\n\nIMPORTANTE: Responda **apenas** com o JSON válido e **nada mais**!\n\nUsuário: ${input}\nAssistente:`;
      
      const aiResponse = await IAService.getChatResponse(prompt);
      const data = extractJSON(aiResponse);
      setMessages((prev) => [...prev, { sender: "bot", text: data.response }]);
    } catch (error) {
      console.error("Erro ao obter resposta da IA", error);
      showNotification("Erro ao processar a resposta da IA.", "error");
      setMessages((prev) => [...prev, { sender: "bot", text: "Desculpe, algo deu errado. Tente novamente mais tarde." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-16 right-6 flex flex-col items-end z-20"> 
      {isOpen && (
        <div className="w-80 bg-gray-900 text-white rounded-lg shadow-lg p-4 flex flex-col">
          <div className="flex justify-between items-center pb-2 border-b border-gray-700">
            <span className="font-semibold">Chat de Suporte</span>
            <FiX className="cursor-pointer" onClick={() => setIsOpen(false)} />
          </div>
          <div className="flex-1 overflow-y-auto max-h-60 mt-2">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} my-1`}>
                <div className={`p-2 rounded-lg max-w-xs text-sm ${msg.sender === "user" ? "bg-blue-600" : "bg-gray-700"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="mt-2 flex items-center border-t border-gray-700 pt-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-gray-800 text-white p-2 rounded-l-md focus:outline-none"
              placeholder="Digite sua mensagem..."
              disabled={loading}
            />
            <button onClick={sendMessage} className="bg-blue-600 p-2 rounded-r-md" disabled={loading}>
              {loading ? "..." : <FiSend size={18} />}
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        <FiMessageCircle size={24} />
      </button>
    </div>
  );
};

export default ChatBot;
