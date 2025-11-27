"use client"

import { useEffect, useState } from "react"

interface WitcherMedallionProps {
  className?: string
}

export function WitcherMedallion({ className = "" }: WitcherMedallionProps) {
  const [isGlowing, setIsGlowing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlowing((prev) => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} transition-all duration-1000 ${
        isGlowing ? "drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" : "drop-shadow-[0_0_5px_rgba(212,175,55,0.4)]"
      }`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle cx="50" cy="50" r="45" stroke="url(#goldGradient)" strokeWidth="3" fill="none" />
      {/* Inner decorative ring */}
      <circle cx="50" cy="50" r="38" stroke="url(#goldGradient)" strokeWidth="1" fill="none" strokeDasharray="4 2" />
      {/* Wolf head silhouette */}
      <path
        d="M50 20 
           L35 35 L30 45 L35 55 L40 60 L35 70 L40 80 
           L50 75 
           L60 80 L65 70 L60 60 L65 55 L70 45 L65 35 
           Z"
        fill="url(#goldGradient)"
        className={`transition-all duration-1000 ${isGlowing ? "opacity-100" : "opacity-80"}`}
      />
      {/* Wolf eyes */}
      <circle cx="42" cy="45" r="3" fill="#1a1a2e" />
      <circle cx="58" cy="45" r="3" fill="#1a1a2e" />
      {/* Eye glow */}
      <circle
        cx="42"
        cy="45"
        r="1.5"
        fill={isGlowing ? "#ffd700" : "#d4af37"}
        className="transition-colors duration-500"
      />
      <circle
        cx="58"
        cy="45"
        r="1.5"
        fill={isGlowing ? "#ffd700" : "#d4af37"}
        className="transition-colors duration-500"
      />
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#f5d67a" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
      </defs>
    </svg>
  )
}
