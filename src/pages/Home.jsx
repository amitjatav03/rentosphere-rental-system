import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/homepage/Hero'
import FeaturedCategory from '../components/homepage/FeaturedCategory'
import HowItWorks from '../components/homepage/HowItWorks'
import Footer from '../components/homepage/Footer'
import Testimonials from '../components/homepage/Testimonials'
import FeaturedItems from '../components/homepage/FeaturedItems'
import WhyChooseUs from '../components/homepage/WhyChooseUs'

const Home = () => {
  return (
    <div className='w-full relative'>
        <Navbar />
        <Hero />
        <FeaturedCategory />
        <HowItWorks />
        <FeaturedItems />
        <WhyChooseUs />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default Home