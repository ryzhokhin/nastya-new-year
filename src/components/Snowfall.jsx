import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import './Snowfall.css'

/**
 * Snowfall - Global gentle snowfall effect
 * Creates falling snowflakes across the entire page
 */
const Snowfall = ({ count = 50 }) => {
  const snowflakes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 10,
      swayAmount: Math.random() * 30 - 15
    }))
  }, [count])

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.x}%`,
            width: flake.size,
            height: flake.size
          }}
          initial={{ 
            y: -20,
            x: 0,
            opacity: 0 
          }}
          animate={{ 
            y: '100vh',
            x: [0, flake.swayAmount, 0, -flake.swayAmount, 0],
            opacity: [0, 0.8, 0.8, 0.8, 0]
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  )
}

export default Snowfall

