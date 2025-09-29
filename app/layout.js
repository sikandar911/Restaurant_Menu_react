import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import restaurantData from '../data/restaurant.json'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: {
    default: 'Thanda Gorom UK - Authentic Bengali Tea & Snacks in London',
    template: '%s | Thanda Gorom UK'
  },
  description: 'Experience authentic Bengali flavors at Thanda Gorom UK. Specializing in traditional Bengali teas, fresh fruit juices, and authentic snacks in the heart of London.',
  keywords: ['Bengali restaurant', 'Bengali tea', 'London restaurant', 'authentic Bengali food', 'fruit juices', 'Bengali snacks', 'traditional tea'],
  authors: [{ name: 'Thanda Gorom UK' }],
  creator: 'Thanda Gorom UK',
  publisher: 'Thanda Gorom UK',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Thanda Gorom UK - Authentic Bengali Tea & Snacks',
    description: 'Experience authentic Bengali flavors in London. Traditional teas, fresh juices, and authentic Bengali snacks.',
    url: 'https://thandagoromuk.com',
    siteName: 'Thanda Gorom UK',
    images: [
      {
        url: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png',
        width: 800,
        height: 600,
        alt: 'Thanda Gorom UK Logo',
      }
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thanda Gorom UK - Authentic Bengali Tea & Snacks',
    description: 'Experience authentic Bengali flavors in London. Traditional teas, fresh juices, and authentic Bengali snacks.',
    images: ['https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="theme-color" content="#3c9a42" />
      </head>
      <body className={inter.className}>
        <Navbar />
  <main>{children}</main>
  <Footer />
      </body>
    </html>
  )
}
