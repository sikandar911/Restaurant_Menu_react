import React from 'react'
import Image from 'next/image'
import restaurantData from '../data/restaurant.json'
import './About.css'

const About = () => {
  const { restaurant } = restaurantData

  return (
    <section className="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">About {restaurant.name}</h2>
          <p className="about-description">
            Welcome to {restaurant.name}, where we bring the authentic flavors of Bengal 
            to the heart of London. Our journey began with a simple mission: to share the 
            rich culinary heritage of Bengal with our community.
          </p>
          <p className="about-description">
            From traditional teas brewed with age-old recipes to refreshing seasonal juices 
            and mouth-watering Bengali snacks, every item on our menu tells a story of culture, 
            tradition, and love for authentic flavors.
          </p>
          
          <div className="about-features">
            <div className="about-feature">
              <h3>Our Specialties</h3>
              <ul>
                {restaurant.specialties.map((specialty, index) => (
                  <li key={index}>{specialty}</li>
                ))}
              </ul>
            </div>
            
            <div className="about-location">
              <h3>Visit Us</h3>
              <p>{restaurant.address.full}</p>
            </div>
          </div>
        </div>
        
        <div className="about-image">
          <Image
            src="https://res.cloudinary.com/drgot7znf/image/upload/v1757244808/shop_photo_wmtqyy.jpg"
            alt="Thanda Gorom UK Shop"
            width={600}
            height={800}
          />
        </div>
      </div>
    </section>
  )
}

export default About
