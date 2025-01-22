"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { blogService } from "@/services/AdminService";
import { Post } from "@/types/Consultancy";

const ArticleGallery: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const fetchPosts = async () => {
    try {
      const fetchedPosts = await blogService.getPosts();
      setPosts(fetchedPosts);
    } catch (error) {
      console.error("Erro ao buscar posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (postId: string) => {
    try {
      await blogService.incrementLike(postId);
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        )
      );
    } catch (error) {
      console.error("Erro ao curtir post:", error);
    }
  };

  const openModal = (post: Post) => {
    setSelectedPost(post);
    setCurrentImageIndex(0);
  };

  const closeModal = () => setSelectedPost(null);

  const selectImage = (index: number) => setCurrentImageIndex(index);

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-800 text-lg">Carregando artigos...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen pt-20 px-4">
      {/* Lista de Artigos em Feed Vertical */}
      <div className="flex flex-col items-center w-full max-w-2xl gap-6">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            className="relative bg-gray-800 shadow-lg rounded-lg overflow-hidden z-20 flex flex-col gap-4 p-4 hover:shadow-xl transition-shadow w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => openModal(post)}
          >
            {/* Imagem de Destaque */}
            {post.imageUrls && post.imageUrls.length > 0 ? (
              <img
                src={post.imageUrls[0]}
                alt="Imagem do post"
                className="w-full h-48 object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-48 bg-gray-700 flex items-center justify-center rounded-lg">
                <span className="text-gray-400">Sem imagem</span>
              </div>
            )}

            {/* Conteúdo do Card */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <img
                  src={post.authorProfile?.imageProfile || "/default-avatar.png"}
                  alt="Autor"
                  className="w-10 h-10 rounded-full object-cover border border-gray-500"
                />
                <span className="text-sm text-gray-400">
                  {post.authorProfile?.fullName || "Autor desconhecido"}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{post.title}</h3>
              <p className="text-gray-300 text-sm line-clamp-3">
                {post.content}
              </p>
              <div className="flex justify-between items-center mt-2">
                <button
                  className="flex items-center text-gray-400 hover:text-red-500 focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(post.id);
                  }}
                >
                  <FiHeart className="w-5 h-5 mr-1" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <span className="text-xs text-gray-500">
                  {post.views} visualizações
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-gray-900 text-white rounded-lg max-w-3xl w-full shadow-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-red-500 text-2xl"
              onClick={closeModal}
              aria-label="Fechar modal"
            >
              ×
            </button>

            {/* Carrossel de Imagens */}
            <div className="mb-6 relative">
              {selectedPost.imageUrls && selectedPost.imageUrls.length > 0 ? (
                <>
                  <img
                    src={selectedPost.imageUrls[currentImageIndex]}
                    alt="Carrossel"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {selectedPost.imageUrls.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => selectImage(index)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          index === currentImageIndex
                            ? "bg-blue-500 scale-110"
                            : "bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="w-full h-64 flex items-center justify-center bg-gray-700 rounded-lg">
                  <span>Nenhuma imagem disponível</span>
                </div>
              )}
            </div>

            {/* Conteúdo do Modal */}
            <div>
              <h2 className="text-2xl font-bold mb-4">{selectedPost.title}</h2>
              <p className="text-gray-300 mb-4">{selectedPost.content}</p>
              <div className="flex justify-between items-center">
                <button
                  className="flex items-center text-gray-400 hover:text-red-500 focus:outline-none"
                  onClick={() => toggleLike(selectedPost.id)}
                >
                  <FiHeart className="w-6 h-6 mr-2 transition-colors duration-300" />
                  <span>{selectedPost.likes} curtidas</span>
                </button>
                <span className="text-sm text-gray-500">
                  {selectedPost.views} visualizações
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleGallery;
