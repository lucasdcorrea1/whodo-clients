"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { blogService } from "@/services/AdminService";

interface Post {
  id: string; // Ajustado para string (GUID)
  title: string;
  content: string;
  authorId: string;
  likes: number;
  views: number;
  createdAt: string;
  imageUrls?: string[] | null; // Suporte a undefined e null
}

const BlogPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Função para buscar posts
  const fetchPosts = async () => {
    try {
      const posts = await blogService.getPosts();
      // Normaliza os dados para garantir que `imageUrls` não seja undefined
      const normalizedPosts = posts.map((post) => ({
        ...post,
        imageUrls: post.imageUrls ?? null,
      }));
      setPosts(normalizedPosts);
      setLoading(false);
    } catch (error) {
      console.error("Erro ao buscar posts:", error);
      setLoading(false);
    }
  };

  // Função para incrementar visualizações
  const incrementView = async (postId: string) => {
    try {
      await blogService.incrementView(postId);
    } catch (error) {
      console.error("Erro ao incrementar visualizações:", error);
    }
  };

  // Função para alternar likes
  const toggleLike = async (postId: string) => {
    try {
      await blogService.incrementLike(postId);
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                likes: post.likes + 1,
              }
            : post
        )
      );
    } catch (error) {
      console.error("Erro ao alternar like:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-200">Carregando posts...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen py-20 px-4" style={{ zIndex: 21 }}>
      <h1 className="text-4xl font-extrabold mb-12 text-gray-200">Feed de Artigos</h1>
      <div className="w-full max-w-4xl space-y-8">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            className="bg-gray-800 shadow-lg rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => incrementView(post.id)}
          >
            {/* Header do post */}
            <div className="flex items-center p-4">
              <div>
                <h2 className="font-semibold text-gray-200 text-lg">Autor ID: {post.authorId}</h2>
                <span className="text-sm text-gray-400">
                  {new Intl.DateTimeFormat("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(post.createdAt))}
                </span>
              </div>
            </div>

            {/* Imagens do post */}
            {post.imageUrls && post.imageUrls.length > 0 ? (
              <div className="flex overflow-x-auto">
                {post.imageUrls.map((imageUrl, index) => (
                  <img
                    key={index}
                    src={imageUrl}
                    alt={`Imagem ${index + 1}`}
                    className="w-full h-64 object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="w-full h-64 flex items-center justify-center bg-gray-700">
                <span className="text-gray-400">Sem imagens disponíveis</span>
              </div>
            )}

            {/* Conteúdo do post */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-200 mb-2">{post.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{post.content}</p>

              {/* Likes */}
              <div className="flex items-center">
                <button
                  className="flex items-center text-gray-400 hover:text-red-500 focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation(); // Evita que o clique no botão incremente a visualização
                    toggleLike(post.id);
                  }}
                  aria-label="Curtir post"
                >
                  <FiHeart className="w-6 h-6 mr-2 transition-colors duration-300" />
                  <span className="text-sm">{post.likes} likes</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
