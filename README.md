# С Новым Годом, Настя! ✨

A beautiful, emotional New Year greeting website built with React and Framer Motion.

## Features

- 🎬 **Cinematic Scroll Experience** - Smooth, premium-feeling scrolling with parallax effects
- 📸 **Polaroid Photo Cards** - Floating photos with pin effects and subtle rotations
- ❄️ **Snowfall Effect** - Gentle, persistent snowflakes across the page
- ✨ **Sparkle Particles** - Twinkling star-like particles in the intro
- 🎆 **Fireworks** - Canvas-based celebration effects
- 🎊 **Confetti** - Colorful falling confetti for the finale
- 🎁 **Gift Certificate Reveal** - Dramatic gift card animation
- 🎈 **2026 Balloon Display** - Animated year with floating balloons
- 📱 **Mobile-First** - Optimized for phones and tablets

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool for fast development
- **Framer Motion** - Smooth animations and transitions
- **CSS Variables** - Cohesive design system

## Design Principles

- Deep night blue, warm gold, soft white palette
- Elegant typography with Cormorant Garamond + Montserrat
- Layered composition with depth effects
- Calm, premium, emotional feel

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment on Railway

### Option 1: Via Railway Dashboard

1. Go to [railway.app](https://railway.app)
2. Create new project → Deploy from GitHub
3. Connect your repository
4. Railway auto-detects Vite and deploys

### Option 2: Via Railway CLI

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

## Project Structure

```
src/
├── components/
│   ├── IntroSection.jsx    # Hero with animated title
│   ├── CongratulationSection.jsx  # Message + photos
│   ├── PhotoCard.jsx       # Polaroid-style photo
│   ├── GrandFinale.jsx     # Gift reveal + 2026
│   ├── Snowfall.jsx        # Global snow effect
│   ├── Sparkles.jsx        # Twinkling particles
│   ├── Fireworks.jsx       # Canvas fireworks
│   └── Confetti.jsx        # Falling confetti
├── data/
│   └── congratulations.js  # Messages & photo paths
├── styles/
│   ├── global.css          # CSS variables & reset
│   └── app.css             # App container styles
├── App.jsx                 # Main component
└── main.jsx                # Entry point

public/
└── img/                    # Photo assets
```

## Customization

### Messages
Edit `src/data/congratulations.js` to change messages and photos.

### Colors
Modify CSS variables in `src/styles/global.css`.

### Effects
Adjust particle counts and timing in respective components.

---

Made with ❤️ for Nastя

