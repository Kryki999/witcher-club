"use client"

import { WitcherMedallion } from "./witcher-medallion"
import { Facebook, Instagram, Twitter } from "lucide-react"

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

const quickLinks = [
  { href: "#start", label: "Start" },
  { href: "#o-nas", label: "O nas" },
  { href: "#menu", label: "Menu" },
  { href: "#galeria", label: "Galeria" },
  { href: "#rezerwacja", label: "Rezerwacja" },
]

export function Footer() {
  return (
    <footer className="relative py-16 border-t border-border bg-card/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <WitcherMedallion className="w-10 h-10" />
              <span className="text-xl font-bold text-primary tracking-wider">Wilczy Dół</span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-balance">
              Tawerna dla wszystkich, którzy szukają przygody, dobrego jedzenia i niezapomnianego klimatu.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-bold text-foreground mb-4">Szybkie linki</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-bold text-foreground mb-4">Śledź nas</h4>
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8" />

        {/* Copyright */}
        <div className="text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Tawerna Wilczy Dół. Wszystkie prawa zastrzeżone.</p>
          <p className="mt-2 text-xs opacity-60">Inspirowane uniwersum Wiedźmina Andrzeja Sapkowskiego</p>
        </div>
      </div>

      {/* Decorative corners */}
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l border-b border-primary/20 rounded-bl-2xl" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r border-b border-primary/20 rounded-br-2xl" />
    </footer>
  )
}
