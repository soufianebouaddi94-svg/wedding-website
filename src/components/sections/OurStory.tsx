'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { StoryEvent } from '@/types'

interface Props {
  story: StoryEvent[]
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
}

const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
}

const slideRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
}

export default function OurStory({ story }: Props) {
  return (
    <section className="py-24 lg:py-32 bg-white dark:bg-[#1E1810] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-ivory dark:from-[#1A1610] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory dark:from-[#1A1610] to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">Our Journey Together</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            Our Story
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="mt-6 text-[#6B5E4E] dark:text-[#9B8E82] font-sans text-base max-w-2xl mx-auto leading-relaxed">
            Every love story is beautiful, but ours is our favorite. From a chance encounter to forever — here are the moments that brought us to this day.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block
            bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

          <div className="flex flex-col gap-16 lg:gap-24">
            {story.map((event, index) => {
              const isLeft = index % 2 === 0
              return (
                <div key={event.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:flex
                    w-4 h-4 rounded-full bg-gold shadow-luxury border-2 border-white dark:border-[#1E1810] z-10" />

                  <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${isLeft ? '' : 'lg:flex-row-reverse'}`}>
                    {/* Image */}
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-80px' }}
                      variants={isLeft ? slideLeft : slideRight}
                      className={`${isLeft ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden shadow-luxury-lg group">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Golden overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        {/* Emoji badge */}
                        <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-2xl shadow-luxury">
                          {event.emoji}
                        </div>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-80px' }}
                      variants={isLeft ? slideRight : slideLeft}
                      className={`${isLeft ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8 lg:text-right'}`}
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? '' : 'lg:flex-row-reverse'}`}>
                        <div className="h-px flex-none w-8 bg-gold/60" />
                        <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-medium text-gold">
                          {event.date}
                        </span>
                      </div>
                      <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-4">
                        {event.title}
                      </h3>
                      <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed text-base">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer ornament */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mt-24"
        >
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-2xl px-2">♾</span>
          </div>
          <p className="font-serif italic text-2xl text-[#2C2416] dark:text-[#F5F0E8] font-light">
            &ldquo;And so the adventure begins&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  )
}
