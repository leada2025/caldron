import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyCaldiron from './components/WhyCaldiron'
import Ingredients from './components/Ingredients'
import HowToTake from './components/HowToTake'
import SafetyInfo from './components/SafetyInfo'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar />
      <Hero />
      <WhyCaldiron />
      <Ingredients />
      <HowToTake />
      <SafetyInfo />
      <FAQ />
     <Footer />
    </div>
  )
}

export default App