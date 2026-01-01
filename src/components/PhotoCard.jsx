import React from 'react'
import { motion } from 'framer-motion'
import './PhotoCard.css'

/**
 * PhotoCard - Polaroid-style floating photo card
 * Features subtle rotation, shadow, and hover effects
 * 
 * @param {string} src - Image source path
 * @param {number} rotation - Rotation angle in degrees
 * @param {object} position - Position object with top, left, right, bottom
 * @param {number} delay - Animation delay in seconds
 * @param {string} direction - Direction of entrance animation
 */
const PhotoCard = ({ 
  src, 
  rotation = 0, 
  position = {}, 
  delay = 0,
  direction = 'left'
}) => {
  // Calculate entrance direction
  const getInitialX = () => {
    switch (direction) {
      case 'left': return -100
      case 'right': return 100
      case 'top': return 0
      case 'bottom': return 0
      default: return -100
    }
  }

  const getInitialY = () => {
    switch (direction) {
      case 'top': return -100
      case 'bottom': return 100
      default: return 50
    }
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: getInitialX(),
      y: getInitialY(),
      rotate: rotation + (direction === 'left' ? -15 : 15),
      scale: 0.8
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: rotation,
      scale: 1,
      transition: {
        duration: 1,
        delay: delay,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <motion.div
      className="photo-card"
      style={{
        ...position,
        '--rotation': `${rotation}deg`
      }}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ 
        scale: 1.08,
        rotate: rotation + 2,
        zIndex: 20,
        transition: { duration: 0.3 }
      }}
    >
      {/* Pin effect */}
      <div className="photo-card__pin">
        <div className="photo-card__pin-head" />
        <div className="photo-card__pin-shadow" />
      </div>

      {/* Polaroid frame */}
      <div className="photo-card__frame">
        <div className="photo-card__image-wrapper">
          <img 
            src={src} 
            alt="" 
            className="photo-card__image"
            loading="lazy"
          />
        </div>
        <div className="photo-card__bottom" />
      </div>

      {/* Shadow */}
      <div className="photo-card__shadow" />
    </motion.div>
  )
}

export default PhotoCard

