'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { X, Check, FileX, Network } from 'lucide-react'

const problems = [
  'Suivis manuels',
  'Declarations fiscales stressantes',
  'Outils comptables mal exploites',
  'Informations financieres introuvables',
  'Decisions a l\'aveugle',
]

const solutions = [
  'Processus comptables fluides',
  'Automatisation intelligente',
  'Outils optimises (SIMPL, DAMANCOM)',
  'Donnees disponibles instantanement',
  'Decisions eclairees',
]

export default function DisorderSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-primary-light">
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
            Avant : desordre invisible.
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Chaque dirigeant connait ce chaos : fiches dispersees, outils mal utilises,
            taches repetitives. Finova transforme tout cela en un systeme clair.
          </p>
        </motion.div>

        {/* Comparison Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-[20px] shadow-card p-8 md:p-12 lg:p-16"
        >
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Problems Side */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center">
                  <FileX className="text-red-500" size={32} />
                </div>
                <h3 className="text-xl font-bold text-dark">Sans Finova</h3>
              </div>

              <ul className="space-y-4">
                {problems.map((problem, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <X className="text-red-500" size={14} />
                    </div>
                    <span className="text-gray-body">{problem}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Solutions Side */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center">
                  <Network className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-dark">Avec Finova</h3>
              </div>

              <ul className="space-y-4">
                {solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Check className="text-white" size={14} />
                    </div>
                    <span className="text-gray-body font-medium">{solution}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
