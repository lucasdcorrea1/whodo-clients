"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { slideInFromLeft, slideInFromRight, slideInFromTop } from '@/utils/motion'
import { CheckBadgeIcon } from '@heroicons/react/24/solid'

const SkillText = () => {
  return (
    <div className="w-full min-h-[500px] flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-3 px-4 border border-[#7042f88b] opacity-90 flex items-center rounded-md bg-black/60"
      >
        <CheckBadgeIcon className="text-[#b49bff] mr-2 h-5 w-5" />
        <h1 className="Welcome-text text-lg text-gray-200">
          Inovação e Estratégia ao Seu Alcance
        </h1>
      </motion.div>
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-3xl text-white font-bold mt-8 text-center leading-tight"
      >
        Soluções de E-commerce por Assinatura Sob Medida
      </motion.div>
      <motion.div
        variants={slideInFromRight(0.5)}
        className="text-xl text-gray-300 mt-6 text-center leading-relaxed max-w-4xl"
      >
        Oferecemos plataformas completas e personalizadas para alavancar seu negócio online com eficiência e profissionalismo.
      </motion.div>
    </div>
  )
}

export default SkillText
