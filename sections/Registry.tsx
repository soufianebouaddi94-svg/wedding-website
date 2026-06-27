'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Gift } from 'lucide-react'
import { RegistryItem } from '@/types'

interface Props {
  items: RegistryItem[]
}

export default function Registry({ items }: Props) {
  return (
    <section className="py-24 lg:py-32 bg-ivory dark:bg-[#1A1610]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">With Gratitude</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            Gift Registry
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-base max-w-2xl mx-auto leading-relaxed">
            Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, we have thoughtfully curated these options with gratitude.
          </p>
        </motion.div>

        {/* Registry cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group bg-white dark:bg-[#1E1810] rounded-3xl p-8 shadow-card border border-beige/50 dark:border-gold/10
                hover:shadow-luxury-hover transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Gradient glow background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 shadow-luxury"
                style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
              >
                {item.icon}
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#2C2416] dark:text-[#F5F0E8] mb-3">
                {item.name}
              </h3>
              <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed mb-6 flex-1">
                {item.description}
              </p>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-full justify-center py-3 px-5 rounded-xl font-sans text-xs font-semibold tracking-widest uppercase
                  border-2 transition-all duration-300 hover:scale-105"
                style={{
                  borderColor: item.color,
                  color: item.color,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.background = item.color
                  el.style.color = 'white'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.background = 'transparent'
                  el.style.color = item.color
                }}
              >
                <Gift className="w-3.5 h-3.5" />
                {item.buttonText}
                <ExternalLink className="w-3 h-3" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Gratitude note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <div className="inline-block px-8 py-4 rounded-2xl bg-beige/50 dark:bg-gold/5 border border-beige-dark/50 dark:border-gold/10">
            <p className="font-serif italic text-lg text-[#2C2416] dark:text-[#F5F0E8] mb-1">
              &ldquo;Thank you from the bottom of our hearts&rdquo;
            </p>
            <p className="font-sans text-xs text-[#9B8E82] tracking-wide">— Sophia & Alexander</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
