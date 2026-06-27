'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useCountdown } from '@/hooks/useCountdown'
import { Calendar, BookHeart, ChevronDown } from 'lucide-react'

interface Props {
  config: {
    couple: {
      bride: { firstName: string; lastName: string }
      groom: { firstName: string; lastName: string }
    }
    wedding: { date: string; heroImage: string; hashtag: string }
  }
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center px-4 py-3 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl
        bg-white/10 backdrop-blur-md border border-white/20"
    >
      <span className="font-serif text-3xl sm:text-5xl font-light text-white tabular-nums leading-none">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans font-medium text-white/70 mt-1">
        {label}
      </span>
    </motion.div>
  )
}

const generateICS = (config: Props['config']) => {
  const date = new Date(config.wedding.date)
  const pad = (n: number) => String(n).padStart(2, '0')
  const format = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`

  const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Wedding//Wedding//EN
BEGIN:VEVENT
DTSTART:${format(date)}
DURATION:PT6H
SUMMARY:${config.couple.bride.firstName} & ${config.couple.groom.firstName}'s Wedding
DESCRIPTION:Join us to celebrate our special day! ${config.wedding.hashtag}
LOCATION:Lake Como, Italy
STATUS:CONFIRMED
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`

  const blob = new Blob([ics], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'wedding.ics'
  a.click()
  URL.revokeObjectURL(url)
}

export default function Hero({ config }: Props) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(config.wedding.date)
  const weddingDate = new Date(config.wedding.date)
  const formattedDate = weddingDate.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={config.wedding.heroImage}
          alt="Wedding hero"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
        {/* Warm golden tint */}
        <div className="absolute inset-0 bg-[#C9A66B]/10 mix-blend-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-gold/80" />
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium text-gold">
            We&apos;re Getting Married
          </span>
          <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-gold/80" />
        </motion.div>

        {/* Names */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif font-light text-white leading-none mb-3"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 7.5rem)' }}
        >
          {config.couple.bride.firstName}
          <span className="block text-gold italic" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            &
          </span>
          {config.couple.groom.firstName}
        </motion.h1>

        {/* Last names */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-serif text-white/60 text-lg sm:text-xl font-light tracking-[0.15em] mb-2"
        >
          {config.couple.bride.lastName} · {config.couple.groom.lastName}
        </motion.p>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[10px] sm:text-xs tracking-[0.25em] uppercase font-sans font-medium text-gold/90 mb-10"
        >
          {formattedDate}
        </motion.p>

        {/* Ornamental divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="flex items-center gap-3 mb-10 w-full max-w-xs"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-base">❧</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        {/* Countdown */}
        {!isExpired && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="grid grid-cols-4 gap-2 sm:gap-4 mb-10"
          >
            <CountdownBox value={days} label="Days" />
            <CountdownBox value={hours} label="Hours" />
            <CountdownBox value={minutes} label="Minutes" />
            <CountdownBox value={seconds} label="Seconds" />
          </motion.div>
        )}

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <button
            onClick={() => document.querySelector('#rsvp')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-2 px-8 py-4 rounded-full text-[11px] tracking-[0.2em] uppercase font-sans font-semibold
              bg-gradient-to-r from-gold to-gold-dark text-white
              shadow-luxury hover:shadow-luxury-hover hover:scale-105 transition-all duration-300"
          >
            <BookHeart className="w-4 h-4" />
            RSVP Now
          </button>
          <button
            onClick={() => document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-[11px] tracking-[0.2em] uppercase font-sans font-semibold
              bg-white/10 backdrop-blur-md text-white border border-white/30
              hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            Our Story
          </button>
          <button
            onClick={() => generateICS(config)}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-[11px] tracking-[0.2em] uppercase font-sans font-semibold
              bg-white/10 backdrop-blur-md text-white border border-white/30
              hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            <Calendar className="w-4 h-4" />
            Save Date
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        onClick={() => document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </div>
  )
}
