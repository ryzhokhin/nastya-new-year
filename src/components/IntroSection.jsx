import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Sparkles from './Sparkles'
import './IntroSection.css'

/**
 * IntroSection - Fullscreen hero with animated title
 * Features soft gradient background, floating text, and sparkle effects
 */
const IntroSection = () => {
  const { scrollYProgress } = useScroll()
  
  // Parallax effects
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  const scrollIndicatorVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { delay: 1.5, duration: 0.8 }
    }
  }

  return (
    <section className="intro">
      {/* Animated gradient background */}
      <div className="intro__background">
        <div className="intro__gradient intro__gradient--1" />
        <div className="intro__gradient intro__gradient--2" />
        <div className="intro__noise" />
      </div>

      {/* Sparkle effects */}
      <Sparkles count={30} />

      {/* Content */}
      <motion.div 
        className="intro__content"
        style={{ y: titleY, opacity, scale }}
      >
        <motion.h1 
          className="intro__title"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          Happy New Year
        </motion.h1>
        
        <motion.p 
          className="intro__subtitle"
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
        >
          This is a little story just for you
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="intro__scroll-indicator"
        variants={scrollIndicatorVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
      >
        <motion.div 
          className="intro__scroll-arrow"
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          ↓
        </motion.div>
        <span className="intro__scroll-text">Scroll to begin</span>
      </motion.div>
    </section>
  )
}

export default IntroSection

