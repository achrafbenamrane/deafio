'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { useState, useEffect } from 'react'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * -0.01,
            y: mousePosition.y * -0.01,
          }}
          transition={{ type: "spring", stiffness: 30, damping: 15 }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="w-full py-6 px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <nav className="max-w-7xl mx-auto flex justify-between items-center">
            <motion.h1
              className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Deafio
            </motion.h1>
            <div className="space-x-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/translator" className="text-foreground hover:text-primary transition-colors duration-300 relative group">
                  Translator
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/about" className="text-foreground hover:text-primary transition-colors duration-300 relative group">
                  About
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
            </div>
          </nav>
        </motion.header>

        {/* Hero Section */}
        <main className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            className="max-w-6xl mx-auto text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
                variants={floatingVariants}
                animate="animate"
              >
                Bridge the Gap with
                <motion.span
                  className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Sign Language Emojis
                </motion.span>
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
                variants={itemVariants}
              >
                Deafio helps hearing and deaf communities communicate through intuitive emoji-based sign language translation.
                Start a conversation that everyone can understand.
              </motion.p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href="/translator">
                  <Button size="lg" className="text-xl px-10 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg hover:shadow-xl transition-all duration-300">
                    Start Translating
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Feature highlights */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {[
                {
                  emoji: "🌍",
                  title: "Inclusive Communication",
                  description: "Break down language barriers with visual emoji translation",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  emoji: "♿",
                  title: "Accessibility First",
                  description: "Designed with accessibility and usability in mind",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  emoji: "✨",
                  title: "Simple & Intuitive",
                  description: "Easy to use interface for everyone",
                  color: "from-purple-500 to-pink-500"
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="group"
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 h-full hover:bg-card/80 transition-all duration-300 shadow-lg hover:shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      className="text-5xl mb-4"
                      variants={floatingVariants}
                      animate="animate"
                      style={{ animationDelay: `${index * 0.5}s` }}
                    >
                      {feature.emoji}
                    </motion.div>
                    <motion.h3
                      className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      {feature.title}
                    </motion.h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
