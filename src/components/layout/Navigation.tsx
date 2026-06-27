'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Story', href: '#story' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'RSVP', href: '#rsvp' },
  { label: 'Registry', href: '#registry' },
  { label: 'Travel', href: '#venue' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

interface Props {
  config: {
    couple: { bride: { firstName: string }; groom: { firstName: string } }
  }
}

export default function Navigation({ config }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') {
      setDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { threshold: 0.3 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#1A1610]/95 backdrop-blur-md shadow-card py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-2 group"
          >
            <span className="text-lg">💍</span>
            <div className="text-left">
              <div className="font-serif text-lg font-semibold text-gold-dark dark:text-gold leading-none">
                {config.couple.bride.firstName} & {config.couple.groom.firstName}
              </div>
              <div className="text-[9px] tracking-[0.2em] uppercase text-gold/70 font-sans font-medium">
                Forever Begins
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`relative px-3 py-2 text-[11px] font-sans font-medium tracking-[0.12em] uppercase transition-all duration-200 rounded-lg
                  ${activeSection === link.href.replace('#', '')
                    ? 'text-gold-dark dark:text-gold'
                    : 'text-[#6B5E4E] dark:text-[#9B8E82] hover:text-gold-dark dark:hover:text-gold'
                  }`}
              >
                {link.label}
                {activeSection === link.href.replace('#', '') && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-full flex items-center justify-center text-gold hover:bg-gold/10 transition-all duration-200"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => scrollTo('#rsvp')}
              className="hidden sm:flex items-center gap-1 px-5 py-2.5 rounded-full text-[11px] font-sans font-semibold tracking-[0.12em] uppercase
                bg-gradient-to-r from-gold to-gold-dark text-white shadow-luxury
                hover:shadow-luxury-hover hover:scale-105 transition-all duration-300"
            >
              RSVP Now
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-gold hover:bg-gold/10 transition-all duration-200"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[150]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[80vw] max-w-sm bg-ivory dark:bg-[#1A1610] z-[200] shadow-luxury-lg flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-beige dark:border-gold/10">
                <div className="font-serif text-xl text-gold-dark dark:text-gold">Our Wedding</div>
                <button onClick={() => setMobileOpen(false)} className="text-gold">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left py-4 font-serif text-2xl text-[#2C2416] dark:text-[#F5F0E8] hover:text-gold border-b border-beige/50 dark:border-gold/10 transition-colors"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
              <div className="p-6">
                <button
                  onClick={() => scrollTo('#rsvp')}
                  className="w-full py-4 rounded-xl text-sm font-sans font-semibold tracking-widest uppercase
                    bg-gradient-to-r from-gold to-gold-dark text-white shadow-luxury"
                >
                  RSVP Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
