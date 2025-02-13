"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import ProductModal from "@/components/main/ProductModal";
import BulkEditModal from "@/components/main/BulkEditModal"; // Ajuste conforme seu componente
import { useNotification } from "@/contexts/NotificationContext";
import { productService } from "@/services/AdminService";
import { Product } from "@/types/Consultancy";
import FloatingNewProductButton from "@/components/main/FloatingNewProductButton";

interface ProductResponse {
  items: unknown[];
  totalPages: number;
}

interface Filters {
  Search: string;
  MinPrice: number | null;
  MaxPrice: number | null;
  IsVisible: boolean;
  CategoryName: string;
}

const ProductManagementPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Modais
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showBulkEditModal, setShowBulkEditModal] = useState<boolean>(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  // Filtros iniciais
  const [filters, setFilters] = useState<Filters>({
    Search: "",
    MinPrice: null,
    MaxPrice: null,
    IsVisible: false,
    CategoryName: "",
  });

  const pageSize = 8;
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Monta os parâmetros removendo os filtros vazios
        const queryParams = {
          PageNumber: currentPage,
          PageSize: pageSize,
        };

        const data: ProductResponse = await productService.getProducts(pageSize, currentPage);

        const normalizedProducts: Product[] = data.items.map((item: any) => ({
          id: item.id,
          name: item.name,
          sku: item.sku,
          description: item.description || "",
          price: item.price,
          priceDiscount: item.priceDiscount,
          stockQuantity: item.stockQuantity,
          weight: item.weight,
          isActive: item.isActive,
          freeShipping: item.freeShipping,
          categories: item.categories || [],
          images: item.images || [],
          seoTags: item.seoTags || [],
          seoBrands: item.seoBrands || [],
          seoTitle: item.seoTitle || "",
          seoDescription: item.seoDescription || "",
        }));
        setProducts(normalizedProducts);
        setTotalPages(data.totalPages);
      } catch (err: unknown) {
        setError("Erro ao carregar produtos.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, filters]);

  // Handlers individuais
  const handleViewProduct = (productId: string) => {
    showNotification(`Visualizando produto com ID: ${productId}`, "info");
  };

  const handleEditProduct = (productId: string) => {
    const foundProduct = products.find((p) => p.id === productId);
    if (!foundProduct) {
      showNotification("Produto não encontrado.", "error");
      return;
    }
    setProductToEdit(foundProduct);
    setShowEditModal(true);
  };

  const handleDeleteProduct = (productId: string) => {
    showNotification(`Produto com ID ${productId} excluído com sucesso.`, "success");
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setSelectedProducts((prev) => prev.filter((id) => id !== productId));
  };

  const handleCreateProduct = () => {
    setProductToEdit(null);
    setShowEditModal(true);
  };

  const handleSaveSingleProductEdits = (updatedProduct: Product) => {
    if (updatedProduct.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
      );
    } else {
      const newProduct = { ...updatedProduct, id: String(Date.now()) };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setShowEditModal(false);
    setProductToEdit(null);
  };

  // Bulk edit handlers
  const toggleSelectProduct = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(
        products.map((p) => p.id!).filter((id): id is string => Boolean(id))
      );
    }
  };

  const handleBulkEdit = () => {
    if (selectedProducts.length < 2) {
      showNotification("Selecione pelo menos dois produtos para edição em massa.", "info");
      return;
    }
    setShowBulkEditModal(true);
  };

  const handleApplyBulkEdits = (updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id !== undefined && selectedProducts.includes(prod.id)
          ? { ...prod, ...updatedFields }
          : prod
      )
    );
    setShowBulkEditModal(false);
    setSelectedProducts([]);
  };

  const handleFilterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  if (loading)
    return (
      <p className="text-center text-white text-lg mt-10">
        Carregando produtos...
      </p>
    );
  if (error)
    return (
      <p className="text-center text-red-500 text-lg mt-10">{error}</p>
    );

  return (
    <>
      <div className="overflow-x-hidden">

        {/* Botão flutuante para novo produto */}
        <div className="fixed bottom-8 right-8 z-50">
          <FloatingNewProductButton onNewProductClick={handleCreateProduct} />
        </div>

        {/* Header */}
        <header className="relative z-20 pt-16 pb-4 bg-transparent overflow-visible">
          {/* Elementos decorativos */}
          <div className="relative z-50 max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-yellow-400 drop-shadow-2xl tracking-wider">
              Coleção Exclusiva
            </h1>
            <div className="mt-2 h-1 w-48 mx-auto bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full" />
            <p className="mt-4 text-xl text-gray-200">
              Descubra, edite e crie produtos com uma experiência única e sofisticada.
            </p>
          </div>
          <div className="mt-8 w-screen">
            <div className="mx-auto h-1 max-w-7xl bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full" />
          </div>
        </header>

        {/* Seção de Filtros */}
        <div className="relative z-40 max-w-7xl mx-auto px-4 mb-4">
          <form onSubmit={handleFilterSubmit} className="space-y-2">
            {/* Barra de Pesquisa */}
            <div>
              <input
                type="text"
                placeholder="Pesquisar..."
                value={filters.Search}
                onChange={(e) =>
                  setFilters({ ...filters, Search: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow focus:outline-none focus:border-indigo-500"
              />
            </div>
            {/* Filtros adicionais */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="number"
                placeholder="Preço Mínimo"
                value={filters.MinPrice !== null ? filters.MinPrice : ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    MinPrice: e.target.value ? Number(e.target.value) : null,
                  })
                }
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
              />
              <input
                type="number"
                placeholder="Preço Máximo"
                value={filters.MaxPrice !== null ? filters.MaxPrice : ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    MaxPrice: e.target.value ? Number(e.target.value) : null,
                  })
                }
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
              />
              <div className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={filters.IsVisible}
                  onChange={(e) =>
                    setFilters({ ...filters, IsVisible: e.target.checked })
                  }
                  className="w-5 h-5 cursor-pointer"
                />
                <label className="text-white text-sm">Visível</label>
              </div>
              <input
                type="text"
                placeholder="Categoria"
                value={filters.CategoryName}
                onChange={(e) =>
                  setFilters({ ...filters, CategoryName: e.target.value })
                }
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Filtrar
              </button>
            </div>
          </form>
        </div>


        {/* Seção para Seleção em Massa */}
        <div className="relative z-40 max-w-7xl mx-auto px-4 mb-4 flex items-center justify-between">
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={selectedProducts.length === products.length && products.length > 0}
              onChange={toggleSelectAll}
              className="w-5 h-5 cursor-pointer"
            />
            <label className="ml-2 text-white">Selecionar todos</label>
          </div>
          {selectedProducts.length >= 2 && (
            <button
              onClick={handleBulkEdit}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
            >
              Editar em Massa ({selectedProducts.length} selecionados)
            </button>
          )}
        </div>


        {/* Grid de Cards */}
        <main className="bg-transparent mb-60  relative z-30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className={`relative bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl ${selectedProducts.includes(product.id!)
                      ? "ring-4 ring-green-400"
                      : ""
                    }`}
                >
                  {/* Checkbox para seleção */}
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id!)}
                    onChange={() => toggleSelectProduct(product.id!)}
                    className="absolute top-2 right-2 w-5 h-5 z-10 cursor-pointer"
                  />
                  <div className="relative h-56 w-full">
                    <img
                      src={product.images?.[0]?.url || "/placeholder.png"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-20 transition-opacity pointer-events-none" />
                  </div>
                  <div className="p-4">
                    <h2 className="text-xl font-semibold text-gray-800 truncate">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                      {product.description}
                    </p>
                    <div className="mt-3 text-lg font-bold text-indigo-500">
                      R$ {product.price.toFixed(2)}
                    </div>
                    <div className="mt-4 flex justify-between">
                      <button
                        onClick={() => handleViewProduct(product.id!)}
                        className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
                        title="Visualizar"
                      >
                        <FiEye size={20} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleEditProduct(product.id!)}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                        title="Editar"
                      >
                        <FiEdit size={20} className="text-gray-700" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id!)}
                        className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition-colors"
                        title="Excluir"
                      >
                        <FiTrash2 size={20} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Paginação */}

            <div className="flex justify-center mt-6 items-center gap-6">
              <button
                onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="text-gray-300 text-lg">{`Página ${currentPage} de ${totalPages}`}</span>
              <button
                onClick={() =>
                  currentPage < totalPages && setCurrentPage(currentPage + 1)
                }
                disabled={currentPage === totalPages}
                className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
              >
                Próxima
              </button>

            </div>

          </div>
          <div className="mt-8 w-screen">
            <div className="mx-auto h-1 max-w-7xl bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full" />
          </div>
        </main>

        {/* Modal para edição individual */}
        {showEditModal && (
          <ProductModal
            product={productToEdit || undefined}
            onClose={() => {
              setShowEditModal(false);
              setProductToEdit(null);
            }}
            onSave={handleSaveSingleProductEdits}
          />
        )}

        {/* Modal para edição em massa */}
        {showBulkEditModal && (
          <BulkEditModal
            onClose={() => setShowBulkEditModal(false)}
            onSave={handleApplyBulkEdits}
          />
        )}
      </div>

    </>
  );
};

export default ProductManagementPage;
