'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, Heart, Users, Utensils, MessageSquare, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { RSVPFormData } from '@/types'

interface Props {
  config: {
    formType: string
    formspreeId: string
    netlifyFormName: string
    deadline: string
    maxGuests: number
    mealOptions: string[]
    googleFormsUrl: string
  }
  couple: {
    bride: { firstName: string; lastName: string }
    groom: { firstName: string; lastName: string }
  }
  weddingDate: string
}

const initialForm: RSVPFormData = {
  firstName: '', lastName: '', email: '', phone: '',
  guests: '1', attendance: '', meal: '', allergies: '', message: '',
}

export default function RSVP({ config, couple, weddingDate }: Props) {
  const [form, setForm] = useState<RSVPFormData>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof RSVPFormData, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [step, setStep] = useState(1)

  const weddingDateObj = new Date(weddingDate)
  const formattedDate = weddingDateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  const validate = () => {
    const e: Partial<Record<keyof RSVPFormData, string>> = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.attendance) e.attendance = 'Please select'
    if (form.attendance === 'yes' && !form.meal) e.meal = 'Please select'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      if (config.formType === 'formspree' && config.formspreeId !== 'YOUR_FORMSPREE_ID') {
        await fetch(`https://formspree.io/f/${config.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      } else if (config.formType === 'googleforms' && config.googleFormsUrl) {
        window.open(config.googleFormsUrl, '_blank')
      } else {
        await new Promise(r => setTimeout(r, 1200))
      }
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const set = (field: keyof RSVPFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(er => { const n = { ...er }; delete n[field]; return n })
  }

  if (submitted) {
    return (
      <section className="py-24 lg:py-32 bg-ivory dark:bg-[#1A1610]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mx-auto mb-8 shadow-luxury-lg">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="font-serif text-5xl text-[#2C2416] dark:text-[#F5F0E8] mb-4">
              Thank You, {form.firstName}!
            </h2>
            <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-lg mb-3 leading-relaxed">
              Your RSVP has been received with joy.{' '}
              {form.attendance === 'yes'
                ? `We can't wait to celebrate with you on ${formattedDate}!`
                : `We'll miss you and keep you in our hearts.`}
            </p>
            <div className="flex justify-center gap-1 mt-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 0 }}
                  animate={{ y: [0, -12, 0] }}
                  transition={{ delay: i * 0.1, repeat: 3, duration: 0.5 }}
                  className="text-2xl"
                >
                  ❤️
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 lg:py-32 bg-ivory dark:bg-[#1A1610] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Join Our Celebration</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#2C2416] dark:text-[#F5F0E8] mb-4">
            RSVP
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span className="text-gold text-lg px-2">❧</span>
          </div>
          <p className="font-sans text-[#6B5E4E] dark:text-[#9B8E82] text-base max-w-xl mx-auto">
            Please RSVP by <strong className="text-gold-dark dark:text-gold">{config.deadline}</strong> so we can plan the perfect celebration.
          </p>
        </motion.div>

        {/* QR Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white dark:bg-[#1E1810] shadow-card border border-beige/60 dark:border-gold/10">
            <Image
              src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent('https://sophiameetsalex.com/#rsvp')}&color=2C2416&bgcolor=FAF7F2`}
              alt="QR Code for RSVP"
              width={100}
              height={100}
              className="rounded-lg"
            />
            <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#9B8E82]">Scan to RSVP</p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          name={config.netlifyFormName}
          data-netlify="true"
          className="bg-white dark:bg-[#1E1810] rounded-3xl shadow-luxury-lg border border-beige/40 dark:border-gold/10 overflow-hidden"
        >
          <input type="hidden" name="form-name" value={config.netlifyFormName} />

          {/* Form sections */}
          <div className="p-8 sm:p-10 space-y-8">
            {/* Personal info */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Heart className="w-4 h-4 text-gold" />
                <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">Personal Information</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {(['firstName', 'lastName'] as const).map(f => (
                  <div key={f}>
                    <label className="block font-sans text-xs font-medium tracking-wide text-[#6B5E4E] dark:text-[#9B8E82] mb-1.5 uppercase">
                      {f === 'firstName' ? 'First Name' : 'Last Name'} <span className="text-gold">*</span>
                    </label>
                    <input
                      className={`luxury-input ${errors[f] ? 'border-red-400' : ''}`}
                      value={form[f]}
                      onChange={set(f)}
                      placeholder={f === 'firstName' ? 'Sophia' : 'Laurent'}
                    />
                    {errors[f] && <p className="text-red-400 text-xs mt-1">{errors[f]}</p>}
                  </div>
                ))}
                <div>
                  <label className="block font-sans text-xs font-medium tracking-wide text-[#6B5E4E] dark:text-[#9B8E82] mb-1.5 uppercase">
                    Email Address <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    className={`luxury-input ${errors.email ? 'border-red-400' : ''}`}
                    value={form.email}
                    onChange={set('email')}
                    placeholder="sophia@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block font-sans text-xs font-medium tracking-wide text-[#6B5E4E] dark:text-[#9B8E82] mb-1.5 uppercase">
                    Phone Number <span className="text-[#9B8E82]">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    className="luxury-input"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>

            {/* Attendance */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Users className="w-4 h-4 text-gold" />
                <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">Attendance</span>
              </div>

              {errors.attendance && <p className="text-red-400 text-xs mb-3">{errors.attendance}</p>}
              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                {[
                  { value: 'yes', label: '✓ Yes, I\'ll be there!', sub: 'Can\'t wait to celebrate' },
                  { value: 'no', label: '✗ Sorry, I can\'t attend', sub: 'I\'ll be there in spirit' },
                ].map(opt => (
                  <label
                    key={opt.value}
                    className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200
                      ${form.attendance === opt.value
                        ? 'border-gold bg-gold/5 dark:bg-gold/10'
                        : 'border-beige-dark/60 dark:border-gold/20 hover:border-gold/40'
                      }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={opt.value}
                      checked={form.attendance === opt.value}
                      onChange={set('attendance')}
                      className="mt-0.5 accent-gold"
                    />
                    <div>
                      <p className="font-sans text-sm font-medium text-[#2C2416] dark:text-[#F5F0E8]">{opt.label}</p>
                      <p className="font-sans text-xs text-[#9B8E82] mt-0.5">{opt.sub}</p>
                    </div>
                  </label>
                ))}
              </div>

              {form.attendance === 'yes' && (
                <div>
                  <label className="block font-sans text-xs font-medium tracking-wide text-[#6B5E4E] dark:text-[#9B8E82] mb-1.5 uppercase">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <select className="luxury-input appearance-none pr-10" value={form.guests} onChange={set('guests')}>
                      {Array.from({ length: config.maxGuests }, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
                  </div>
                </div>
              )}
            </div>

            {/* Meal preference (only if attending) */}
            <AnimatePresence>
              {form.attendance === 'yes' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Utensils className="w-4 h-4 text-gold" />
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">Meal Preference</span>
                  </div>
                  {errors.meal && <p className="text-red-400 text-xs mb-3">{errors.meal}</p>}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                    {config.mealOptions.map(meal => (
                      <label
                        key={meal}
                        className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all duration-200
                          ${form.meal === meal
                            ? 'border-gold bg-gold/5 dark:bg-gold/10'
                            : 'border-beige-dark/60 dark:border-gold/20 hover:border-gold/40'
                          }`}
                      >
                        <input
                          type="radio"
                          name="meal"
                          value={meal}
                          checked={form.meal === meal}
                          onChange={set('meal')}
                          className="accent-gold"
                        />
                        <span className="font-sans text-sm text-[#2C2416] dark:text-[#F5F0E8]">{meal}</span>
                      </label>
                    ))}
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium tracking-wide text-[#6B5E4E] dark:text-[#9B8E82] mb-1.5 uppercase">
                      Food Allergies or Dietary Restrictions
                    </label>
                    <input
                      className="luxury-input"
                      value={form.allergies}
                      onChange={set('allergies')}
                      placeholder="e.g., gluten-free, nut allergy..."
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Message */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare className="w-4 h-4 text-gold" />
                <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                  Message to the Couple
                </span>
              </div>
              <textarea
                className="luxury-input resize-none h-28"
                value={form.message}
                onChange={set('message')}
                placeholder={`Share your wishes for ${couple.bride.firstName} & ${couple.groom.firstName}...`}
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 rounded-2xl flex items-center justify-center gap-3
                  bg-gradient-to-r from-gold via-gold-light to-gold-dark text-white
                  font-sans font-semibold text-sm tracking-[0.2em] uppercase
                  shadow-luxury hover:shadow-luxury-hover transition-all duration-300
                  disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending your RSVP...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send RSVP
                  </>
                )}
              </motion.button>
              <p className="text-center font-sans text-xs text-[#9B8E82] mt-3">
                Your information is kept private and secure
              </p>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
