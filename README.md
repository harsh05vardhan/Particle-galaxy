# Particle Galaxy - Interactive Three.js Project

A beautiful, interactive 3D particle system that creates a mesmerizing spiral galaxy effect using Three.js.

## Features

- ✨ **5000 animated particles** forming a spiral galaxy pattern
- 🖱️ **Mouse/Touch interaction** - particles react to cursor position
- 🌈 **Dynamic color gradients** - purple, blue, and pink galaxy colors
- 📐 **Auto-rotating camera** with smooth motion
- 💫 **Additive blending** for glowing particle effects
- 📱 **Responsive design** - works on desktop and mobile

## Getting Started

### Option 1: Direct Browser (Easiest)

1. Simply open `index.html` in a modern web browser
2. The project uses Three.js from CDN, so no build step required

### Option 2: Local Server (Recommended)

For best performance and to avoid CORS issues:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js:**
```bash
npx http-server -p 8000
```

Then open `http://localhost:8000` in your browser.

## Controls

- **Mouse Movement**: Move your mouse to interact with particles - they'll be attracted/repelled by your cursor
- **Touch**: On mobile devices, touch and drag to interact
- **Auto-rotation**: The camera and particle system automatically rotate for continuous visual interest

## Technical Details

- **Three.js** loaded via CDN (version 0.160.0)
- Custom **GLSL shaders** for particle rendering and mouse interaction
- **Additive blending** for glowing effects
- **Spiral galaxy algorithm** for particle distribution
- Smooth **mouse interpolation** for fluid interaction

## Customization

You can easily customize:

- **Particle count**: Change `particleCount` in `main.js`
- **Colors**: Modify the color palette in the particle creation loop
- **Animation speed**: Adjust `time` multipliers in the animate function
- **Mouse sensitivity**: Change the mouse interaction values in the vertex shader

## Browser Compatibility

Works best in modern browsers with WebGL support:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Enjoy exploring the particle galaxy! 🚀✨
