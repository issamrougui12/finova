'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Wrench, Users } from 'lucide-react'

const advantages = [
  {
    icon: Target,
    title: 'Une comprehension 360',
    description:
      'Finova Solutions s\'assure pas juste de la compatibilite, mais des systèmes, solutions et technologies ideales pour votre entreprise.',
  },
  {
    icon: Wrench,
    title: 'Expertise comptable complete',
    description:
      'On fait mieux que ce que vous avez deja. Pas besoin de tout reinventer : vos besoins sont couverts instantanement.',
  },
  {
    icon: Users,
    title: 'Approche humaine',
    description:
      'Finova Solutions cree des solutions qui fonctionnent vraiment pour vos equipes. Pas que sur le papier.',
  },
]

export default function WhyChooseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-primary-light">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-6">
              Pourquoi travailler avec Finova Solutions ?
            </h2>
            <p className="text-lg text-gray-body mb-10">
              Parce que nous ne sommes pas juste des consultants ou des developpeurs.
              Nous sommes des architectes de votre performance.
            </p>

            {/* Network Diagram */}
            <div className="relative flex justify-center items-center py-8">
              {/* Central node */}
              <div className="relative">
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ width: '280px', height: '200px', left: '-80px', top: '-40px' }}>
                  <line x1="140" y1="100" x2="40" y2="40" stroke="#2ecc71" strokeWidth="2" strokeDasharray="4,4" />
                  <line x1="140" y1="100" x2="240" y2="40" stroke="#2ecc71" strokeWidth="2" strokeDasharray="4,4" />
                  <line x1="140" y1="100" x2="140" y2="180" stroke="#2ecc71" strokeWidth="2" strokeDasharray="4,4" />
                </svg>

                {/* Client (center) */}
                <div className="w-24 h-24 rounded-full bg-white border-4 border-primary flex items-center justify-center shadow-lg z-10 relative">
                  <div className="text-center">
                    <div className="text-xs text-gray-body uppercase">Client</div>
                    <div className="text-sm font-bold text-dark">VOUS</div>
                  </div>
                </div>

                {/* FINOVA */}
                <div className="absolute -top-16 -left-20 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">FINOVA</span>
                </div>

                {/* EXPERTISE */}
                <div className="absolute -top-16 -right-20 w-16 h-16 rounded-full bg-primary-dark flex items-center justify-center shadow-md">
                  <span className="text-white text-[10px] font-bold">EXPERTISE</span>
                </div>

                {/* RESEAU */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">RESEAU</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Advantages */}
          <div className="space-y-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="flex gap-6"
              >
                {/* Icon */}
                <div className="icon-circle flex-shrink-0">
                  <advantage.icon size={28} />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">{advantage.title}</h3>
                  <p className="text-gray-body leading-relaxed">{advantage.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
