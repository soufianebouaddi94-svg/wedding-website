'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Shirt } from 'lucide-react'
import { ScheduleEvent } from '@/types'

interface Props {
  schedule: ScheduleEvent[]
}

export default function Schedule({ schedule }: Props) {
  return (
    <section className="py-24 lg:py-32 bg-ivory dark:bg-[#1A1610]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">The Big Day</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            Wedding Day Schedule
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="mt-6 text-[#6B5E4E] dark:text-[#9B8E82] font-sans text-base max-w-xl mx-auto leading-relaxed">
            An evening of love, laughter, and celebration — a timeline of our perfect day.
          </p>
        </motion.div>

        {/* Events grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {schedule.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(201, 166, 107, 0.2)' }}
              className="bg-white dark:bg-[#1E1810] rounded-3xl p-7 shadow-card border border-beige/50 dark:border-gold/10 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Gold accent top border */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

              {/* Time badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-gold">
                  <Clock className="w-4 h-4 flex-none" />
                  <span className="font-sans text-sm font-semibold tracking-wide text-gold-dark dark:text-gold">
                    {event.time}
                  </span>
                </div>
                <span className="text-2xl">{event.icon}</span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-semibold text-[#2C2416] dark:text-[#F5F0E8] mb-1">
                {event.title}
              </h3>
              <p className="font-sans text-xs font-medium tracking-[0.12em] uppercase text-gold mb-4">
                {event.subtitle}
              </p>

              {/* Description */}
              <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed mb-5">
                {event.description}
              </p>

              {/* Details */}
              <div className="space-y-2.5 pt-4 border-t border-beige/50 dark:border-gold/10">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold mt-0.5 flex-none" />
                  <div>
                    <a
                      href={event.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-xs text-[#2C2416] dark:text-[#F5F0E8] hover:text-gold transition-colors"
                    >
                      {event.location}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Shirt className="w-3.5 h-3.5 text-gold flex-none" />
                  <span className="font-sans text-xs text-[#6B5E4E] dark:text-[#9B8E82]">
                    {event.dressCode}
                  </span>
                </div>
              </div>

              {/* Hover shine */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/0 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-beige/60 dark:bg-gold/10 border border-beige-dark/50 dark:border-gold/20">
            <span className="text-gold text-sm">✦</span>
            <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82]">
              All events take place at <span className="font-semibold text-gold-dark dark:text-gold">Villa Cipressi, Lake Como, Italy</span>
            </p>
            <span className="text-gold text-sm">✦</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
