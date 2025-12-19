'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface EmojiOutputProps {
  emojis: string[]
}

export function EmojiOutput({ emojis }: EmojiOutputProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  if (emojis.length === 0) {
    return null
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const emojiVariants = {
    hidden: {
      opacity: 0,
      scale: 0.3,
      y: 50,
      rotate: -180
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        mass: 0.8,
      },
    },
    hover: {
      scale: 1.3,
      y: -10,
      rotate: [0, -5, 5, 0],
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 1.1,
      rotate: 360,
      transition: {
        duration: 0.3,
      },
    },
  }

  return (
    <motion.div
      className="flex flex-wrap justify-center items-center gap-6 p-8 min-h-[250px] bg-gradient-to-br from-background/50 to-accent/10 rounded-3xl border border-border/30 backdrop-blur-sm"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {emojis.map((emoji, index) => (
        <motion.div
          key={`${emoji}-${index}`}
          variants={emojiVariants}
          whileHover="hover"
          whileTap="tap"
          onHoverStart={() => setHoveredIndex(index)}
          onHoverEnd={() => setHoveredIndex(null)}
          className="relative cursor-pointer group"
        >
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: hoveredIndex === index ? 1 : 0,
              scale: hoveredIndex === index ? 1.5 : 0,
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Emoji */}
          <motion.div
            className="text-7xl relative z-10 select-none group-hover:drop-shadow-2xl transition-all duration-300"
            role="img"
            aria-label={`Sign language emoji ${index + 1}`}
            whileHover={{
              filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))"
            }}
          >
            {emoji}
          </motion.div>

          {/* Floating particles effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/40 rounded-full"
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 0,
                }}
                animate={{
                  x: Math.cos((i * 60 * Math.PI) / 180) * 40,
                  y: Math.sin((i * 60 * Math.PI) / 180) * 40,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      ))}

      {/* Background pattern */}
      <motion.div
        className="absolute inset-0 opacity-5 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent rounded-3xl" />
      </motion.div>
    </motion.div>
  )
}
