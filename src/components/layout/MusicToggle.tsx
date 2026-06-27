'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Music, VolumeX } from 'lucide-react'

interface Props {
  musicUrl: string
}

export default function MusicToggle({ musicUrl }: Props) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!musicUrl) return
    audioRef.current = new Audio(musicUrl)
    audioRef.current.loop = true
    audioRef.current.volume = 0.3
    return () => { audioRef.current?.pause() }
  }, [musicUrl])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setPlaying(!playing)
  }

  if (!musicUrl) return null

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      onClick={toggle}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full flex items-center justify-center
        glass-card border border-gold/30 text-gold shadow-luxury
        hover:shadow-luxury-hover hover:scale-110 transition-all duration-300"
      aria-label={playing ? 'Pause music' : 'Play music'}
    >
      {playing ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Music className="w-5 h-5" />
        </motion.div>
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
    </motion.button>
  )
}
