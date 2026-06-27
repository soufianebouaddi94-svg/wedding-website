'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQItem } from '@/types'

interface Props {
  items: FAQItem[]
}

export default function FAQ({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 lg:py-32 bg-ivory dark:bg-[#1A1610]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Everything You Need to Know</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            FAQs
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-base max-w-xl mx-auto">
            We&apos;ve answered the most common questions below. If you need anything else, don&apos;t hesitate to reach out.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden
                ${openIndex === index
                  ? 'bg-white dark:bg-[#1E1810] border-gold/30 dark:border-gold/20 shadow-luxury'
                  : 'bg-white dark:bg-[#1E1810] border-beige-dark/50 dark:border-gold/10 hover:border-gold/30 shadow-card'
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <h3 className={`font-serif text-xl transition-colors duration-200
                  ${openIndex === index
                    ? 'text-gold-dark dark:text-gold'
                    : 'text-[#2C2416] dark:text-[#F5F0E8] group-hover:text-gold-dark dark:group-hover:text-gold'
                  }`}>
                  {item.question}
                </h3>
                <div className={`flex-none ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                  ${openIndex === index ? 'bg-gold text-white' : 'bg-beige dark:bg-gold/10 text-[#9B8E82]'}`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="px-6 pb-6">
                      <div className="h-px bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mb-4" />
                      <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed text-sm">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="font-sans text-[#9B8E82] text-sm">
            Still have questions?{' '}
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-gold-dark dark:text-gold hover:underline font-medium transition-colors"
            >
              Get in touch with us
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
