'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import Image from 'next/image'

export default function ScrollObject() {
  const objectRef = useRef(null)

  useEffect(() => {
    const element = objectRef.current

    // Initial fade in animation
    gsap.fromTo(
      element,
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        delay: 0.3,
        ease: 'power3.out',
      }
    )

    // Scroll-based animation using ScrollTrigger
    gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top center',
        end: 'bottom top',
        scrub: true, // Smooth scrubbing tied to scroll position
      },
      x: 400, // Move 400px to the right
      rotation: 20, // Rotate 20 degrees
      scale: 1.1, // Scale up slightly
      ease: 'none',
    })

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div
      ref={objectRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 z-10"
    >
      <div className="relative w-full h-full">
        <Image
          src="/object.svg"
          alt="Animated Object"
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </div>
    </div>
  )
}
