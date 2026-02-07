'use client'

import { MapPin, Mail, Phone, Smartphone, MessageCircle, Linkedin, Facebook, ArrowUp } from 'lucide-react'
import Logo from './Logo'

const quickLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/#services', label: 'Services' },
  { href: '/a-propos', label: 'A propos' },
  { href: '/#projets', label: 'Realisations' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
]

const services = [
  { href: '/services/creation-societe', label: 'Creation de societe' },
  { href: '/services/comptabilite-fiscalite', label: 'Comptabilite & Fiscalite' },
  { href: '/services/gestion-paie', label: 'Gestion de la Paie' },
  { href: '/services/conseil-juridique', label: 'Conseil Juridique' },
  { href: '/services/financements', label: 'Financements' },
  { href: '/services/audit-conseil', label: 'Audit & Conseil' },
  { href: '/services/accompagnement-mre', label: 'Accompagnement MRE' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Branding */}
          <div className="lg:col-span-1">
            <a href="#accueil" className="flex items-center gap-3 mb-6">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-bold">Finova</span>
            </a>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Transformez le chaos de votre entreprise en un systeme qui travaille pour vous.
            </p>

            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>Tanger, Maroc</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <a href="mailto:info@finova.ma" className="hover:text-primary transition-colors">
                  info@finova.ma
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://wa.me/212668035201"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Liens rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="text-primary">→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Nos services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="text-primary">→</span>
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contactez-nous</h4>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <a href="tel:+212538452057" className="text-gray-400 hover:text-primary transition-colors">
                  05 38 45 20 57
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Smartphone size={18} className="text-primary flex-shrink-0" />
                <a href="tel:+212668035201" className="text-gray-400 hover:text-primary transition-colors">
                  06 68 03 52 01
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/212668035201"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg mt-6 hover:bg-primary-dark transition-colors"
            >
              <MessageCircle size={16} />
              Discuter
            </a>

            <div className="mt-6">
              <a
                href="mailto:contact@finova.ma"
                className="text-gray-400 hover:text-primary transition-colors text-sm"
              >
                contact@finova.ma
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2024 Finova - Tous droits reserves | Developpe par{' '}
              <a href="#" className="text-primary hover:underline">
                ROUGUITECH
              </a>
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <a href="#" className="hover:text-primary transition-colors">
                Mentions legales
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="hover:text-primary transition-colors">
                Politique de confidentialite
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="hover:text-primary transition-colors">
                CGU
              </a>
            </div>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
              aria-label="Retour en haut"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
