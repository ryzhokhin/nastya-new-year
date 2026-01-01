import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import './Confetti.css'

/**
 * Confetti - Festive falling confetti effect
 * Creates colorful confetti pieces that fall across the screen
 */
const Confetti = ({ active = false, count = 100 }) => {
  const confettiPieces = useMemo(() => {
    const colors = [
      '#ffd700', '#ff6b6b', '#4ecdc4', '#ff9a9e', 
      '#a8edea', '#fed6e3', '#667eea', '#f093fb'
    ]
    
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      duration: Math.random() * 3 + 4,
      delay: Math.random() * 3,
      rotateEnd: Math.random() * 720 - 360,
      swayAmount: Math.random() * 100 - 50,
      shape: Math.random() > 0.5 ? 'square' : 'circle'
    }))
  }, [count])

  if (!active) return null

  return (
    <div className="confetti-container" aria-hidden="true">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className={`confetti-piece confetti-piece--${piece.shape}`}
          style={{
            left: `${piece.x}%`,
            width: piece.size,
            height: piece.shape === 'square' ? piece.size : piece.size * 0.6,
            backgroundColor: piece.color
          }}
          initial={{ 
            y: -20,
            x: 0,
            rotate: 0,
            opacity: 1
          }}
          animate={{ 
            y: '110vh',
            x: [0, piece.swayAmount, 0, -piece.swayAmount, 0],
            rotate: piece.rotateEnd,
            opacity: [1, 1, 1, 0.8, 0]
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  )
}

export default Confetti

