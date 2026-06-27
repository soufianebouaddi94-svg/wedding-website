import type { Metadata } from 'next'
import './globals.css'
import weddingConfig from '@/config/wedding.json'

export const metadata: Metadata = {
  title: weddingConfig.seo.title,
  description: weddingConfig.seo.description,
  keywords: weddingConfig.seo.keywords,
  openGraph: {
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    images: [weddingConfig.wedding.heroImage],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    images: [weddingConfig.wedding.heroImage],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💍</text></svg>",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
