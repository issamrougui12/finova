'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Linkedin, Mail, Award, GraduationCap } from 'lucide-react'

const team = [
  {
    name: 'Ahmed Rougui',
    role: 'Fondateur & Expert-Comptable',
    description: 'Expert-comptable diplome avec plus de 10 ans d\'experience. Specialiste en fiscalite marocaine et accompagnement des PME.',
    specialties: ['Fiscalite', 'Audit', 'Conseil strategique'],
    image: null,
    linkedin: '#',
    email: 'ahmed@finova.ma',
  },
  {
    name: 'Fatima Zahra Bennani',
    role: 'Responsable Comptabilite',
    description: 'Experte en tenue comptable et declarations fiscales. Maitrise parfaite des outils SIMPL et DAMANCOM.',
    specialties: ['Comptabilite', 'SIMPL', 'DAMANCOM'],
    image: null,
    linkedin: '#',
    email: 'fatima@finova.ma',
  },
  {
    name: 'Youssef El Mansouri',
    role: 'Conseiller Fiscal',
    description: 'Specialiste en optimisation fiscale et creation d\'entreprises. Accompagne les investisseurs marocains et etrangers.',
    specialties: ['Creation societe', 'Optimisation fiscale', 'MRE'],
    image: null,
    linkedin: '#',
    email: 'youssef@finova.ma',
  },
  {
    name: 'Sara Tazi',
    role: 'Gestionnaire Paie & Social',
    description: 'Experte en gestion de la paie et declarations sociales. Specialisee dans le droit du travail marocain.',
    specialties: ['Paie', 'CNSS', 'Droit social'],
    image: null,
    linkedin: '#',
    email: 'sara@finova.ma',
  },
]

export default function TeamSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="equipe" className="section-padding bg-primary-light">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="badge mb-4 mx-auto w-fit flex items-center gap-2">
            <GraduationCap size={16} />
            Notre Equipe
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Des experts a votre service
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Une equipe de professionnels qualifies et passionnes, devoues a la reussite
            de votre entreprise
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>

              {/* Info */}
              <h3 className="text-lg font-bold text-dark mb-1">{member.name}</h3>
              <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
              <p className="text-gray-body text-sm leading-relaxed mb-4">
                {member.description}
              </p>

              {/* Specialties */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {member.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="text-xs bg-primary-light text-primary px-2 py-1 rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-3">
                <a
                  href={member.linkedin}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                  <Mail size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center items-center gap-8"
        >
          <div className="flex items-center gap-3 text-gray-body">
            <Award className="text-primary" size={24} />
            <span>Membre de l'Ordre des Experts Comptables</span>
          </div>
          <div className="flex items-center gap-3 text-gray-body">
            <GraduationCap className="text-primary" size={24} />
            <span>+10 ans d'experience</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
