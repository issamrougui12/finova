'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, AlertCircle, Clock, FileText, Coins, Users } from 'lucide-react'

const fiscalDates = [
  {
    month: 'Janvier',
    deadlines: [
      { day: '31', title: 'Declaration TVA (Decembre)', type: 'TVA', icon: FileText },
      { day: '31', title: 'Acompte IS 4eme trimestre', type: 'IS', icon: Coins },
    ],
  },
  {
    month: 'Mars',
    deadlines: [
      { day: '31', title: 'Declaration annuelle IS', type: 'IS', icon: Coins },
      { day: '31', title: 'Liasse fiscale', type: 'Bilan', icon: FileText },
    ],
  },
  {
    month: 'Avril',
    deadlines: [
      { day: '30', title: 'Declaration IR (revenus N-1)', type: 'IR', icon: Users },
      { day: '30', title: 'Acompte IS 1er trimestre', type: 'IS', icon: Coins },
    ],
  },
  {
    month: 'Juin',
    deadlines: [
      { day: '30', title: 'Acompte IS 2eme trimestre', type: 'IS', icon: Coins },
    ],
  },
  {
    month: 'Septembre',
    deadlines: [
      { day: '30', title: 'Acompte IS 3eme trimestre', type: 'IS', icon: Coins },
    ],
  },
  {
    month: 'Mensuel',
    deadlines: [
      { day: 'Avant le 20', title: 'Declaration TVA (si CA > 1M DH)', type: 'TVA', icon: FileText },
      { day: 'Avant le 10', title: 'Declaration CNSS', type: 'Social', icon: Users },
    ],
  },
]

const typeColors: Record<string, string> = {
  TVA: 'bg-blue-100 text-blue-600',
  IS: 'bg-green-100 text-green-600',
  IR: 'bg-purple-100 text-purple-600',
  Bilan: 'bg-orange-100 text-orange-600',
  Social: 'bg-pink-100 text-pink-600',
}

export default function FiscalCalendarSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="calendrier" className="section-padding bg-primary-light">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="badge mb-4 mx-auto w-fit flex items-center gap-2">
            <Calendar size={16} />
            Calendrier Fiscal
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Echeances Fiscales au Maroc
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Ne manquez plus aucune echeance. Finova gere toutes vos declarations
            dans les delais
          </p>
        </motion.div>

        {/* Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white border-l-4 border-primary rounded-r-xl p-4 mb-8 flex items-start gap-3 max-w-3xl mx-auto"
        >
          <AlertCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-semibold text-dark">Avec Finova, zero stress !</p>
            <p className="text-gray-body text-sm">
              Nous gerons toutes vos declarations et vous rappelons les echeances importantes.
            </p>
          </div>
        </motion.div>

        {/* Calendar Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fiscalDates.map((period, index) => (
            <motion.div
              key={period.month}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <Clock className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-bold text-dark">{period.month}</h3>
              </div>

              <div className="space-y-3">
                {period.deadlines.map((deadline, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="text-center min-w-[40px]">
                      <div className="text-sm font-bold text-primary">{deadline.day}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-dark text-sm font-medium">{deadline.title}</p>
                      <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${typeColors[deadline.type]}`}>
                        {deadline.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-gray-body mb-4">
            Confiez vos declarations a nos experts
          </p>
          <a href="#contact" className="btn-primary">
            <Calendar size={18} />
            Prendre rendez-vous
          </a>
        </motion.div>
      </div>
    </section>
  )
}
