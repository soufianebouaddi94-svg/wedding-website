'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Send, Sparkles } from 'lucide-react'
import { GuestbookEntry } from '@/types'

interface Props {
  couple: {
    bride: { firstName: string }
    groom: { firstName: string }
  }
}

const SAMPLE_ENTRIES: GuestbookEntry[] = [
  {
    id: '1',
    name: 'Isabella & Marco',
    message: 'We are so incredibly happy for you both! Watching your love story unfold over the years has been one of life\'s greatest joys. Here\'s to a lifetime of adventures together! 🥂',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    likes: 12,
  },
  {
    id: '2',
    name: 'Aunt Catherine',
    message: 'My dearest Sophia and Alexander, may your marriage be filled with all the right ingredients — a heap of love, a dash of humour, a touch of romance, and a pinch of understanding. Wishing you a lifetime of happiness!',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    likes: 8,
  },
  {
    id: '3',
    name: 'The Rosenberg Family',
    message: 'Cannot wait to celebrate with you! You two are absolutely perfect for each other and this wedding is going to be the most magical evening. See you at the altar! 🌹',
    date: new Date(Date.now() - 86400000 * 7).toISOString(),
    likes: 15,
  },
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function Guestbook({ couple }: Props) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(SAMPLE_ENTRIES)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    try {
      const saved = localStorage.getItem('guestbook_entries')
      if (saved) setEntries([...SAMPLE_ENTRIES, ...JSON.parse(saved)])
      const liked = localStorage.getItem('guestbook_liked')
      if (liked) setLikedIds(new Set(JSON.parse(liked)))
    } catch {}
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    const newEntry: GuestbookEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      date: new Date().toISOString(),
      likes: 0,
    }

    const existing = entries.filter(e => !SAMPLE_ENTRIES.find(s => s.id === e.id))
    const updated = [newEntry, ...existing]
    setEntries([newEntry, ...entries])

    try { localStorage.setItem('guestbook_entries', JSON.stringify(updated)) } catch {}

    setName('')
    setMessage('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const toggleLike = (id: string) => {
    setEntries(prev => prev.map(e =>
      e.id === id ? { ...e, likes: likedIds.has(id) ? e.likes - 1 : e.likes + 1 } : e
    ))
    setLikedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      try { localStorage.setItem('guestbook_liked', JSON.stringify([...next])) } catch {}
      return next
    })
  }

  return (
    <section className="py-24 lg:py-32 bg-white dark:bg-[#1E1810]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Leave Your Wishes</p>
          <h2 className="font-serif text-5xl sm:text-6xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            Guestbook
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-base max-w-xl mx-auto">
            Leave a heartfelt message for {couple.bride.firstName} & {couple.groom.firstName}. Your words will be treasured forever.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-ivory dark:bg-[#1A1610] rounded-3xl p-8 mb-10 border border-beige-dark/40 dark:border-gold/10 shadow-card"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-6"
              >
                <div className="text-4xl mb-3">💌</div>
                <p className="font-serif text-2xl text-[#2C2416] dark:text-[#F5F0E8] mb-1">Message received!</p>
                <p className="font-sans text-sm text-[#9B8E82]">Thank you for your beautiful wishes.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">Share Your Wishes</span>
                </div>
                <input
                  className="luxury-input"
                  placeholder="Your name or family name..."
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
                <textarea
                  className="luxury-input resize-none h-28"
                  placeholder={`Write your heartfelt message for ${couple.bride.firstName} & ${couple.groom.firstName}...`}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl flex items-center justify-center gap-2
                    bg-gradient-to-r from-gold to-gold-dark text-white
                    font-sans font-semibold text-xs tracking-[0.2em] uppercase shadow-luxury hover:shadow-luxury-hover transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                  Leave a Wish
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Entries */}
        <div className="space-y-5">
          <AnimatePresence initial={false}>
            {entries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.4) }}
                className="bg-white dark:bg-[#1A1610] rounded-2xl p-6 shadow-card border border-beige/50 dark:border-gold/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-serif font-bold text-sm flex-none shadow-luxury">
                      {entry.name[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-base font-semibold text-[#2C2416] dark:text-[#F5F0E8] truncate">
                        {entry.name}
                      </p>
                      <p className="font-sans text-[10px] text-[#9B8E82] tracking-wide">{formatDate(entry.date)}</p>
                    </div>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleLike(entry.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 flex-none
                      ${likedIds.has(entry.id)
                        ? 'bg-red-50 dark:bg-red-900/20 text-red-400'
                        : 'bg-beige/50 dark:bg-gold/5 text-[#9B8E82] hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                      }`}
                  >
                    <Heart className={`w-3.5 h-3.5 transition-all ${likedIds.has(entry.id) ? 'fill-red-400' : ''}`} />
                    <span className="font-sans text-xs font-medium">{entry.likes}</span>
                  </motion.button>
                </div>

                <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed mt-4 pl-13">
                  {entry.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
