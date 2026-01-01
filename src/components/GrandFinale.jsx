import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import Fireworks from './Fireworks'
import Confetti from './Confetti'
import { finalePhotos } from '../data/congratulations'
import './GrandFinale.css'

/**
 * GrandFinale - The emotional climax of the experience
 * Features gift reveal, 2026 balloon display, and celebratory effects
 */
const GrandFinale = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { amount: 0.3 })
  const [showCelebration, setShowCelebration] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.95, 1])

  // Trigger celebration when in view
  React.useEffect(() => {
    if (isInView && !showCelebration) {
      setShowCelebration(true)
    }
  }, [isInView, showCelebration])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  const giftCardVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -30 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        delay: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  // 2026 balloon numbers
  const yearDigits = ['2', '0', '2', '6']
  const balloonEmojis = ['🎈', '🎈', '🎈', '🎈']

  return (
    <section ref={sectionRef} className="grand-finale">
      {/* Celebration effects */}
      <Fireworks active={showCelebration} intensity="high" />
      <Confetti active={showCelebration} count={80} />

      {/* Background glow */}
      <div className="grand-finale__background">
        <div className="grand-finale__glow grand-finale__glow--1" />
        <div className="grand-finale__glow grand-finale__glow--2" />
        <div className="grand-finale__glow grand-finale__glow--3" />
      </div>

      <motion.div 
        className="grand-finale__content"
        style={{ opacity, scale }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Teaser */}
        <motion.p 
          className="grand-finale__teaser"
          variants={itemVariants}
        >
          And one more thing…
        </motion.p>

        {/* Santa message */}
        <motion.h2 
          className="grand-finale__title"
          variants={itemVariants}
        >
          Santa brought you a gift from Dani
        </motion.h2>

        {/* Gift Card */}
        <motion.div 
          className="grand-finale__gift-card"
          variants={giftCardVariants}
        >
          <div className="gift-card">
            <div className="gift-card__ribbon" />
            <div className="gift-card__content">
              <span className="gift-card__label">Gift Certificate</span>
              <span className="gift-card__amount">$150</span>
              <span className="gift-card__description">
                Any store you want
              </span>
              <span className="gift-card__note">
                No judging your purchases — promise 😄
              </span>
            </div>
            <div className="gift-card__shine" />
          </div>
        </motion.div>

        {/* 2026 Balloon Display */}
        <motion.div 
          className="grand-finale__year"
          variants={itemVariants}
        >
          <div className="year-display">
            {yearDigits.map((digit, index) => (
              <motion.div
                key={index}
                className="year-digit"
                initial={{ opacity: 0, y: 100, scale: 0 }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1 
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 1 + index * 0.15,
                  type: "spring",
                  stiffness: 150
                }}
              >
                <motion.span 
                  className="year-digit__balloon"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 2,
                    delay: index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {balloonEmojis[index]}
                </motion.span>
                <span className="year-digit__number">{digit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Floating photos around */}
        <div className="grand-finale__photos">
          {finalePhotos.map((photo, index) => {
            const angle = (index / finalePhotos.length) * Math.PI * 2
            const radius = 35 + (index % 2) * 10
            const x = Math.cos(angle) * radius + 50
            const y = Math.sin(angle) * radius + 50
            const rotation = (index - finalePhotos.length / 2) * 8

            return (
              <motion.div
                key={index}
                className="grand-finale__photo"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(-50%, -50%) rotate(${rotation}deg)`
                }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ 
                  opacity: 0.7, 
                  scale: 1 
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 1.5 + index * 0.1
                }}
                whileHover={{ 
                  opacity: 1, 
                  scale: 1.2,
                  zIndex: 10
                }}
              >
                <img src={photo} alt="" loading="lazy" />
              </motion.div>
            )
          })}
        </div>

        {/* Final message */}
        <motion.p 
          className="grand-finale__final-message"
          variants={itemVariants}
        >
          Happy 2026, Настя! 🎉
        </motion.p>
      </motion.div>
    </section>
  )
}

export default GrandFinale

