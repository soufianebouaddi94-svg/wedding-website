'use client'

import { motion } from 'framer-motion'
import { Heart, Instagram, Facebook } from 'lucide-react'

interface Props {
  config: {
    couple: {
      bride: { firstName: string; lastName: string }
      groom: { firstName: string; lastName: string }
    }
    wedding: { date: string; hashtag: string }
    social: { instagram: string; facebook: string }
  }
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'RSVP', href: '#rsvp' },
  { label: 'Registry', href: '#registry' },
  { label: 'Travel', href: '#venue' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({ config }: Props) {
  const { bride, groom } = config.couple
  const weddingDate = new Date(config.wedding.date)
  const formattedDate = weddingDate.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#1A1410] text-white overflow-hidden">
      {/* Gold top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1410] to-[#0D0A08]" />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A66B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Top section */}
        <div className="text-center mb-16">
          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex flex-col items-center mb-8"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-6xl sm:text-8xl font-light text-gold">
                {bride.firstName[0]}
              </span>
              <span className="font-serif text-3xl sm:text-5xl text-white/40">♡</span>
              <span className="font-serif text-6xl sm:text-8xl font-light text-gold">
                {groom.firstName[0]}
              </span>
            </div>
            <div className="mt-2 text-[10px] tracking-[0.4em] uppercase text-white/40 font-sans">
              Forever & Always
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl font-light text-white mb-3"
          >
            {bride.firstName} {bride.lastName} & {groom.firstName} {groom.lastName}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-xs tracking-[0.25em] uppercase text-gold/80 mb-8"
          >
            {formattedDate}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center gap-4 justify-center mb-10"
          >
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-gold text-xl">❧</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold/50" />
          </motion.div>

          {/* Hashtag */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block px-5 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8"
          >
            <span className="font-sans text-sm font-medium text-gold">{config.wedding.hashtag}</span>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-4"
          >
            {config.social.instagram && (
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold/40 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {config.social.facebook && (
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold/40 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            )}
          </motion.div>
        </div>

        {/* Navigation */}
        <div className="border-t border-white/5 pt-10">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="font-sans text-xs tracking-[0.15em] uppercase text-white/30 hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Copyright */}
          <div className="text-center">
            <p className="font-sans text-xs text-white/20 flex items-center justify-center gap-2">
              <span>© {new Date().getFullYear()} {bride.firstName} & {groom.firstName}. All rights reserved.</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                Made with <Heart className="w-3 h-3 text-gold fill-gold" /> in Lake Como
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
