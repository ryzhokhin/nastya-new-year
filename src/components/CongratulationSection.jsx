import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PhotoCard from './PhotoCard'
import './CongratulationSection.css'

/**
 * CongratulationSection - Section with message and floating photos
 * Features parallax scrolling and staggered photo animations
 * 
 * @param {string} message - The congratulation message
 * @param {array} photos - Array of photo paths
 * @param {number} index - Section index for styling variations
 */
const CongratulationSection = ({ message, photos, index }) => {
  const sectionRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Parallax transformations
  const messageY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const messageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  // Photo positions - varies based on photo count
  const getPhotoPositions = (count) => {
    const positions = {
      2: [
        { top: '15%', left: '5%', rotation: -12, direction: 'left' },
        { top: '45%', right: '5%', rotation: 8, direction: 'right' }
      ],
      3: [
        { top: '10%', left: '3%', rotation: -15, direction: 'left' },
        { top: '55%', right: '5%', rotation: 10, direction: 'right' },
        { top: '25%', right: '8%', rotation: -5, direction: 'right' }
      ],
      4: [
        { top: '8%', left: '2%', rotation: -18, direction: 'left' },
        { top: '50%', left: '5%', rotation: 12, direction: 'left' },
        { top: '15%', right: '3%', rotation: 8, direction: 'right' },
        { top: '55%', right: '8%', rotation: -10, direction: 'right' }
      ]
    }
    return positions[count] || positions[3]
  }

  const photoPositions = getPhotoPositions(photos.length)

  // Alternate section styling
  const isEven = index % 2 === 0

  const messageVariants = {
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

  return (
    <section 
      ref={sectionRef}
      className={`congrats-section ${isEven ? 'congrats-section--even' : 'congrats-section--odd'}`}
    >
      {/* Decorative elements */}
      <div className="congrats-section__decoration">
        <div className="congrats-section__glow" />
      </div>

      {/* Message */}
      <motion.div 
        className="congrats-section__message-wrapper"
        style={{ y: messageY, opacity: messageOpacity }}
      >
        <motion.div 
          className="congrats-section__message"
          variants={messageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="congrats-section__text">{message}</p>
        </motion.div>
      </motion.div>

      {/* Photo Cards */}
      <div className="congrats-section__photos">
        {photos.map((photo, photoIndex) => {
          const position = photoPositions[photoIndex] || photoPositions[0]
          const { rotation, direction, ...positionStyles } = position
          
          return (
            <PhotoCard
              key={photoIndex}
              src={photo}
              rotation={rotation + (index * 2)}
              position={positionStyles}
              delay={photoIndex * 0.15}
              direction={direction}
            />
          )
        })}
      </div>
    </section>
  )
}

export default CongratulationSection

