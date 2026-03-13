# Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Issue: `npm install` fails
```
Error: ENOENT: no such file or directory
```

**Solution:**
```bash
# Make sure you're in the project directory
cd scroll-hero-animation

# Delete node_modules if it exists
rm -rf node_modules

# Clear npm cache
npm cache clean --force

# Try again
npm install
```

#### Issue: Permission denied
```
Error: EACCES: permission denied
```

**Solution:**
```bash
# On Mac/Linux, use sudo
sudo npm install

# Or fix npm permissions
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

---

### Development Server Issues

#### Issue: Port 3000 already in use
```
Error: Port 3000 is already in use
```

**Solution:**
```bash
# Use a different port
npm run dev -- -p 3001

# Or kill the process using port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

#### Issue: Changes not reflecting
```
Page doesn't update after code changes
```

**Solution:**
```bash
# Stop the server (Ctrl+C)
# Delete .next folder
rm -rf .next

# Restart
npm run dev
```

---

### Animation Issues

#### Issue: Animations not working
```
Objects don't animate, no movement
```

**Solution:**
1. Check browser console for errors
2. Verify GSAP is installed:
```bash
npm list gsap
```
3. If not installed:
```bash
npm install gsap
```
4. Clear cache and restart:
```bash
rm -rf .next
npm run dev
```

#### Issue: Scroll animation jumpy
```
Animation stutters or lags
```

**Solution:**
1. Check if other heavy processes are running
2. Verify hardware acceleration is enabled in browser
3. Reduce animation complexity in `ScrollObject.jsx`:
```javascript
// Reduce values
x: 200,        // Instead of 400
rotation: 10,  // Instead of 20
```

#### Issue: Letters don't stagger
```
All letters appear at once
```

**Solution:**
Check `HeroSection.jsx` - ensure stagger value is set:
```javascript
stagger: 0.05,  // Should be present
```

---

### Image Issues

#### Issue: Object image not showing
```
Broken image icon or blank space
```

**Solution:**
1. Verify file exists:
```bash
ls public/object.svg
```
2. Check file path in `ScrollObject.jsx`:
```javascript
src="/object.svg"  // Must start with /
```
3. Replace with your own image:
```bash
# Add your image to public folder
cp your-image.png public/
```
4. Update component:
```javascript
src="/your-image.png"
```

#### Issue: Image quality poor
```
Image looks pixelated or blurry
```

**Solution:**
1. Use higher resolution image (at least 800x800px)
2. Use SVG for scalability
3. Or use 2x resolution PNG:
```javascript
<Image
  src="/object.png"
  width={640}  // 2x the display size
  height={640}
  alt="Object"
/>
```

---

### Build Issues

#### Issue: Build fails
```
Error: Build failed
```

**Solution:**
```bash
# Clean everything
rm -rf .next
rm -rf out
rm -rf node_modules

# Reinstall
npm install

# Try build again
npm run build
```

#### Issue: Out of memory during build
```
JavaScript heap out of memory
```

**Solution:**
```bash
# Increase Node memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build

# Or on Windows:
set NODE_OPTIONS=--max-old-space-size=4096
npm run build
```

---

### Styling Issues

#### Issue: Tailwind classes not working
```
Classes applied but no styling
```

**Solution:**
1. Verify Tailwind is configured:
```bash
cat tailwind.config.js
```
2. Check `globals.css` has Tailwind imports:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
3. Restart dev server:
```bash
npm run dev
```

#### Issue: Custom spacing not working
```
tracking-ultra-wide doesn't work
```

**Solution:**
Check `tailwind.config.js` has the extension:
```javascript
theme: {
  extend: {
    letterSpacing: {
      'ultra-wide': '0.6em',
    },
  },
}
```

---

### Responsive Issues

#### Issue: Mobile layout broken
```
Elements overflow or misaligned on mobile
```

**Solution:**
1. Test with browser dev tools (F12)
2. Check responsive classes are present:
```javascript
className="text-6xl md:text-8xl"  // Mobile first
```
3. Add viewport meta tag in `layout.js`:
```javascript
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

#### Issue: Text too small on mobile
```
Headline unreadable on phone
```

**Solution:**
Adjust mobile text size in `HeroSection.jsx`:
```javascript
className="text-5xl md:text-8xl"  // Larger mobile size
```

---

### Performance Issues

#### Issue: Low FPS, laggy animations
```
Animations stutter, not smooth
```

**Solution:**
1. Check browser performance tab
2. Reduce animation complexity
3. Ensure hardware acceleration:
```css
/* Add to hero.css */
.animated-element {
  will-change: transform;
  transform: translateZ(0);
}
```
4. Disable other browser extensions
5. Close other tabs

#### Issue: High CPU usage
```
Browser uses too much CPU
```

**Solution:**
1. Reduce scroll animation range:
```javascript
// In ScrollObject.jsx
x: 200,  // Instead of 400
```
2. Add throttling to scroll events
3. Use `scrub: 1` instead of `scrub: true`:
```javascript
scrub: 1,  // Adds slight delay, reduces CPU
```

---

### Deployment Issues

#### Issue: GitHub Pages shows 404
```
Page not found after deployment
```

**Solution:**
1. Check `next.config.js` has correct base path:
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name',  // Add this
}
```
2. Rebuild and redeploy:
```bash
npm run build
```

#### Issue: Vercel deployment fails
```
Build fails on Vercel
```

**Solution:**
1. Check build logs for errors
2. Verify `package.json` has correct scripts:
```json
"scripts": {
  "build": "next build"
}
```
3. Ensure Node version is compatible:
```json
"engines": {
  "node": ">=18.0.0"
}
```

---

### Browser-Specific Issues

#### Issue: Safari animations broken
```
Works in Chrome but not Safari
```

**Solution:**
1. Add vendor prefixes:
```css
-webkit-transform: translateX(0);
transform: translateX(0);
```
2. Check Safari console for errors
3. Update GSAP to latest version:
```bash
npm update gsap
```

#### Issue: Firefox scroll issues
```
Scroll animation doesn't trigger
```

**Solution:**
1. Add explicit scroll container
2. Check ScrollTrigger configuration:
```javascript
scrollTrigger: {
  trigger: element,
  start: 'top center',
  end: 'bottom top',
  scrub: true,
  markers: true,  // Debug mode
}
```

---

### Console Errors

#### Error: "Cannot read property 'current' of null"
```
TypeError: Cannot read property 'current' of null
```

**Solution:**
Ensure refs are initialized before use:
```javascript
useEffect(() => {
  if (!objectRef.current) return;
  
  // Animation code here
}, [])
```

#### Error: "ScrollTrigger is not defined"
```
ReferenceError: ScrollTrigger is not defined
```

**Solution:**
Import from lib/gsap.js:
```javascript
import { gsap, ScrollTrigger } from '@/lib/gsap'
```

#### Error: "window is not defined"
```
ReferenceError: window is not defined
```

**Solution:**
Add 'use client' directive:
```javascript
'use client'

import { useEffect } from 'react'
// ... rest of component
```

---

### Testing Checklist

Before reporting an issue, verify:

- [ ] Node.js version 18+ installed
- [ ] npm install completed successfully
- [ ] No console errors in browser
- [ ] Dev server running on correct port
- [ ] Browser cache cleared
- [ ] Using modern browser (Chrome, Firefox, Safari, Edge)
- [ ] JavaScript enabled in browser
- [ ] No ad blockers interfering
- [ ] Correct file paths (case-sensitive)
- [ ] All files in correct directories

---

### Getting Help

If issues persist:

1. **Check Documentation**
   - README.md
   - FEATURES.md
   - PROJECT_STRUCTURE.md

2. **Debug Mode**
   Enable GSAP markers to see trigger points:
   ```javascript
   scrollTrigger: {
     markers: true,  // Shows debug markers
   }
   ```

3. **Browser Console**
   Check for errors (F12 → Console tab)

4. **Network Tab**
   Verify all assets load (F12 → Network tab)

5. **Simplify**
   Comment out code to isolate the issue

---

### Quick Fixes

```bash
# Nuclear option - reset everything
rm -rf node_modules .next out
npm install
npm run dev

# Clear npm cache
npm cache clean --force

# Update all dependencies
npm update

# Check for outdated packages
npm outdated

# Verify installation
npm list gsap
npm list next
npm list react
```

---

### Performance Optimization Tips

If animations are slow:

1. **Reduce animation complexity**
```javascript
// Simpler animation
x: 100,        // Less movement
rotation: 5,   // Less rotation
```

2. **Add will-change**
```css
.animated {
  will-change: transform;
}
```

3. **Use transform only**
```javascript
// Good
transform: translateX(100px)

// Bad (causes reflow)
left: 100px
```

4. **Debounce scroll events**
```javascript
scrub: 1,  // Adds smoothing
```

5. **Reduce DOM complexity**
- Fewer elements
- Simpler structure
- Less nesting

---

### Still Having Issues?

1. Create a minimal reproduction
2. Check browser compatibility
3. Update all dependencies
4. Try a different browser
5. Check system resources (RAM, CPU)

Remember: Most issues are solved by:
- Clearing cache
- Restarting dev server
- Reinstalling dependencies
- Checking file paths
