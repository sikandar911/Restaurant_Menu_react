import React from 'react'
import Hero from '../components/Hero'
import Features from '../components/Features'
import PopularItems from '../components/PopularItems'
import About from '../components/About'

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Features />
      <PopularItems />
      <About />
    </div>
  )
}

export default Home
