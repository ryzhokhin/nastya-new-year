import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Fireworks.css'

/**
 * Fireworks - Canvas-based firework effects
 * Creates beautiful particle explosions for celebratory moments
 */
const Fireworks = ({ active = false, intensity = 'medium' }) => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)

  const colors = [
    '#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d', 
    '#95e1d3', '#ff9a9e', '#a8edea', '#ffffff'
  ]

  class Particle {
    constructor(x, y, color) {
      this.x = x
      this.y = y
      this.color = color
      const angle = Math.random() * Math.PI * 2
      const speed = Math.random() * 6 + 2
      this.vx = Math.cos(angle) * speed
      this.vy = Math.sin(angle) * speed
      this.life = 1
      this.decay = Math.random() * 0.015 + 0.01
      this.size = Math.random() * 3 + 1
      this.gravity = 0.08
      this.trail = []
    }

    update() {
      this.trail.push({ x: this.x, y: this.y, life: this.life })
      if (this.trail.length > 5) this.trail.shift()
      
      this.x += this.vx
      this.y += this.vy
      this.vy += this.gravity
      this.vx *= 0.99
      this.life -= this.decay
    }

    draw(ctx) {
      // Draw trail
      this.trail.forEach((point, i) => {
        ctx.globalAlpha = point.life * 0.3 * (i / this.trail.length)
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(point.x, point.y, this.size * 0.5, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw particle
      ctx.globalAlpha = this.life
      ctx.fillStyle = this.color
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
      
      // Glow effect
      ctx.shadowBlur = 10
      ctx.shadowColor = this.color
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.globalAlpha = 1
    }
  }

  const createFirework = (x, y) => {
    const color = colors[Math.floor(Math.random() * colors.length)]
    const particleCount = intensity === 'high' ? 80 : intensity === 'medium' ? 50 : 30
    
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(x, y, color))
    }
  }

  useEffect(() => {
    if (!active) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Create initial fireworks
    const launchFirework = () => {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height * 0.6
      createFirework(x, y)
    }

    // Launch fireworks periodically
    const launchInterval = setInterval(() => {
      if (Math.random() > 0.3) {
        launchFirework()
      }
    }, intensity === 'high' ? 400 : intensity === 'medium' ? 800 : 1500)

    // Initial burst
    for (let i = 0; i < 3; i++) {
      setTimeout(launchFirework, i * 200)
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particlesRef.current = particlesRef.current.filter(p => {
        p.update()
        p.draw(ctx)
        return p.life > 0
      })
      
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      clearInterval(launchInterval)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [active, intensity])

  if (!active) return null

  return (
    <canvas 
      ref={canvasRef} 
      className="fireworks-canvas"
      aria-hidden="true"
    />
  )
}

export default Fireworks

