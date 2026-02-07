'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Calendar, Menu, X } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/a-propos', label: 'A propos' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/#contact', label: 'Contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 py-4'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3">
            <Logo className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold text-dark">Finova</span>
              <span className="hidden md:block text-xs text-gray-body">
                Solutions comptables & fiscales
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-body font-medium hover:text-primary transition-colors link-hover"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side - Contact */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+212668035201"
              className="flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
            >
              <Phone size={18} />
              <span>06 68 03 52 01</span>
            </a>
            <a href="#contact" className="btn-primary">
              <Calendar size={18} />
              Prendre rendez-vous
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-border"
          >
            <nav className="container-custom py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-body font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <hr className="my-2 border-gray-border" />
              <a
                href="tel:+212668035201"
                className="flex items-center gap-2 text-primary font-semibold"
              >
                <Phone size={18} />
                <span>06 68 03 52 01</span>
              </a>
              <a href="#contact" className="btn-primary text-center">
                <Calendar size={18} />
                Prendre rendez-vous
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
