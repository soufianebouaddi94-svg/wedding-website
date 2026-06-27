'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Navigation, Car, Hotel, Star } from 'lucide-react'

interface HotelInfo {
  name: string
  distance: string
  stars: number
  url: string
  priceRange: string
}

interface Props {
  venue: {
    name: string
    address: string
    description: string
    image: string
    googleMapsUrl: string
    parking: string
    nearbyHotels: HotelInfo[]
  }
}

export default function Venue({ venue }: Props) {
  return (
    <section className="py-24 lg:py-32 bg-white dark:bg-[#1E1810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Where We Say I Do</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-6">
            The Venue
          </h2>
          <div className="ornament-divider max-w-xs mx-auto">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1 }}
          className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] rounded-3xl overflow-hidden shadow-luxury-lg mb-16 group"
        >
          <Image
            src={venue.image}
            alt={venue.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {/* Venue name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-3xl">
              <h3 className="font-serif text-4xl sm:text-5xl text-white font-light mb-2">{venue.name}</h3>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin className="w-4 h-4 text-gold flex-none" />
                <span className="font-sans text-sm">{venue.address}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <h3 className="font-serif text-3xl text-[#2C2416] dark:text-[#F5F0E8] font-light mb-5">
              About The Venue
            </h3>
            <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed text-base mb-8">
              {venue.description}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-sans font-semibold tracking-widest uppercase
                  bg-gradient-to-r from-gold to-gold-dark text-white shadow-luxury hover:shadow-luxury-hover hover:scale-105 transition-all duration-300"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Directions
              </a>
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-sans font-semibold tracking-widest uppercase
                  border border-gold text-gold-dark dark:text-gold hover:bg-gold/10 transition-all duration-300"
              >
                <MapPin className="w-3.5 h-3.5" />
                View on Map
              </a>
            </div>

            {/* Parking */}
            <div className="p-5 rounded-2xl bg-beige/40 dark:bg-gold/5 border border-beige-dark/50 dark:border-gold/10">
              <div className="flex items-center gap-2 mb-2">
                <Car className="w-4 h-4 text-gold flex-none" />
                <span className="font-sans text-xs font-semibold tracking-widest uppercase text-gold">Parking</span>
              </div>
              <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82] leading-relaxed">
                {venue.parking}
              </p>
            </div>
          </motion.div>

          {/* Map + Hotels */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Google Maps placeholder (embed requires real key) */}
            <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-card bg-gradient-to-br from-beige to-beige-dark dark:from-[#2A2010] dark:to-[#1A1410] border border-beige-dark/50 dark:border-gold/10 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gold mx-auto mb-3" />
                <p className="font-serif text-2xl text-[#2C2416] dark:text-[#F5F0E8] mb-2">{venue.name}</p>
                <p className="font-sans text-sm text-[#6B5E4E] dark:text-[#9B8E82] mb-4">{venue.address}</p>
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-sans font-semibold tracking-widest uppercase
                    bg-gold text-white hover:bg-gold-dark transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Nearby hotels */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Hotel className="w-4 h-4 text-gold" />
                <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                  Nearby Hotels
                </h4>
              </div>
              <div className="space-y-3">
                {venue.nearbyHotels.map((hotel, i) => (
                  <motion.a
                    key={i}
                    href={hotel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-[#1A1610]
                      border border-beige/60 dark:border-gold/10 hover:border-gold/40 hover:shadow-card
                      transition-all duration-300 group"
                  >
                    <div>
                      <p className="font-serif text-base text-[#2C2416] dark:text-[#F5F0E8] group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                        {hotel.name}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="font-sans text-xs text-[#9B8E82]">{hotel.distance}</span>
                        <div className="flex gap-0.5">
                          {Array.from({ length: hotel.stars }).map((_, si) => (
                            <Star key={si} className="w-2.5 h-2.5 text-gold fill-gold" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="font-sans text-xs font-medium text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                      {hotel.priceRange}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
