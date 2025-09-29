import ContactPage from './ContactPage'
import restaurantData from '../../data/restaurant.json'
import '../../components/Contact.css'

// Generate structured data for contact page
function generateContactStructuredData() {
  const { restaurant } = restaurantData
  
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Restaurant",
      "name": restaurant.name,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": restaurant.address.street,
        "addressLocality": restaurant.address.city,
        "addressCountry": restaurant.address.country
      },
      "telephone": restaurant.contact.phone,
      "email": restaurant.contact.email,
      "openingHours": [
        "Mo-Th 09:00-21:00",
        "Fr-Sa 09:00-22:00", 
        "Su 10:00-20:00"
      ],
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "51.5074",
        "longitude": "-0.1278"
      }
    }
  }
}

export const metadata = {
  title: 'Contact Us - Table Reservations & Information',
  description: 'Contact Thanda Gorom UK for table reservations, inquiries, or special requests. Find our address, phone number, email, and opening hours in London.',
  keywords: ['contact Thanda Gorom UK', 'table reservation London', 'Bengali restaurant contact', 'restaurant booking', 'London restaurant address', 'opening hours'],
  openGraph: {
    title: 'Contact Us | Thanda Gorom UK - Table Reservations',
    description: 'Get in touch with Thanda Gorom UK for reservations and inquiries. Find our contact details and opening hours.',
    images: [
      {
        url: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png',
        width: 1200,
        height: 630,
        alt: 'Contact Thanda Gorom UK',
      }
    ],
  },
}

export default function Contact() {
  const structuredData = generateContactStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ContactPage />
    </>
  )
}
