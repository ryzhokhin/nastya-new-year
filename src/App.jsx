import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import IntroSection from './components/IntroSection'
import CongratulationSection from './components/CongratulationSection'
import GrandFinale from './components/GrandFinale'
import Snowfall from './components/Snowfall'
import { congratulations } from './data/congratulations'
import './styles/app.css'

function App() {
  const { scrollYProgress } = useScroll()
  
  // Background color transition based on scroll
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.7, 0.85, 1],
    ['#0a0f1a', '#0a0f1a', '#1a1520', '#201825']
  )

  return (
    <motion.div 
      className="app"
      style={{ backgroundColor }}
    >
      {/* Global snowfall effect */}
      <Snowfall />
      
      {/* Intro Hero Section */}
      <IntroSection />
      
      {/* Congratulation Sections */}
      {congratulations.map((item, index) => (
        <CongratulationSection
          key={index}
          message={item.message}
          photos={item.photos}
          index={index}
        />
      ))}
      
      {/* Grand Finale */}
      <GrandFinale />
    </motion.div>
  )
}

export default App

