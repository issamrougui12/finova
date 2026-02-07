'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Building, Users, TrendingUp } from 'lucide-react'

const projects = [
  {
    id: 1,
    client: 'TECHSTART',
    tag: 'B2B-2C',
    date: 'JAN 2025',
    title: 'Accompagnement d\'une entreprise B2B2C dans sa structuration comptable',
    description:
      'Accompagnement dans la creation de societe, mise en place du suivi comptable automatise et optimisation fiscale. Resultat: +40% temps gagne.',
    icon: Building,
    color: 'bg-blue-500',
  },
  {
    id: 2,
    client: 'FOODTECH',
    tag: 'Startup',
    date: 'DEC 2024',
    title: 'Optimisation fiscale pour une startup en croissance',
    description:
      'Restructuration complete de la comptabilite, declarations fiscales automatisees, conseil strategique pour levee de fonds.',
    icon: TrendingUp,
    color: 'bg-primary',
  },
  {
    id: 3,
    client: 'COOPERATIVE',
    tag: 'Cooperative',
    date: 'NOV 2024',
    title: 'Mise en conformite d\'une cooperative agricole',
    description:
      'Conseil specialise cooperative, mise en conformite reglementaire, optimisation des processus comptables et formation equipe.',
    icon: Users,
    color: 'bg-orange-500',
  },
  {
    id: 4,
    client: 'ARTISAN PME',
    tag: 'PME',
    date: 'OCT 2024',
    title: 'Transformation digitale d\'une PME artisanale',
    description:
      'Digitalisation complete de la comptabilite, integration SIMPL et DAMANCOM, formation personnalisee pour autonomie.',
    icon: Building,
    color: 'bg-purple-500',
  },
]

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const visibleProjects = 3
  const maxIndex = Math.max(0, projects.length - visibleProjects)

  const next = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <section id="projets" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark">
              Ils ont deja transforme leur organisation.
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="w-12 h-12 rounded-full border-2 border-gray-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              disabled={currentIndex === maxIndex}
              className="w-12 h-12 rounded-full border-2 border-gray-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>

        {/* Projects Carousel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: `-${currentIndex * (100 / visibleProjects + 2)}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="min-w-[calc(100%-1rem)] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1rem)]"
              >
                <div className="bg-white rounded-xl shadow-card overflow-hidden group hover:-translate-y-2 hover:shadow-card-hover transition-all duration-300">
                  {/* Image/Icon Header */}
                  <div className={`${project.color} h-48 flex items-center justify-center`}>
                    <project.icon className="text-white/90" size={80} />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Tags */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge text-xs">{project.client}</span>
                      <span className="text-xs text-gray-body">{project.tag}</span>
                      <span className="text-xs text-gray-light ml-auto">{project.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-dark mb-3 line-clamp-2">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-body text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Link */}
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all duration-300"
                    >
                      Voir le projet
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
