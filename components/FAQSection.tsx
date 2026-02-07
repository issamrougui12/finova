'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'Quels sont les documents necessaires pour creer une societe au Maroc ?',
    answer: 'Pour creer une societe au Maroc, vous aurez besoin de : CIN ou passeport des associes, certificat negatif (nom de la societe), statuts de la societe, PV de l\'assemblee constitutive, declaration de souscription et de versement, et attestation de domiciliation. Finova vous accompagne dans la preparation de tous ces documents.',
  },
  {
    question: 'Quelles sont les declarations fiscales obligatoires au Maroc ?',
    answer: 'Les principales declarations fiscales au Maroc sont : la TVA (mensuelle ou trimestrielle), l\'IS (Impot sur les Societes - annuel avec acomptes trimestriels), l\'IR (Impot sur le Revenu), la declaration des salaires, et les declarations CNSS/DAMANCOM. Nous gerons toutes ces declarations pour vous via les plateformes SIMPL et DAMANCOM.',
  },
  {
    question: 'Combien coute les services d\'un cabinet comptable ?',
    answer: 'Nos tarifs varient selon la taille de votre entreprise et le volume d\'operations. Pour une PME, comptez entre 2 000 et 8 000 DH/mois pour une prestation complete (comptabilite, declarations, conseil). Nous proposons une premiere consultation gratuite pour evaluer vos besoins.',
  },
  {
    question: 'Quelle est la difference entre un expert-comptable et un comptable ?',
    answer: 'L\'expert-comptable est diplome et inscrit a l\'Ordre des Experts Comptables. Il peut certifier les comptes, realiser des audits legaux et representer ses clients devant l\'administration fiscale. Le comptable realise la tenue des comptes au quotidien. Finova combine les deux expertises.',
  },
  {
    question: 'Comment fonctionne la TVA au Maroc ?',
    answer: 'La TVA au Maroc a plusieurs taux : 20% (taux normal), 14%, 10% et 7% selon les produits/services. Les entreprises collectent la TVA sur leurs ventes et deduisent celle payee sur leurs achats. La declaration se fait mensuellement (CA > 1M DH) ou trimestriellement via SIMPL.',
  },
  {
    question: 'Pouvez-vous accompagner les MRE dans leurs investissements au Maroc ?',
    answer: 'Oui, nous accompagnons les Marocains Residant a l\'Etranger dans la creation de societes, l\'investissement immobilier, les declarations fiscales et la gestion de leur patrimoine au Maroc. Nous connaissons les conventions fiscales internationales et les avantages specifiques aux MRE.',
  },
  {
    question: 'Qu\'est-ce que le regime de l\'auto-entrepreneur au Maroc ?',
    answer: 'Le statut d\'auto-entrepreneur permet de demarrer une activite avec des formalites simplifiees. Plafond CA : 500 000 DH (services) ou 1 000 000 DH (commerce). Imposition forfaitaire : 1% (commerce) ou 2% (services). Inscription simple via le portail ae.gov.ma.',
  },
  {
    question: 'Quels sont les delais pour creer une entreprise au Maroc ?',
    answer: 'Avec Finova, la creation d\'une SARL peut se faire en 5-7 jours ouvrables : obtention du certificat negatif (1-2 jours), redaction des statuts (1 jour), depot au CRI et immatriculation (3-4 jours). Nous accelerons le processus grace a notre experience.',
  },
]

export default function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-white">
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
            <HelpCircle size={16} />
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Questions Frequentes
          </h2>
          <p className="text-lg text-gray-body max-w-2xl mx-auto">
            Retrouvez les reponses aux questions les plus posees sur la comptabilite
            et la fiscalite au Maroc
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
              className="border border-gray-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-dark pr-4">{faq.question}</span>
                <ChevronDown
                  className={`flex-shrink-0 text-primary transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-5 pt-0 text-gray-body leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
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
          <p className="text-gray-body mb-4">Vous avez d'autres questions ?</p>
          <a href="#contact" className="btn-primary">
            Contactez-nous
          </a>
        </motion.div>
      </div>
    </section>
  )
}
