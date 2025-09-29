import MenuPage from './MenuPage'
import menuData from '../../data/menu.json'
import restaurantData from '../../data/restaurant.json'
import '../../components/Menu.css'

// Generate structured data for menu page
function generateMenuStructuredData(menu) {
  const { restaurant } = restaurantData
  
  const hasMenuSection = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": restaurant.name,
    "hasMenu": {
      "@type": "Menu",
      "name": `${restaurant.name} Menu`,
      "description": "Authentic Bengali menu featuring traditional teas, fresh juices, and Bengali snacks",
      "hasMenuSection": menu.categories.map(category => ({
        "@type": "MenuSection",
        "name": category.name,
        "description": `Our ${category.name.toLowerCase()} selection`,
        "hasMenuItem": category.items.map(item => ({
          "@type": "MenuItem",
          "name": item.name,
          "description": item.description,
          "offers": {
            "@type": "Offer",
            "price": item.price.toString(),
            "priceCurrency": "GBP"
          }
        }))
      }))
    }
  }

  return hasMenuSection
}

export const metadata = {
  title: 'Menu - Authentic Bengali Food & Beverages',
  description: 'Explore our authentic Bengali menu featuring traditional teas, fresh fruit juices, Bengali snacks, and seasonal specialties. View prices and descriptions for all items.',
  keywords: ['Bengali menu', 'Bengali tea menu', 'authentic Bengali food', 'London Bengali restaurant menu', 'traditional tea', 'Bengali snacks prices'],
  openGraph: {
    title: 'Menu | Thanda Gorom UK - Authentic Bengali Food',
    description: 'Browse our authentic Bengali menu with traditional teas, fresh juices, and Bengali snacks. See all prices and descriptions.',
    images: [
      {
        url: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png',
        width: 1200,
        height: 630,
        alt: 'Thanda Gorom UK Menu',
      }
    ],
  },
}

// Using ISR for fast loading while keeping content fresh
export const revalidate = 3600 // Revalidate every hour

async function getMenuData() {
  // In a real app, this might fetch from an API
  return menuData
}

export default async function Menu() {
  const menu = await getMenuData()
  const structuredData = generateMenuStructuredData(menu)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MenuPage menu={menu} />
    </>
  )
}
