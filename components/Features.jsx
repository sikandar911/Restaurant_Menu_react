import React from 'react'
import './Features.css'

const Features = () => {
  const features = [
    {
      icon: '🍵',
      title: 'Authentic Bengali Teas',
      description: 'Traditional recipes passed down through generations'
    },
    {
      icon: '🥤',
      title: 'Fresh Juices',
      description: 'Made from the finest seasonal fruits'
    },
    {
      icon: '☕',
      title: 'Premium Coffee',
      description: 'Rich, aromatic blends to energize your day'
    },
    {
      icon: '🥙',
      title: 'Bengali Snacks',
      description: 'Crispy, flavorful snacks made fresh daily'
    }
  ]

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="features-title">Why Choose Us?</h2>
        <p className="features-subtitle">
          Experience the authentic flavors of Bengal in every bite and sip
        </p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
