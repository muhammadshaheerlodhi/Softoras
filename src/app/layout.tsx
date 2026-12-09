import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

const themeScript = `(function(){try{var d=localStorage.getItem('softoras-theme')==='dark';var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';r.style.backgroundColor=d?'#000000':'#ffffff';}catch(e){}})();`

export const metadata: Metadata = {
  title: {
    default: 'Softoras | Think SaaS. Think Softoras.',
    template: '%s | Softoras',
  },
  description:
    'Softoras builds SaaS products, AI automation, CRM systems, websites, and cloud infrastructure. Think SaaS. Think Softoras.',
  icons: {
    icon: [
      { url: '/assets/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/assets/favicon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/assets/favicon.png', type: 'image/png', sizes: 'any' },
      { url: '/assets/favicon.ico', sizes: 'any' },
      { url: '/assets/icon-192.svg', type: 'image/svg+xml', sizes: '192x192' },
      { url: '/assets/icon-512.svg', type: 'image/svg+xml', sizes: '512x512' },
    ],
    apple: [{ url: '/assets/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
    shortcut: '/assets/favicon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="shortcut icon" href="/assets/favicon.png" />
        <link rel="icon" href="/assets/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/assets/favicon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/assets/favicon.png" type="image/png" sizes="any" />
        <link rel="icon" href="/assets/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={jakarta.className}>{children}</body>
    </html>
  )
}
