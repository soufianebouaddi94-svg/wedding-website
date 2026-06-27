'use client'

import { useEffect, useRef } from 'react'

const PETALS = ['🌸', '🌺', '🌹', '✿', '❀', '🌷']

export default function FloatingFlowers() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const createPetal = () => {
      const petal = document.createElement('div')
      petal.textContent = PETALS[Math.floor(Math.random() * PETALS.length)]
      petal.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: -60px;
        font-size: ${0.8 + Math.random() * 0.8}rem;
        opacity: ${0.4 + Math.random() * 0.4};
        pointer-events: none;
        z-index: 1;
        animation: petalDrift ${7 + Math.random() * 8}s linear forwards;
        transform: rotate(${Math.random() * 360}deg);
        user-select: none;
      `
      container.appendChild(petal)
      setTimeout(() => petal.remove(), 16000)
    }

    const interval = setInterval(createPetal, 3000)
    createPetal()
    return () => clearInterval(interval)
  }, [])

  return <div ref={containerRef} aria-hidden="true" />
}
