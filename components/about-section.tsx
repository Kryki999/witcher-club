"use client"

import { useEffect, useRef, useState } from "react"
import { Sword, Flame, Sparkles, Shield } from "lucide-react"

const features = [
  {
    icon: Sword,
    title: "Wiedźmińskie Przysmaki",
    description: "Dania inspirowane uniwersum Andrzeja Sapkowskiego, przygotowane z najwyższą starannością.",
  },
  {
    icon: Flame,
    title: "Magiczna Atmosfera",
    description: "Wnętrze przeniesie Cię do czasów, gdy wiedźmini przemierzali krainy.",
  },
  {
    icon: Sparkles,
    title: "Eliksiry i Napoje",
    description: "Autorskie napoje i koktajle nawiązujące do alchemicznych mikstur.",
  },
  {
    icon: Shield,
    title: "Gry i Rozrywka",
    description: "Gwint, szachy, kości - rozegraj partię przy kuflu piwa.",
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="o-nas" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/medieval-celtic-pattern-texture.jpg')] bg-repeat opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            O Tawernie
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p
            className={`text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 text-balance ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Nasza tawerna to miejsce, gdzie średniowieczny klimat spotyka się z nowoczesnością. Serwujemy dania
            inspirowane kuchnią Królestw Północy, przygotowane z lokalnych składników według autorskich receptur. Każdy
            wiedźmin, czarodziejka czy zwykły wędrowiec znajdzie tu coś dla siebie.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-8 rounded-lg bg-card/50 border border-border hover:border-primary/50 transition-all duration-500 hover:transform hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
