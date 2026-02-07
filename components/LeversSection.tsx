'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Puzzle, FileCheck, Users, ArrowRight } from 'lucide-react'

const levers = [
  {
    icon: Puzzle,
    title: 'Optimiser',
    description:
      'Finova optimise votre fiscalite et votre comptabilite pour reduire vos charges et maximiser vos benefices en toute conformite avec la loi marocaine.',
  },
  {
    icon: FileCheck,
    title: 'Simplifier',
    description:
      'On simplifie vos declarations fiscales et sociales via SIMPL et DAMANCOM. Fini le stress des echeances, on gere tout pour vous.',
  },
  {
    icon: Users,
    title: 'Accompagner',
    description:
      'De la creation de votre societe a son developpement, on vous accompagne a chaque etape avec des conseils personnalises et un suivi dedié.',
  },
]

export default function LeversSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="apropos" className="section-padding bg-white">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark">
            Trois leviers pour transformer votre organisation.
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {levers.map((lever, index) => (
            <motion.div
              key={lever.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="card group cursor-pointer"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <lever.icon
                  className="text-primary group-hover:text-white transition-colors duration-300"
                  size={32}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-dark mb-4">{lever.title}</h3>

              {/* Description */}
              <p className="text-gray-body leading-relaxed">{lever.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a href="#services" className="btn-text">
            Decouvrez nos services
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
