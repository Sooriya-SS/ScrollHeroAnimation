# Scroll Hero Animation

A premium scroll-driven hero section with smooth animations built using Next.js, React, Tailwind CSS, and GSAP.

## Features

- Smooth scroll-based animations using GSAP ScrollTrigger
- Letter-by-letter headline animation on page load
- Staggered stats animation
- Scroll-driven object transformation (translate, rotate, scale)
- Fully responsive design
- Optimized for 60fps performance
- Production-ready code

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP 3** - Professional-grade animation library
- **ScrollTrigger** - GSAP plugin for scroll-based animations

## Installation

1. Clone the repository or navigate to the project directory:

```bash
cd scroll-hero-animation
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Deploy to GitHub Pages

1. Update `next.config.js` with your repository name if needed
2. Build the project:

```bash
npm run build
```

3. The static files will be in the `out` directory
4. Push the `out` directory to the `gh-pages` branch:

```bash
git add out
git commit -m "Deploy to GitHub Pages"
git subtree push --prefix out origin gh-pages
```

Alternatively, use GitHub Actions for automatic deployment.

## Project Structure

```
scroll-hero-animation/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── HeroSection.jsx    # Main hero component
│   ├── Stats.jsx          # Animated statistics
│   └── ScrollObject.jsx   # Scroll-driven object
├── lib/
│   └── gsap.js            # GSAP configuration
├── public/
│   └── object.svg         # Animated object image (SVG)
├── styles/
│   └── hero.css           # Additional hero styles
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies
```

## Animation Details

### Initial Load Animations

- **Headline**: Letters fade in and move up with stagger effect
- **Stats**: Appear one by one with fade and slide up
- **Object**: Fades in and scales up

### Scroll-Based Animations

The central object animates based on scroll position:
- Translates 400px horizontally
- Rotates 20 degrees
- Scales to 1.1x
- Uses `scrub: true` for smooth scroll-tied animation

## Performance Optimizations

- Uses only `transform` properties (translate, rotate, scale)
- Hardware-accelerated animations
- Efficient GSAP ScrollTrigger configuration
- Proper cleanup of animation instances
- Optimized for 60fps

## Customization

### Change Animation Values

Edit `components/ScrollObject.jsx`:

```javascript
gsap.to(element, {
  x: 400,        // Horizontal movement
  rotation: 20,  // Rotation in degrees
  scale: 1.1,    // Scale factor
  // ... other properties
})
```

### Modify Stats

Edit `components/Stats.jsx`:

```javascript
const statsData = [
  { value: '85%', label: 'USER SATISFACTION' },
  // Add or modify stats here
]
```

### Update Colors

Edit `tailwind.config.js` or use Tailwind classes in components.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Credits

Inspired by premium scroll-driven animations and modern web design trends.
