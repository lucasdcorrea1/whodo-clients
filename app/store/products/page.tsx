"use client";

import React, { useState, useEffect } from "react";
import { productService } from "@/services/AdminService";
import { useNotification } from "@/contexts/NotificationContext";
import { FiEdit, FiPlus, FiTrash2, FiEye } from "react-icons/fi";

interface ProductImage {
  id: string;
  url: string;
  isMain: boolean;
}

interface Product {
  id: string;
  name: string;
  description?: string; // Campo adicionado como opcional
  price: number;
  images?: ProductImage[]; // Campo opcional
}

const ProductManagementPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const pageSize = 10;
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getProducts(pageSize, currentPage);

        const normalizedProducts = data.items.map((product) => ({
          id: product.id,
          name: product.name,
          description: product.description || "", // Garantir que description seja uma string
          price: product.price,
          images: product.images || [], // Garantir que images seja um array
        }));

        setProducts(normalizedProducts);
        setTotalPages(data.totalPages);
      } catch (err: any) {
        setError(err.message || "Erro ao carregar produtos.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleEditProduct = (productId: string) => {
    showNotification(`Você está editando o produto com ID: ${productId}`, "info");
    // Redirecionar para a página de edição
  };

  const handleViewProduct = (productId: string) => {
    showNotification(`Visualizando o produto com ID: ${productId}`, "info");
    // Implementar visualização
  };

  const handleDeleteProduct = (productId: string) => {
    showNotification(`Produto com ID: ${productId} excluído com sucesso`, "success");
    // Implementar exclusão
  };

  const handleCreateProduct = () => {
    showNotification("Redirecionando para criar novo produto.", "success");
    // Redirecionar para a página de criação
  };

  if (loading) {
    return <p>Carregando produtos...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <main className="min-h-screen px-8 py-16 relative z-20">
      <div className="absolute inset-0 bg-gradient-to-br -z-10"></div>

      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white">Gerenciamento de Produtos</h1>
        <p className="text-gray-300 mt-2">Visualize, edite e gerencie os produtos da loja.</p>
      </header>

      <div className="flex justify-end mb-6">
        <button
          onClick={handleCreateProduct}
          className="flex items-center gap-2 bg-indigo-500 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-600 transition"
        >
          <FiPlus /> Novo Produto
        </button>
      </div>

      <table className="w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-4 py-2 text-left">Imagem</th>
            <th className="px-4 py-2 text-left">Nome</th>
            <th className="px-4 py-2 text-left">Descrição</th>
            <th className="px-4 py-2 text-right">Preço</th>
            <th className="px-4 py-2 text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t hover:bg-gray-100 transition">
              <td className="px-4 py-2">
                <img
                  src={product.images?.find((img) => img.isMain)?.url || "/placeholder.png"}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
              </td>
              <td className="px-4 py-2 font-medium text-gray-800">{product.name}</td>
              <td className="px-4 py-2 text-gray-600 truncate max-w-xs">{product.description}</td>
              <td className="px-4 py-2 text-right font-bold text-indigo-500">
                R$ {product.price.toFixed(2)}
              </td>
              <td className="px-4 py-2 text-center flex justify-center gap-2">
                <button
                  onClick={() => handleViewProduct(product.id)}
                  className="bg-blue-500 text-white px-3 py-2 rounded-lg shadow hover:bg-blue-600 transition"
                >
                  <FiEye />
                </button>
                <button
                  onClick={() => handleEditProduct(product.id)}
                  className="bg-gray-200 text-gray-800 px-3 py-2 rounded-lg shadow hover:bg-gray-300 transition"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded-lg shadow hover:bg-red-600 transition"
                >
                  <FiTrash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition disabled:opacity-50"
        >
          Anterior
        </button>
        <p className="text-gray-300">
          Página {currentPage} de {totalPages}
        </p>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition disabled:opacity-50"
        >
          Próxima
        </button>
      </div>
    </main>
  );
};

export default ProductManagementPage;
