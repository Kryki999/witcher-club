"use client"

import { useEffect, useRef, useState } from "react"

const galleryImages = [
  {
    src: "/medieval-tavern-interior-with-wooden-tables-candle.jpg",
    alt: "Wnętrze tawerny",
    title: "Główna Sala",
  },
  {
    src: "/grilled-meat-dish-medieval-style-rustic-plate.jpg",
    alt: "Pieczeń z dzika",
    title: "Specjalność Szefa",
  },
  {
    src: "/medieval-fantasy-cocktails-potions-bottles-dark-ba.jpg",
    alt: "Bar z eliksirami",
    title: "Alchemiczny Bar",
  },
  {
    src: "/medieval-card-game-table-candlelight-tavern-gwint.jpg",
    alt: "Stolik do gry",
    title: "Kącik Gwinta",
  },
  {
    src: "/medieval-soup-bowl-rustic-wooden-table-herbs.jpg",
    alt: "Zupa wiedźmina",
    title: "Kuchnia Północy",
  },
  {
    src: "/medieval-fireplace-tavern-cozy-warm-atmosphere.jpg",
    alt: "Kominek",
    title: "Strefa Relaksu",
  },
]

export function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="galeria" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Galeria
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Zajrzyj do naszej tawerny i przekonaj się, jaki klimat na Ciebie czeka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.title}
              className={`group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.title}
                </h3>
              </div>
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/0 group-hover:border-primary/60 rounded-tl transition-colors duration-300" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/0 group-hover:border-primary/60 rounded-tr transition-colors duration-300" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/0 group-hover:border-primary/60 rounded-bl transition-colors duration-300" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/0 group-hover:border-primary/60 rounded-br transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full">
            <img
              src={galleryImages[selectedImage].src || "/placeholder.svg"}
              alt={galleryImages[selectedImage].alt}
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-foreground hover:bg-primary/30 transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Zamknij"
            >
              ✕
            </button>
            <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-foreground">
              {galleryImages[selectedImage].title}
            </h3>
          </div>
        </div>
      )}
    </section>
  )
}
