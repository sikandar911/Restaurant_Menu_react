import restaurantData from '../../data/restaurant.json'
import '../../components/Map.css'

// Generate structured data for location page
function generateLocationStructuredData() {
  const { restaurant } = restaurantData
  
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://thandagoromuk.com/#restaurant",
    "name": restaurant.name,
    "description": restaurant.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": restaurant.address.street,
      "addressLocality": restaurant.address.city,
      "addressCountry": restaurant.address.country,
      "postalCode": "E6 1DD"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "51.5369",
      "longitude": "0.0347"
    },
    "telephone": restaurant.contact.phone,
    "email": restaurant.contact.email,
    "url": "https://thandagoromuk.com",
    "openingHours": [
      "Mo-Th 09:00-21:00",
      "Fr-Sa 09:00-22:00", 
      "Su 10:00-20:00"
    ],
    "servesCuisine": "Bengali",
    "priceRange": "£",
    "hasMap": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1240.8543477250062!2d0.034744039672851564!3d51.5369026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a76d0a570e59%3A0xfc419fe143aea21a!2sThanda%20Gorom%20UK!5e0!3m2!1sen!2sbd!4v1757244291994!5m2!1sen!2sbd"
  }
}

const MapPage = () => {
  return (
    <div className="map-page">
      <div className="map-header">
        <h1>Our Location</h1>
        <p>Find Thanda Gorom UK on the map</p>
      </div>

      <div className="map-container">
        <div className="map-embed">
          <iframe
            title="Thanda Gorom UK Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1240.8543477250062!2d0.034744039672851564!3d51.5369026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a76d0a570e59%3A0xfc419fe143aea21a!2sThanda%20Gorom%20UK!5e0!3m2!1sen!2sbd!4v1757244291994!5m2!1sen!2sbd"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export const metadata = {
  title: 'Our Location - Find Us on the Map',
  description: 'Find Thanda Gorom UK location in London. View our exact address on Plashet Grove and get directions to our authentic Bengali restaurant.',
  keywords: ['Thanda Gorom UK location', 'Bengali restaurant London address', 'Plashet Grove restaurant', 'restaurant directions London', 'find Bengali restaurant'],
  openGraph: {
    title: 'Our Location | Thanda Gorom UK - Find Us in London',
    description: 'Visit Thanda Gorom UK in London. Get directions and find our authentic Bengali restaurant on Plashet Grove.',
    images: [
      {
        url: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png',
        width: 1200,
        height: 630,
        alt: 'Thanda Gorom UK Location',
      }
    ],
  },
}

export default function Map() {
  const structuredData = generateLocationStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MapPage />
    </>
  )
}
