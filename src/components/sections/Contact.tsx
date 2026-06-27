'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Instagram, Facebook } from 'lucide-react'

interface ContactInfo {
  email: string
  phone: string
  whatsapp: string
  instagram: string
  facebook: string
  weddingWebsite: string
}

interface VenueInfo {
  name: string
  address: string
  googleMapsUrl: string
}

interface SocialInfo {
  instagram: string
  facebook: string
  pinterest: string
}

interface Props {
  contact: ContactInfo
  social: SocialInfo
  venue: VenueInfo
  hashtag?: string
}

export default function Contact({ contact, social, venue, hashtag = '#SophiaMeetsAlex' }: Props) {
  const contactCards = [
    {
      icon: Mail,
      label: 'Email Us',
      value: contact.email,
      href: `mailto:${contact.email}`,
      color: '#C9A66B',
    },
    {
      icon: Phone,
      label: 'Call Us',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      color: '#4A90E2',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: `https://wa.me/${contact.whatsapp}`,
      color: '#25D366',
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: venue.name,
      href: venue.googleMapsUrl,
      color: '#E74C3C',
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-white dark:bg-[#1E1810]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">We&apos;d Love to Hear from You</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            Contact Us
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-base max-w-xl mx-auto">
            Have questions? We&apos;re here to help make your experience as smooth as possible. Reach out anytime.
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-12">
          {contactCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') || card.href.startsWith('https') ? '_blank' : undefined}
                rel={card.href.startsWith('http') || card.href.startsWith('https') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col items-center text-center p-7 rounded-3xl bg-ivory dark:bg-[#1A1610]
                  border border-beige-dark/50 dark:border-gold/10 shadow-card
                  hover:shadow-luxury transition-all duration-300"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-luxury group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <p className="font-sans text-[9px] font-semibold tracking-[0.2em] uppercase text-[#9B8E82] mb-1">
                  {card.label}
                </p>
                <p className="font-serif text-base text-[#2C2416] dark:text-[#F5F0E8] group-hover:text-gold-dark dark:group-hover:text-gold transition-colors leading-tight">
                  {card.value}
                </p>
              </motion.a>
            )
          })}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#9B8E82] mb-5">Follow Our Journey</p>
          <div className="flex items-center justify-center gap-4 mb-8">
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-ivory dark:bg-[#1A1610] border border-beige-dark/50 dark:border-gold/10
                  text-[#6B5E4E] dark:text-[#9B8E82] hover:text-gold-dark dark:hover:text-gold hover:border-gold/40
                  font-sans text-xs font-medium tracking-wide transition-all duration-300 hover:shadow-card"
              >
                <Instagram className="w-4 h-4" />
                {contact.instagram}
              </a>
            )}
            {social.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-ivory dark:bg-[#1A1610] border border-beige-dark/50 dark:border-gold/10
                  text-[#6B5E4E] dark:text-[#9B8E82] hover:text-gold-dark dark:hover:text-gold hover:border-gold/40
                  font-sans text-xs font-medium tracking-wide transition-all duration-300 hover:shadow-card"
              >
                <Facebook className="w-4 h-4" />
                {contact.facebook}
              </a>
            )}
          </div>

          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold/10 dark:bg-gold/10 border border-gold/20">
            <span className="text-gold text-sm">📸</span>
            <p className="font-sans text-sm font-medium text-gold-dark dark:text-gold">
              Share your photos with <strong>{hashtag}</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
