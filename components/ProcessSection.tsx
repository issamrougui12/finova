'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Phone, Search, Lightbulb, Rocket } from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: Phone,
    title: 'Contact initial',
    description:
      'Appelez-nous ou remplissez le formulaire. Première consultation gratuite.',
  },
  {
    number: 2,
    icon: Search,
    title: 'Analyse de vos besoins',
    description:
      'Nous analysons votre situation et identifions les opportunites d\'optimisation.',
  },
  {
    number: 3,
    icon: Lightbulb,
    title: 'Proposition sur mesure',
    description:
      'Nous elaborons une solution adaptee avec tarification transparente.',
  },
  {
    number: 4,
    icon: Rocket,
    title: 'Accompagnement continu',
    description:
      'Mise en oeuvre et suivi regulier pour garantir votre succes.',
  },
]

export default function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-primary-light overflow-hidden">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Comment nous travaillons
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Un processus simple et efficace
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-20 left-[12%] right-[12%] h-1 bg-gray-border">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={isInView ? { width: '100%' } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                className="text-center relative"
              >
                {/* Number Circle */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 relative z-10 shadow-button">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mx-auto mb-4 shadow-card">
                  <step.icon className="text-primary" size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-gray-body text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
