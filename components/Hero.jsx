import React, { useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import restaurantData from '../data/restaurant.json'
import './Hero.css'

const Hero = () => {
  const { restaurant } = restaurantData
  const doodles = useMemo(() => {
    const icons = ['☕', '🍵', '🥙', '🧋', '🍹']
    const arr = []
    const placed = []
    const totalEach = 5
    const minDist = 8 // percent distance

    const distance = (a, b) => Math.hypot(a.left - b.left, a.top - b.top)

    const pickPos = () => {
      for (let attempt = 0; attempt < 80; attempt++) {
        const side = ['left', 'right', 'top', 'bottom', 'any'][Math.floor(Math.random() * 5)]
        let left, top
        if (side === 'left') {
          left = Math.random() * 8 + 2 // 2-10%
          top = Math.random() * 85 + 5
        } else if (side === 'right') {
          left = Math.random() * 8 + 88 // 88-96%
          top = Math.random() * 85 + 5
        } else if (side === 'top') {
          left = Math.random() * 90 + 5
          top = Math.random() * 8 + 2
        } else if (side === 'bottom') {
          left = Math.random() * 90 + 5
          top = Math.random() * 8 + 88
        } else {
          left = Math.random() * 86 + 7
          top = Math.random() * 76 + 8
        }

        const pos = { left, top }
        const tooClose = placed.some(p => distance(p, pos) < minDist)
        if (!tooClose) return pos
      }
      // fallback random
      return { left: Math.random() * 86 + 7, top: Math.random() * 76 + 8 }
    }

    icons.forEach(icon => {
      for (let i = 0; i < totalEach; i++) {
        const p = pickPos()
        placed.push(p)
        arr.push({
          icon,
          left: p.left,
          top: p.top,
          rotate: Math.random() * 40 - 20,
          delay: Math.random() * 2,
          size: Math.random() * 6 + 14 // 14-20px
        })
      }
    })
    return arr
  }, [])

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="accent">{restaurant.name}</span>
          </h1>
          <p className="hero-subtitle">
            {restaurant.tagline}
          </p>
          <p className="hero-description">
            Experience the authentic taste of Bengali culture with our traditional teas, 
            fresh juices, aromatic coffees, and delicious Bengali snacks. Located in the 
            heart of London, we bring you the warmth of Bengali hospitality.
          </p>
          <div className="hero-buttons">
            <Link href="/menu" className="btn btn-primary">
              View Menu
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              Order Now
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="https://res.cloudinary.com/drgot7znf/image/upload/v1757240771/logo_trans_mvpvzd.png"
            alt={`${restaurant.name} logo`}
            width={200}
            height={200}
            className="hero-logo"
          />
          {/* decorative doodles placed randomly */}
          <div className="hero-doodles" aria-hidden="true">
            {doodles.map((d, idx) => (
              <span
                key={idx}
                className="doodle"
                style={{
                  left: `${d.left}%`,
                  top: `${d.top}%`,
                  ['--doodle-rot']: `${d.rotate}deg`,
                  ['--doodle-size']: `${d.size}px`,
                  animationDelay: `${d.delay}s`
                }}
              >
                {d.icon}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
