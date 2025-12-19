'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Heart, Users, Shield, Sparkles } from 'lucide-react'

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="w-full py-6 px-4 sm:px-6 lg:px-8 border-b border-border/50 backdrop-blur-sm bg-background/80"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <nav className="max-w-7xl mx-auto flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Deafio
              </Link>
            </motion.div>
            <div className="space-x-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/" className="text-foreground hover:text-primary transition-colors duration-300 relative group">
                  Home
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/translator" className="text-foreground hover:text-primary transition-colors duration-300 relative group">
                  Translator
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
            </div>
          </nav>
        </motion.header>

        {/* Main Content */}
        <main className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Hero Section */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center"
            >
              <motion.div
                variants={itemVariants}
                className="mb-8"
              >
                <motion.div
                  className="inline-flex items-center gap-3 bg-primary/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-primary/20"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <Heart className="w-6 h-6 text-primary" />
                  <span className="text-primary font-medium">Inclusive Communication</span>
                </motion.div>
                <motion.h1
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
                  variants={itemVariants}
                >
                  About
                  <motion.span
                    className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Deafio
                  </motion.span>
                </motion.h1>
                <motion.p
                  className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
                  variants={itemVariants}
                >
                  Bridging communication gaps between hearing and deaf communities through innovative emoji-based sign language translation.
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={itemVariants}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
            >
              <Card className="backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <CardHeader className="text-center pb-6">
                  <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    variants={floatingVariants}
                    animate="animate"
                  >
                    <Users className="w-8 h-8 text-primary" />
                    <CardTitle className="text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Our Mission
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <motion.p
                    className="text-lg text-muted-foreground leading-relaxed"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Deafio was created to make communication more inclusive and accessible for everyone.
                    We believe that technology should bring people together, not create barriers.
                  </motion.p>
                  <motion.p
                    className="text-muted-foreground leading-relaxed"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Our platform uses intuitive emoji representations to translate common words and phrases
                    into visual sign language concepts that can be easily understood by both hearing and deaf individuals.
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Accessibility Statement */}
            <motion.div
              variants={itemVariants}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
            >
              <Card className="backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <CardHeader className="text-center pb-6">
                  <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    variants={floatingVariants}
                    animate="animate"
                  >
                    <Shield className="w-8 h-8 text-secondary" />
                    <CardTitle className="text-3xl bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                      Accessibility & Inclusion
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <motion.p
                    className="text-muted-foreground text-center mb-6"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Accessibility is at the core of everything we do. Deafio is designed with:
                  </motion.p>
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {[
                      "High contrast colors for better visibility",
                      "Large, readable typography (minimum 16px)",
                      "Touch-friendly interface elements",
                      "Keyboard navigation support",
                      "Screen reader compatibility",
                      "Reduced motion options for vestibular disorders",
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border/30 hover:bg-muted/50 transition-all duration-300"
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <motion.div
                          className="w-2 h-2 bg-primary rounded-full flex-shrink-0"
                          variants={floatingVariants}
                          animate="animate"
                          style={{ animationDelay: `${index * 0.2}s` }}
                        />
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Disclaimer */}
            <motion.div
              variants={itemVariants}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
            >
              <Card className="border-yellow-200/50 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 backdrop-blur-sm shadow-2xl">
                <CardHeader className="text-center pb-6">
                  <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    variants={floatingVariants}
                    animate="animate"
                  >
                    <motion.div
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      ⚠️
                    </motion.div>
                    <CardTitle className="text-3xl text-yellow-800">
                      Important Disclaimer
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <motion.p
                    className="text-yellow-800 font-semibold text-lg"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    This tool is a communication aid, not a substitute for proper sign language.
                  </motion.p>
                  <motion.p
                    className="text-yellow-700 leading-relaxed"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Deafio uses simplified emoji representations for common concepts.
                    For accurate sign language communication, please consult with qualified sign language interpreters
                    or certified deaf education professionals.
                  </motion.p>
                  <motion.p
                    className="text-sm text-yellow-600 bg-yellow-100/50 rounded-lg p-4 border border-yellow-200/50"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    This is an educational tool designed to facilitate basic communication and promote inclusion.
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              variants={itemVariants}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href="/translator">
                  <Button size="lg" className="text-xl px-10 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Sparkles className="w-6 h-6" />
                      Try the Translator
                    </motion.div>
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
