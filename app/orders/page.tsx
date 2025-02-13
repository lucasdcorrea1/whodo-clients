"use client";

import React, { useEffect, useState } from "react";

// Tipagem para pedidos
interface Order {
  id: number;
  store: string;
  total: string;
  date: string;
  status: "Pendente" | "Concluído" | "Cancelado";
}

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Simulação de dados. Substituir por chamada à API no futuro.
    const fetchOrders = async () => {
      const mockOrders: Order[] = [
        { id: 1, store: "Loja A", total: "R$ 200,00", date: "2025-01-25", status: "Concluído" },
        { id: 2, store: "Loja B", total: "R$ 450,00", date: "2025-01-24", status: "Pendente" },
        { id: 3, store: "Loja A", total: "R$ 150,00", date: "2025-01-23", status: "Cancelado" },
      ];
      setOrders(mockOrders);
    };

    fetchOrders();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-5xl bg-white bg-opacity-10 backdrop-blur-md shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-purple-300 mb-6 text-center">Pedidos</h1>
        <div className="overflow-x-auto rounded-lg">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                <th className="py-3 px-4 font-medium">ID do Pedido</th>
                <th className="py-3 px-4 font-medium">Loja</th>
                <th className="py-3 px-4 font-medium">Total</th>
                <th className="py-3 px-4 font-medium">Data</th>
                <th className="py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={order.id}
                  className={`${
                    index % 2 === 0 ? "bg-purple-900/30" : "bg-purple-800/30"
                  } hover:bg-purple-700/50 transition-all`}
                >
                  <td className="py-3 px-4 text-white">{order.id}</td>
                  <td className="py-3 px-4 text-white">{order.store}</td>
                  <td className="py-3 px-4 text-white">{order.total}</td>
                  <td className="py-3 px-4 text-white">{order.date}</td>
                  <td
                    className={`py-3 px-4 font-medium ${
                      order.status === "Concluído"
                        ? "text-green-400"
                        : order.status === "Pendente"
                        ? "text-yellow-400"
                        : "text-red-400"
                    }`}
                  >
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
