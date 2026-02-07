'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Phone, Smartphone, MessageCircle } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #E8FFF3 0%, #FFFFFF 100%)',
        }}
      />

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-[48px] font-bold text-dark mb-6">
            Pret a transformer votre entreprise ?
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-gray-body mb-10">
            Parlons de vos defis, explorons vos opportunites et voyons comment
            vos processus peuvent travailler pour vous.
          </p>

          {/* CTA Button */}
          <a
            href="#contact"
            className="btn-primary text-lg px-12 py-5 inline-flex"
          >
            <Calendar size={22} />
            Prendre rendez-vous
          </a>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10 mt-10">
            <a
              href="tel:+212538452057"
              className="flex items-center gap-2 text-gray-body hover:text-primary transition-colors"
            >
              <Phone size={20} className="text-primary" />
              <span>05 38 45 20 57</span>
            </a>
            <a
              href="tel:+212668035201"
              className="flex items-center gap-2 text-gray-body hover:text-primary transition-colors"
            >
              <Smartphone size={20} className="text-primary" />
              <span>06 68 03 52 01</span>
            </a>
            <a
              href="https://wa.me/212668035201"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-body hover:text-primary transition-colors"
            >
              <MessageCircle size={20} className="text-primary" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
