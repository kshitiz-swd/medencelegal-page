import React from 'react'
import HeroSection from '../components/HeroSections'
import AboutSection from '../components/AboutSection'
import HowItWorks from '../components/HowItWorksSection'
import WhyChooseUsSection from '../components/WhyChooseUsSection'
import HowAreWeDifferent from '../components/HowAreWeDifferent'
import Testimonials from '../components/Testimonials'
import TrustedByUsers from '../components/TrustedByUser'
import FAQSection from '../components/FAQSection'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <> 
      <HeroSection/>
      <AboutSection/>
      <HowItWorks/>
      <WhyChooseUsSection/>
      <HowAreWeDifferent/>
      <Testimonials/>
      <TrustedByUsers/>
      <FAQSection/>
      <Footer/>
    </>
  )
}

export default LandingPage