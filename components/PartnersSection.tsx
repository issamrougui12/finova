'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Shield, Building2, Landmark, Globe, CheckCircle } from 'lucide-react'

const certifications = [
  {
    icon: Award,
    title: 'Ordre des Experts Comptables',
    description: 'Membre inscrit a l\'Ordre des Experts Comptables du Maroc',
  },
  {
    icon: Shield,
    title: 'Agree SIMPL',
    description: 'Cabinet agree pour les teledeclarations fiscales',
  },
  {
    icon: Building2,
    title: 'Partenaire DAMANCOM',
    description: 'Partenaire officiel pour les declarations sociales',
  },
]

const partners = [
  { name: 'Direction Generale des Impots', icon: Landmark },
  { name: 'CNSS', icon: Building2 },
  { name: 'CRI Tanger', icon: Globe },
  { name: 'OMPIC', icon: Shield },
]

const stats = [
  { value: '+200', label: 'Clients accompagnes' },
  { value: '+10', label: 'Annees d\'experience' },
  { value: '100%', label: 'Declarations a temps' },
  { value: '24h', label: 'Delai de reponse' },
]

export default function PartnersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Certifications & Partenaires
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Des certifications reconnues et des partenariats solides pour vous garantir
            un service de qualite
          </p>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-primary-light rounded-2xl p-6 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                <cert.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-bold text-dark mb-2">{cert.title}</h3>
              <p className="text-gray-body text-sm">{cert.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Partners logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <p className="text-center text-gray-body mb-8">
            Nous travaillons avec les principales administrations marocaines
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 bg-gray-50 px-6 py-3 rounded-xl"
              >
                <partner.icon className="text-primary" size={24} />
                <span className="text-dark font-medium">{partner.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center text-white">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
