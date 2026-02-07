import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TeamSection from '@/components/TeamSection'
import PartnersSection from '@/components/PartnersSection'
import { Target, Eye, Heart, Award, Users, TrendingUp, Building2, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'A Propos | Finova Solutions - Cabinet Comptable Tanger',
  description: 'Decouvrez Finova Solutions, votre cabinet comptable de confiance a Tanger. Plus de 10 ans d\'experience au service des entreprises marocaines.',
}

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans chaque mission, en appliquant les meilleures pratiques comptables et fiscales.',
  },
  {
    icon: Eye,
    title: 'Transparence',
    description: 'Une communication claire et honnete avec nos clients. Pas de surprises, des tarifs transparents.',
  },
  {
    icon: Heart,
    title: 'Engagement',
    description: 'Nous nous engageons a 100% pour la reussite de votre entreprise. Votre succes est notre succes.',
  },
  {
    icon: Users,
    title: 'Proximite',
    description: 'Une relation de confiance basee sur l\'ecoute et la disponibilite. Nous sommes la quand vous avez besoin.',
  },
]

const milestones = [
  { year: '2014', title: 'Creation de Finova', desc: 'Lancement du cabinet a Tanger' },
  { year: '2016', title: '+50 clients', desc: 'Croissance et elargissement des services' },
  { year: '2018', title: 'Equipe de 5 experts', desc: 'Recrutement de specialistes' },
  { year: '2020', title: 'Digitalisation', desc: 'Adoption des outils SIMPL et DAMANCOM' },
  { year: '2022', title: '+150 clients', desc: 'Expansion regionale' },
  { year: '2024', title: '+200 clients', desc: 'Leader a Tanger' },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-primary-light py-16 md:py-24">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="badge mb-4 flex items-center gap-2 w-fit">
                <Building2 size={16} />
                A Propos
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
                Votre partenaire comptable de confiance a Tanger
              </h1>
              <p className="text-xl text-gray-body">
                Depuis 2014, Finova Solutions accompagne les entreprises marocaines dans leur
                gestion comptable, fiscale et juridique. Notre mission : simplifier votre
                quotidien pour vous permettre de vous concentrer sur votre coeur de metier.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <Target className="text-white" size={28} />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-4">Notre Mission</h2>
                <p className="text-gray-body leading-relaxed">
                  Accompagner les entreprises marocaines dans toutes leurs obligations comptables,
                  fiscales et juridiques en leur offrant un service de qualite, personnalise et
                  accessible. Nous croyons que chaque entreprise, quelle que soit sa taille, merite
                  un accompagnement professionnel.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <Eye className="text-white" size={28} />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-4">Notre Vision</h2>
                <p className="text-gray-body leading-relaxed">
                  Devenir le cabinet comptable de reference a Tanger et dans le Nord du Maroc,
                  reconnu pour son expertise, sa proximite client et son engagement pour
                  l\'innovation. Nous voulons democratiser l\'acces a une comptabilite de qualite.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-primary-light">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Nos Valeurs</h2>
              <p className="text-gray-body max-w-2xl mx-auto">
                Les valeurs qui guident notre travail au quotidien
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div key={value.title} className="bg-white rounded-2xl p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                    <value.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{value.title}</h3>
                  <p className="text-gray-body text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Notre Histoire</h2>
              <p className="text-gray-body max-w-2xl mx-auto">
                Plus de 10 ans d'experience au service des entreprises
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-light" />

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex items-center gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-white rounded-xl p-6 shadow-card inline-block">
                        <div className="text-primary font-bold text-xl mb-1">{milestone.year}</div>
                        <h3 className="font-bold text-dark mb-1">{milestone.title}</h3>
                        <p className="text-gray-body text-sm">{milestone.desc}</p>
                      </div>
                    </div>

                    <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-white shadow-lg z-10" />

                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <TeamSection />

        {/* Partners */}
        <PartnersSection />

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary-dark">
          <div className="container-custom text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Rejoignez nos +200 clients satisfaits
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Decouvrez comment Finova peut transformer la gestion de votre entreprise.
            </p>
            <a href="/#contact" className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
              Prendre rendez-vous
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
