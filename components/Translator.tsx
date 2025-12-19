'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select'
import { translateToEmojis, supportedLanguages, type LanguageCode } from '@/data/signEmojis'
import { EmojiOutput } from './EmojiOutput'
import { Loader2, Sparkles, Languages } from 'lucide-react'

export function Translator() {
  const [inputText, setInputText] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en')
  const [translatedEmojis, setTranslatedEmojis] = useState<string[]>([])
  const [isTranslating, setIsTranslating] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const handleTranslate = async () => {
    if (!inputText.trim()) return

    setIsTranslating(true)
    setShowResult(false)

    // Simulate translation delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800))

    const emojis = translateToEmojis(inputText, selectedLanguage)
    setTranslatedEmojis(emojis)
    setIsTranslating(false)
    setShowResult(true)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleTranslate()
    }
  }

  const handleLanguageChange = (value: LanguageCode) => {
    setSelectedLanguage(value)
    setShowResult(false)
    setTranslatedEmojis([])
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Input Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Card className="backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
          <CardHeader className="text-center pb-6">
            <motion.div
              className="flex items-center justify-center gap-3 mb-4"
              variants={itemVariants}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Languages className="w-8 h-8 text-primary" />
              </motion.div>
              <CardTitle className="text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Text to Sign Language Emojis
              </CardTitle>
            </motion.div>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Language Selector */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center"
            >
              <div className="w-full max-w-xs">
                <label htmlFor="language-select" className="block text-sm font-medium mb-3 text-muted-foreground">
                  Choose Language
                </label>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                    <SelectTrigger
                      id="language-select"
                      className="h-12 text-lg border-2 border-border/50 hover:border-primary/50 transition-colors duration-300 bg-background/50 backdrop-blur-sm"
                      aria-label="Select language"
                    >
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent className="backdrop-blur-sm bg-background/95 border-border/50">
                      {supportedLanguages.map((lang) => (
                        <SelectItem
                          key={lang.code}
                          value={lang.code}
                          className="text-lg py-3 hover:bg-primary/10 transition-colors duration-200"
                        >
                          {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>
              </div>
            </motion.div>

            {/* Text Input */}
            <motion.div variants={itemVariants}>
              <label htmlFor="text-input" className="block text-sm font-medium mb-3 text-muted-foreground">
                Enter your text
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <textarea
                  id="text-input"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={`Type your message in ${supportedLanguages.find(l => l.code === selectedLanguage)?.name}...`}
                  className="w-full min-h-[140px] rounded-xl border-2 border-border/50 bg-background/50 backdrop-blur-sm px-6 py-4 text-lg ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/50 transition-all duration-300 resize-none shadow-lg hover:shadow-xl"
                  aria-describedby="text-input-help"
                />
              </motion.div>
              <motion.p
                id="text-input-help"
                className="text-sm text-muted-foreground mt-3 flex items-center gap-2"
                variants={itemVariants}
              >
                <Sparkles className="w-4 h-4" />
                Press Enter to translate. Only known words will be converted to emojis.
              </motion.p>
            </motion.div>

            {/* Translate Button */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center pt-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Button
                  onClick={handleTranslate}
                  disabled={!inputText.trim() || isTranslating}
                  size="lg"
                  className="text-xl px-12 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <AnimatePresence mode="wait">
                    {isTranslating ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3"
                      >
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Translating...
                      </motion.div>
                    ) : (
                      <motion.div
                        key="translate"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3"
                      >
                        <Languages className="w-6 h-6" />
                        Translate to Emojis
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Output Section */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
          >
            <Card className="backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Sign Language Emojis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <EmojiOutput emojis={translatedEmojis} />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* No results message */}
      <AnimatePresence>
        {inputText.trim() && translatedEmojis.length === 0 && !isTranslating && showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="text-center py-8"
          >
            <motion.div
              className="bg-muted/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50 max-w-md mx-auto"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-6xl mb-4">🤔</div>
              <p className="text-lg text-muted-foreground mb-2">
                No matching emojis found
              </p>
              <p className="text-sm text-muted-foreground">
                Try using simpler, more common words in {supportedLanguages.find(l => l.code === selectedLanguage)?.name}.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
