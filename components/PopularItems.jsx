import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import menuData from '../data/menu.json'
import './PopularItems.css'

const PopularItems = () => {
  // Select some popular items from different categories
  const popularItems = [
    {
      ...menuData.categories.find(cat => cat.id === 'desi-delights').items[6], // doi cera
      category: 'Doi Cera',
      image: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757242030/2_anu3eo.png'
    },
    {
      ...menuData.categories.find(cat => cat.id === 'snacks').items[6], // Dahi Papri
      category: 'Dahi Papdi',
      image: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757242030/3_wobz3s.png'
    },
    {
      ...menuData.categories.find(cat => cat.id === 'desi-delights').items[1], // Faluda
      category: 'Faluda',
      image: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757242049/4_h3ggr4.png'
    },
    {
      ...menuData.categories.find(cat => cat.id === 'desi-delights').items[5], // Faluda
      category: 'Pudding',
      image: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757242049/5_orhuja.png'
    },
    {
      ...menuData.categories.find(cat => cat.id === 'snacks').items[0], // Faluda
      category: 'Bek Puri/ Fuchka',
      image: 'https://res.cloudinary.com/drgot7znf/image/upload/v1757242056/6_htmayk.png'
    }

  ]

  return (
    <section className="popular-items">
      <div className="popular-container">
        <h2 className="popular-title">Popular Items</h2>
        <p className="popular-subtitle">
          Try our customers&apos; favorite dishes and beverages
        </p>
        
        <div className="popular-grid">
          {popularItems.map((item, index) => (
            <div key={index} className="popular-card">
              <div className="popular-image">
                <Image src={item.image} alt={item.name} width={300} height={220} />
                <div className="popular-overlay">
                  <span className="popular-category">{item.category}</span>
                </div>
              </div>
              <div className="popular-content">
                <h3 className="popular-name">{item.name}</h3>
                <p className="popular-description">{item.description}</p>
                <div className="popular-price">£{item.price.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="popular-cta">
          <Link href="/menu" className="btn btn-primary">
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PopularItems
