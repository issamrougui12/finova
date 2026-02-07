'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Building2, Coins, FileX2, FileSearch, Calculator, BarChart3, Users, Scale, Wallet, Globe, FileText } from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Building2,
    title: 'Creation de societe',
    slug: 'creation-societe',
    description:
      'Creation de societe (SARL, SA, SAS) ou personne physique. Accompagnement complet : certificat negatif, statuts, RC, patente.',
  },
  {
    number: '02',
    icon: Calculator,
    title: 'Comptabilite & Fiscalite',
    slug: 'comptabilite-fiscalite',
    description:
      'Tenue comptable complete, declarations fiscales (TVA, IS, IR) via SIMPL. Bilan annuel et etats de synthese.',
  },
  {
    number: '03',
    icon: Wallet,
    title: 'Gestion de la Paie',
    slug: 'gestion-paie',
    description:
      'Bulletins de paie, declarations CNSS via DAMANCOM, gestion des conges, contrats de travail et conseil social.',
  },
  {
    number: '04',
    icon: Scale,
    title: 'Conseil Juridique',
    slug: 'conseil-juridique',
    description:
      'Redaction de contrats, modifications statutaires, assemblees generales, litiges commerciaux et droit des societes.',
  },
  {
    number: '05',
    icon: Coins,
    title: 'Financements & Subventions',
    slug: 'financements',
    description:
      'Montage de dossiers de credit, recherche de subventions, business plan et etudes de faisabilite financiere.',
  },
  {
    number: '06',
    icon: BarChart3,
    title: 'Audit & Conseil',
    slug: 'audit-conseil',
    description:
      'Audit comptable et fiscal, commissariat aux comptes, diagnostic financier et conseils strategiques.',
  },
  {
    number: '07',
    icon: Globe,
    title: 'Accompagnement MRE',
    slug: 'accompagnement-mre',
    description:
      'Investissements au Maroc, creation de societe a distance, gestion fiscale et patrimoniale pour les MRE.',
  },
  {
    number: '08',
    icon: FileX2,
    title: 'Dissolution & Liquidation',
    slug: 'dissolution',
    description:
      'Procedures de dissolution, liquidation amiable ou judiciaire, radiation RC et cloture fiscale.',
  },
  {
    number: '09',
    icon: FileText,
    title: 'Domiciliation',
    slug: 'domiciliation',
    description:
      'Adresse fiscale et commerciale a Tanger, reception de courrier, prestige d\'une adresse professionnelle.',
  },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="section-padding bg-primary-light">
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
            Nos Services
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Une gamme complète de services comptables et de gestion financière
            pour repondre a tous vos besoins
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-transparent hover:border-primary transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 group"
            >
              {/* Badge Number */}
              <div className="badge-number">
                {service.number}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                <service.icon
                  className="text-primary group-hover:text-white transition-colors duration-300"
                  size={24}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-dark mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-gray-body text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Link */}
              <a
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all duration-300"
              >
                En savoir plus
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
