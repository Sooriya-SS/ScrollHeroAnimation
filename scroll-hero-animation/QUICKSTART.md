# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd scroll-hero-animation
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## What to Expect

- Hero section with animated headline "WELCOME ITZFIZZ"
- Three animated statistics below the headline
- A central object that moves, rotates, and scales as you scroll
- Smooth 60fps animations

## Customization Tips

### Replace the Object Image
Replace `/public/object.svg` with your own image (PNG, SVG, or JPG)

### Change Headline Text
Edit `components/HeroSection.jsx` line 28:
```javascript
const headline = 'YOUR TEXT HERE'
```

### Adjust Scroll Animation
Edit `components/ScrollObject.jsx` lines 31-35:
```javascript
x: 400,        // Horizontal movement (pixels)
rotation: 20,  // Rotation (degrees)
scale: 1.1,    // Scale factor
```

### Modify Stats
Edit `components/Stats.jsx` lines 6-10

## Troubleshooting

**Issue**: Animations not working
- Make sure GSAP is installed: `npm install gsap`
- Check browser console for errors

**Issue**: Image not showing
- Ensure `/public/object.svg` exists
- Try replacing with your own image

**Issue**: Build fails
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Run `npm run build`

## Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# Push the 'out' folder to gh-pages branch
```

### Netlify
Drag and drop the `out` folder after running `npm run build`

Enjoy building! 🚀
