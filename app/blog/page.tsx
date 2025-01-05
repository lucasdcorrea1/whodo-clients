"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

interface Post {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  image: string;
  likes: number;
  likedByUser: boolean;
  timestamp: string;
}

const BlogPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const response: Post[] = await Promise.resolve([
        {
          id: "1",
          author: "João Silva",
          avatar: "/CodeCraf3.svg",
          title: "5 Tendências de Tecnologia para 2025",
          content:
            "Explore as principais tendências tecnológicas que estão moldando o futuro, desde IA até computação quântica.",
          image: "/LGPD.svg",
          likes: 120,
          likedByUser: false,
          timestamp: "2024-12-25T10:00:00Z",
        },
        {
          id: "2",
          author: "Ana Oliveira",
          avatar: "/CodeCraf2.svg",
          title: "A Revolução do Desenvolvimento com Low-Code",
          content:
            "Descubra como plataformas low-code estão acelerando a criação de aplicações e transformando empresas.",
          image: "/CodeCraf.svg",
          likes: 85,
          likedByUser: true,
          timestamp: "2024-12-24T18:30:00Z",
        },
        {
          id: "3",
          author: "Carlos Lima",
          avatar: "/Avatar.svg",
          title: "Segurança Cibernética no Mundo Hiperconectado",
          content:
            "Entenda os desafios de segurança no mundo digital e como proteger seus dados de ameaças cibernéticas.",
          image: "/AppMobile4.svg",
          likes: 230,
          likedByUser: false,
          timestamp: "2024-12-23T14:45:00Z",
        },
      ]);

      setPosts(response);
      setLoading(false);
    };

    fetchPosts();
  }, []);

  const toggleLike = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByUser: !post.likedByUser,
              likes: post.likedByUser ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-200">Carregando posts...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen py-20 px-4 z-20">
      <h1 className="text-4xl font-extrabold mb-12 text-gray-200">Feed de Artigos</h1>
      <div className="w-full max-w-4xl space-y-8">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            className="bg-gray-800 shadow-lg rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header do post */}
            <div className="flex items-center p-4">
              <img
                src={post.avatar}
                alt={post.author}
                className="w-12 h-12 rounded-full mr-4 border-2 border-indigo-400"
              />
              <div>
                <h2 className="font-semibold text-gray-200 text-lg">
                  {post.author}
                </h2>
                <span className="text-sm text-gray-400">
                  {new Intl.DateTimeFormat("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(post.timestamp))}
                </span>
              </div>
            </div>

            {/* Imagem do post */}
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover"
              />
            )}

            {/* Conteúdo do post */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-200 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {post.content}
              </p>

              {/* Likes */}
              <div className="flex items-center">
                <button
                  className="flex items-center text-gray-400 hover:text-red-500 focus:outline-none"
                  onClick={() => toggleLike(post.id)}
                  aria-label={post.likedByUser ? "Descurtir post" : "Curtir post"}
                >
                  <FiHeart
                    className={`w-6 h-6 mr-2 transition-colors duration-300 ${
                      post.likedByUser ? "text-red-500" : "text-gray-400"
                    }`}
                  />
                  <span className="text-sm">
                    {post.likes} {post.likes === 1 ? "like" : "likes"}
                  </span>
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