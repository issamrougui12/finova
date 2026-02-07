'use client'

import { motion } from 'framer-motion'
import { Calendar, Play, Users, Briefcase, Zap, FileText, BarChart3, FolderOpen, Check, Calculator, Receipt, Coins } from 'lucide-react'

export default function Hero() {
  return (
    <section id="accueil" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <div className="badge mb-6 flex items-center gap-2 w-fit">
              <Briefcase size={16} />
              Cabinet Expert-Comptable
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-dark leading-tight mb-6">
              Transformez le{' '}
              <span className="gradient-text">chaos</span> de votre
              comptabilite en un systeme qui travaille pour vous
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-body mb-8 max-w-xl">
              Finova vous aide a optimiser, automatiser et structurer vos processus
              pour creer une organisation fluide, intelligente et prete a croitre.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="btn-primary">
                <Calendar size={20} />
                Prendre rendez-vous
              </a>
              <a href="#apropos" className="btn-secondary">
                <Play size={20} />
                Voir comment on travaille
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                  <Users className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-dark">+200</div>
                  <div className="text-sm text-gray-body">Clients satisfaits</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-dark">6</div>
                  <div className="text-sm text-gray-body">Services</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                  <Zap className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-dark">Expert</div>
                  <div className="text-sm text-gray-body">Equipe dediee</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-white rounded-3xl transform rotate-3"></div>

              {/* Main illustration card */}
              <div className="relative bg-white rounded-3xl p-8 shadow-card">
                {/* Workflow illustration */}
                <div className="grid grid-cols-3 gap-4">
                  {/* Chaos side */}
                  <div className="col-span-1 space-y-3">
                    <div className="bg-red-50 rounded-lg p-3 flex flex-col items-center">
                      <Receipt className="text-red-400 mb-1" size={28} />
                      <div className="text-xs text-gray-body">Factures</div>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3 flex flex-col items-center">
                      <BarChart3 className="text-orange-400 mb-1" size={28} />
                      <div className="text-xs text-gray-body">Tableaux</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-3 flex flex-col items-center">
                      <FolderOpen className="text-yellow-500 mb-1" size={28} />
                      <div className="text-xs text-gray-body">Dossiers</div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="col-span-1 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Organized side */}
                  <div className="col-span-1 space-y-3">
                    <div className="bg-primary-light rounded-lg p-3 flex flex-col items-center border-2 border-primary">
                      <Calculator className="text-primary mb-1" size={28} />
                      <div className="text-xs text-primary font-medium">Comptabilite</div>
                    </div>
                    <div className="bg-primary-light rounded-lg p-3 flex flex-col items-center border-2 border-primary">
                      <FileText className="text-primary mb-1" size={28} />
                      <div className="text-xs text-primary font-medium">Fiscalite</div>
                    </div>
                    <div className="bg-primary-light rounded-lg p-3 flex flex-col items-center border-2 border-primary">
                      <Coins className="text-primary mb-1" size={28} />
                      <div className="text-xs text-primary font-medium">Finance</div>
                    </div>
                  </div>
                </div>

                {/* Bottom stats */}
                <div className="mt-6 pt-6 border-t border-gray-border flex justify-between items-center">
                  <div className="text-center">
                    <div className="text-xl font-bold text-primary">-60%</div>
                    <div className="text-xs text-gray-body">Temps perdu</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-primary">+100%</div>
                    <div className="text-xs text-gray-body">Efficacite</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-primary">0</div>
                    <div className="text-xs text-gray-body">Stress fiscal</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
