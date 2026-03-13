'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

const statsData = [
  { value: '85%', label: 'USER SATISFACTION' },
  { value: '120K+', label: 'ACTIVE USERS' },
  { value: '4.9', label: 'APP RATING' },
]

export default function Stats() {
  const statsRef = useRef([])

  useEffect(() => {
    // Animate stats on load with stagger effect
    gsap.fromTo(
      statsRef.current,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        delay: 0.8,
        ease: 'power3.out',
      }
    )
  }, [])

  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 justify-center mt-16 px-4">
      {statsData.map((stat, index) => (
        <div
          key={index}
          ref={(el) => (statsRef.current[index] = el)}
          className="text-center opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-default"
        >
          <div className="text-5xl md:text-6xl font-bold text-white mb-2">
            {stat.value}
          </div>
          <div className="text-sm md:text-base text-gray-400 tracking-wider">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}
