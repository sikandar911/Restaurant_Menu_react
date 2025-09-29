import Hero from '../components/Hero'
import Features from '../components/Features'
import PopularItems from '../components/PopularItems'
import About from '../components/About'
import restaurantData from '../data/restaurant.json'
import Reviews from '../components/Reviews'


// Generate structured data for home page
function generateStructuredData() {
  const { restaurant } = restaurantData
  
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": restaurant.name,
    "description": restaurant.description,
    "image": "https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": restaurant.address.street,
      "addressLocality": restaurant.address.city,
      "addressCountry": restaurant.address.country
    },
    "telephone": restaurant.contact.phone,
    "email": restaurant.contact.email,
    "url": "https://thandagoromuk.com",
    "servesCuisine": "Bengali",
    "priceRange": "£",
    "openingHours": [
      "Mo-Th 09:00-21:00",
      "Fr-Sa 09:00-22:00", 
      "Su 10:00-20:00"
    ],
    "hasMenu": "https://thandagoromuk.com/menu",
    "speciality": restaurant.specialties,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127"
    }
  }
}

export const metadata = {
  title: 'Home - Authentic Bengali Tea & Snacks in London',
  description: 'Welcome to Thanda Gorom UK - Experience authentic Bengali flavors with traditional teas, fresh fruit juices, and Bengali snacks in London. Open daily with authentic taste.',
  keywords: ['Bengali restaurant London', 'authentic Bengali tea', 'Bengali snacks', 'traditional Bengali food', 'London restaurant', 'Plashet Grove restaurant'],
  openGraph: {
    title: 'Thanda Gorom UK - Authentic Bengali Restaurant in London',
    description: 'Experience authentic Bengali flavors with traditional teas, fresh fruit juices, and Bengali snacks. Located in Plashet Grove, London.',
    images: [
      {
        url: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png',
        width: 1200,
        height: 630,
        alt: 'Thanda Gorom UK - Bengali Restaurant',
      }
    ],
  },
}

export default function Home() {
  const structuredData = generateStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="home">
        <Hero />
        <Features />
        <PopularItems />
        <Reviews />
        <About />
      </div>
    </>
  )
}
