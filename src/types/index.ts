export interface Bride {
  firstName: string
  lastName: string
  photo: string
}

export interface Groom {
  firstName: string
  lastName: string
  photo: string
}

export interface StoryEvent {
  id: number
  emoji: string
  title: string
  date: string
  description: string
  image: string
}

export interface ScheduleEvent {
  id: number
  time: string
  title: string
  subtitle: string
  location: string
  icon: string
  dressCode: string
  description: string
  googleMapsUrl: string
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
  category: string
}

export interface RegistryItem {
  id: number
  name: string
  description: string
  icon: string
  color: string
  url: string
  buttonText: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface HotelInfo {
  name: string
  distance: string
  stars: number
  url: string
  priceRange: string
}

export interface WeddingConfig {
  couple: {
    bride: Bride
    groom: Groom
  }
  wedding: {
    date: string
    hashtag: string
    musicUrl: string
    heroImage: string
    colors: { primary: string; secondary: string; accent: string }
  }
  venue: {
    name: string
    address: string
    description: string
    image: string
    googleMapsUrl: string
    googleMapsEmbed: string
    parking: string
    coordinates: { lat: number; lng: number }
    nearbyHotels: HotelInfo[]
  }
  story: StoryEvent[]
  schedule: ScheduleEvent[]
  gallery: GalleryImage[]
  registry: RegistryItem[]
  faq: FAQItem[]
  contact: {
    email: string
    phone: string
    whatsapp: string
    instagram: string
    facebook: string
    weddingWebsite: string
  }
  rsvp: {
    formType: 'formspree' | 'netlify' | 'googleforms'
    formspreeId: string
    netlifyFormName: string
    deadline: string
    maxGuests: number
    mealOptions: string[]
    googleFormsUrl: string
  }
  social: {
    instagram: string
    facebook: string
    pinterest: string
  }
  seo: {
    title: string
    description: string
    keywords: string
  }
}

export interface GuestbookEntry {
  id: string
  name: string
  message: string
  date: string
  likes: number
}

export interface RSVPFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  guests: string
  attendance: 'yes' | 'no' | ''
  meal: string
  allergies: string
  message: string
}
