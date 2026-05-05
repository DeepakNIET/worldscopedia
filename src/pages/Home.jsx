import React from 'react'
import HomeSection from '../Components/UI/HeroSection'
import About from '../pages/About'
import { Helmet } from 'react-helmet-async'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Worldscopedia | Explore the World</title>
        <meta name="description" content="Discover the history, culture, and beauty of every nation with Worldscopedia." />
      </Helmet>
      <HomeSection/>
      <About/>
    </>
  )
}

export default Home