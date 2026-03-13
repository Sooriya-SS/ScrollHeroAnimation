'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import Stats from './Stats'
import ScrollObject from './ScrollObject'

export default function HeroSection() {
  const headlineRef = useRef(null)
  const lettersRef = useRef([])

  useEffect(() => {
    // Split headline into individual letters for stagger animation
    const letters = lettersRef.current

    // Animate headline letters on load
    gsap.fromTo(
      letters,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05, // Stagger each letter
        ease: 'power3.out',
      }
    )
  }, [])

  const headline = 'WELCOME ITZFIZZ'
  const letters = headline.split('')

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Scroll-driven animated object */}
      <ScrollObject />

      {/* Hero content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4">
        {/* Headline with letter animation */}
        <h1
          ref={headlineRef}
          className="text-6xl md:text-8xl font-bold text-white uppercase tracking-ultra-wide text-center mb-8"
        >
          {letters.map((letter, index) => (
            <span
              key={index}
              ref={(el) => (lettersRef.current[index] = el)}
              className="inline-block"
              style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
            >
              {letter === ' ' ? '\u00A0\u00A0' : letter}
            </span>
          ))}
        </h1>

        {/* Animated stats */}
        <Stats />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
