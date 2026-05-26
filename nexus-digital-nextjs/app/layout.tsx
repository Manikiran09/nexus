import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nexus Digital — Premium Digital Services',
  description: 'We craft exceptional digital experiences — strategy, design, development & growth for ambitious brands.',
  keywords: 'digital agency, web design, development, SEO, branding, digital marketing',
  openGraph: {
    title: 'Nexus Digital — Premium Digital Services',
    description: 'We craft exceptional digital experiences for ambitious brands.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="grain">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  )
}
