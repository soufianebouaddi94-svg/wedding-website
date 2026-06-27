# 💍 Luxury Wedding Website

A premium, fully customizable wedding website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- Luxury minimalist design (ivory, champagne gold, warm beige)
- Cormorant Garamond + Inter typography
- Live countdown timer
- Animated Our Story timeline
- Wedding day schedule cards
- Venue section with Google Maps link
- **RSVP form** (Formspree / Netlify / Google Forms)
- Masonry gallery with lightbox
- Gift registry cards
- Guestbook with likes
- FAQ accordion
- Contact section (Email, Phone, WhatsApp, Instagram)
- Dark / Light mode toggle
- Floating rose petals animation
- Scroll progress bar
- Back to top button
- Calendar download (.ics)
- QR code for RSVP
- Fully responsive (mobile / tablet / desktop)

---

## 🚀 Quick Start

### Step 1 — Install Node.js

Download and install Node.js (v18 or newer) from:
**https://nodejs.org/en/download**

Choose the **LTS** version for Windows.

### Step 2 — Install dependencies

Open a terminal (Command Prompt or PowerShell) in the `wedding-website` folder:

```bash
cd "path\to\wedding-website"
npm install
```

### Step 3 — Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## ⚙️ Configuration

**Everything is controlled from a single file:**

```
src/config/wedding.json
```

Edit this file to update:

| Field | Description |
|-------|-------------|
| `couple.bride` | Bride's name and photo URL |
| `couple.groom` | Groom's name and photo URL |
| `wedding.date` | Wedding date/time (ISO format: `"2026-09-20T16:00:00"`) |
| `wedding.hashtag` | Your wedding hashtag |
| `wedding.heroImage` | Hero section background image URL |
| `venue` | Venue name, address, description, hotels |
| `story` | Timeline events (title, date, description, image) |
| `schedule` | Day-of schedule (time, title, location, dress code) |
| `gallery` | Gallery photos (src URL, alt, category) |
| `registry` | Gift registry links |
| `faq` | FAQ questions and answers |
| `contact` | Email, phone, WhatsApp, Instagram |
| `rsvp.deadline` | RSVP deadline shown to guests |
| `rsvp.formType` | Choose: `"formspree"`, `"netlify"`, or `"googleforms"` |

---

## 📩 RSVP Form Setup

Choose **one** of three backends:

### Option A — Formspree (Easiest)

1. Go to **https://formspree.io** → Create free account
2. Create a new form → copy your form ID (e.g., `xaabbcc`)
3. In `wedding.json`, set:
   ```json
   "rsvp": {
     "formType": "formspree",
     "formspreeId": "xaabbcc"
   }
   ```

### Option B — Netlify Forms (Free with Netlify hosting)

1. Deploy to Netlify (see Deploy section below)
2. In `wedding.json`, set:
   ```json
   "rsvp": {
     "formType": "netlify",
     "netlifyFormName": "rsvp"
   }
   ```
3. Netlify auto-detects the `data-netlify="true"` attribute on the form
4. View responses in the Netlify dashboard under **Forms**

### Option C — Google Forms

1. Create a Google Form with matching fields
2. Publish it and copy the form URL
3. In `wedding.json`, set:
   ```json
   "rsvp": {
     "formType": "googleforms",
     "googleFormsUrl": "https://forms.google.com/your-form-url"
   }
   ```

---

## 🖼 Adding Images

### Using Unsplash (default)

Images in `wedding.json` use Unsplash CDN URLs — these work out of the box.

### Using your own photos

1. Place photos in the `public/images/` folder
2. Reference them as `/images/photo.jpg` in `wedding.json`

Example:
```json
"heroImage": "/images/my-hero.jpg",
"gallery": [
  { "id": 1, "src": "/images/ceremony.jpg", "alt": "Wedding ceremony", "category": "ceremony" }
]
```

---

## 🌐 Deployment

### Vercel (Recommended — Free)

1. Push the project to a GitHub repository
2. Go to **https://vercel.com** → Import your repository
3. Click **Deploy** — Vercel auto-detects Next.js
4. Your site will be live at `your-project.vercel.app`

**Custom domain:** Add your domain in Vercel's project settings.

### Netlify

1. Build the project:
   ```bash
   npm run build
   npm run export  # if using static export
   ```
2. Go to **https://netlify.com** → Drag & drop the `out/` folder
   
   **OR** connect your GitHub repo for automatic deployments.

3. If using Netlify Forms, make sure to deploy via Netlify (not drag & drop)

---

## 🎵 Background Music

To add wedding background music:

1. Host your audio file (MP3) — e.g., on Dropbox or your own server
2. In `wedding.json`, set:
   ```json
   "wedding": {
     "musicUrl": "https://your-domain.com/wedding-song.mp3"
   }
   ```

The music toggle button (bottom-left) will appear automatically.

---

## 🌙 Dark Mode

Guests can toggle dark mode via the moon/sun icon in the navbar. Their preference is saved in localStorage.

---

## 📅 Calendar Download

The "Save Date" button on the hero section downloads a `.ics` file compatible with:
- Google Calendar
- Apple Calendar
- Outlook

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Google Fonts | Cormorant Garamond + Inter |

---

## 📁 Project Structure

```
wedding-website/
├── public/
│   └── images/          ← Add your photos here
├── src/
│   ├── app/
│   │   ├── layout.tsx   ← SEO metadata, fonts
│   │   ├── page.tsx     ← Main page (assembles all sections)
│   │   └── globals.css  ← Global styles, CSS variables
│   ├── components/
│   │   ├── layout/      ← Navigation, ScrollProgress, BackToTop, etc.
│   │   └── sections/    ← Hero, OurStory, Schedule, Venue, RSVP, etc.
│   ├── config/
│   │   └── wedding.json ← ⭐ All editable wedding data lives here
│   ├── hooks/
│   │   └── useCountdown.ts
│   └── types/
│       └── index.ts
```

---

## 🎨 Customizing Colors

Colors are defined in `tailwind.config.ts`:

```ts
colors: {
  ivory:  '#FAF7F2',   // Main background
  gold:   '#C9A66B',   // Primary accent
  beige:  '#EADDCB',   // Secondary accent
}
```

Change these values to match your wedding palette.

---

## 📞 Support

If you have questions, reach out to the couple at the contact details in `wedding.json`.

---

*Template designed with ❤️ for Sophia & Alexander*
