'use client'

import Navigation from '@/components/layout/Navigation'
import ScrollProgress from '@/components/layout/ScrollProgress'
import BackToTop from '@/components/layout/BackToTop'
import MusicToggle from '@/components/layout/MusicToggle'
import FloatingFlowers from '@/components/layout/FloatingFlowers'
import Hero from '@/components/sections/Hero'
import OurStory from '@/components/sections/OurStory'
import Schedule from '@/components/sections/Schedule'
import Venue from '@/components/sections/Venue'
import RSVP from '@/components/sections/RSVP'
import Gallery from '@/components/sections/Gallery'
import Registry from '@/components/sections/Registry'
import Guestbook from '@/components/sections/Guestbook'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import weddingConfig from '@/config/wedding.json'

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory dark:bg-[#1A1610] transition-colors duration-500">
      <ScrollProgress />
      <FloatingFlowers />
      <Navigation config={weddingConfig} />

      <section id="home">
        <Hero config={weddingConfig} />
      </section>

      <section id="story">
        <OurStory story={weddingConfig.story} />
      </section>

      <section id="events">
        <Schedule schedule={weddingConfig.schedule} />
      </section>

      <section id="venue">
        <Venue venue={weddingConfig.venue} />
      </section>

      <section id="gallery">
        <Gallery images={weddingConfig.gallery} />
      </section>

      <section id="registry">
        <Registry items={weddingConfig.registry} />
      </section>

      <section id="guestbook">
        <Guestbook couple={weddingConfig.couple} />
      </section>

      <section id="rsvp">
        <RSVP config={weddingConfig.rsvp} couple={weddingConfig.couple} weddingDate={weddingConfig.wedding.date} />
      </section>

      <section id="faq">
        <FAQ items={weddingConfig.faq} />
      </section>

      <section id="contact">
        <Contact contact={weddingConfig.contact} social={weddingConfig.social} venue={weddingConfig.venue} hashtag={weddingConfig.wedding.hashtag} />
      </section>

      <Footer config={weddingConfig} />

      <MusicToggle musicUrl={weddingConfig.wedding.musicUrl} />
      <BackToTop />
    </main>
  )
}
