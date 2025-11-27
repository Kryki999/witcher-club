"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Flame, Leaf, Star } from "lucide-react"

const menuCategories = [
  { id: "przystawki", name: "Przystawki", icon: "🍖" },
  { id: "dania-glowne", name: "Dania Główne", icon: "🍲" },
  { id: "desery", name: "Desery", icon: "🍰" },
  { id: "eliksiry", name: "Eliksiry", icon: "🧪" },
]

const menuItems = {
  przystawki: [
    {
      name: "Podroby Gryfa",
      description: "Chrupiące kawałki w cieście z sosem czosnkowym",
      price: "28 zł",
      tags: ["bestseller"],
    },
    {
      name: "Zupa Wiedźmina",
      description: "Gęsta zupa z dziczyzny z ziołami",
      price: "24 zł",
      tags: ["ostre"],
    },
    {
      name: "Śledzie po Skelligejsku",
      description: "Marynowane w miodzie i ziołach",
      price: "22 zł",
      tags: [],
    },
    {
      name: "Grzyby z Puszczy",
      description: "Smażone borowiki z czosnkiem",
      price: "26 zł",
      tags: ["wege"],
    },
  ],
  "dania-glowne": [
    {
      name: "Pieczeń z Dzika",
      description: "Długo pieczona w ziołach z kaszą i warzywami",
      price: "68 zł",
      tags: ["bestseller"],
    },
    {
      name: "Kurczak à la Kaer Morhen",
      description: "Pieczony z miodem i rozmarynem",
      price: "52 zł",
      tags: [],
    },
    {
      name: "Pstrąg z Pontaru",
      description: "Pieczony w całości z cytryną",
      price: "58 zł",
      tags: [],
    },
    {
      name: "Gulasz Kmiecki",
      description: "Tradycyjny gulasz wołowy z chlebem",
      price: "45 zł",
      tags: ["ostre"],
    },
  ],
  desery: [
    {
      name: "Jabłko w Karmelu",
      description: "Z lodami waniliowymi i orzechami",
      price: "24 zł",
      tags: [],
    },
    {
      name: "Szarlotka Zerrikańska",
      description: "Z przyprawami korzennymi",
      price: "22 zł",
      tags: ["bestseller"],
    },
    {
      name: "Miodowy Placek",
      description: "Z kremem i owocami leśnymi",
      price: "26 zł",
      tags: [],
    },
    {
      name: "Sorbet Mandrake",
      description: "Lodowy deser z nutą mięty",
      price: "18 zł",
      tags: ["wege"],
    },
  ],
  eliksiry: [
    {
      name: "Jaskółka",
      description: "Rozgrzewający grog z miodem i ziołami",
      price: "18 zł",
      tags: ["alkohol"],
    },
    {
      name: "Kot",
      description: "Mrożony koktajl na bazie wódki",
      price: "24 zł",
      tags: ["alkohol", "bestseller"],
    },
    {
      name: "Piwo Mahakamskie",
      description: "Ciemne piwo z browaru krasnoludziego",
      price: "16 zł",
      tags: ["alkohol"],
    },
    {
      name: "Sok z Jabłka",
      description: "Świeżo wyciskany, naturalny",
      price: "12 zł",
      tags: ["wege"],
    },
  ],
}

const tagIcons: Record<string, { icon: typeof Flame; color: string }> = {
  bestseller: { icon: Star, color: "text-yellow-500" },
  ostre: { icon: Flame, color: "text-red-500" },
  wege: { icon: Leaf, color: "text-green-500" },
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("przystawki")
  const [isVisible, setIsVisible] = useState(false)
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
    <section id="menu" ref={sectionRef} className="relative py-24 md:py-32 bg-card/30">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Menu
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Odkryj smaki Północnych Królestw. Każde danie to podróż przez świat wiedźmińskich opowieści.
          </p>
        </div>

        {/* Category tabs */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <Card
              key={item.name}
              className={`group bg-card/50 border-border hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 overflow-hidden ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                      {item.name}
                      {item.tags.map((tag) => {
                        const TagIcon = tagIcons[tag]?.icon
                        return TagIcon ? <TagIcon key={tag} className={`w-4 h-4 ${tagIcons[tag].color}`} /> : null
                      })}
                    </h3>
                  </div>
                  <span className="text-xl font-bold text-primary ml-4">{item.price}</span>
                </div>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs border-primary/30 text-primary/80">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
