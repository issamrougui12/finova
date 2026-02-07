import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FileText, Download, Calendar, Clock, ArrowRight, BookOpen, Calculator, Scale, Building2, Coins } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Ressources & Guides | Finova Solutions - Cabinet Comptable Tanger',
  description: 'Guides pratiques, articles et ressources sur la comptabilite, la fiscalite et la creation d\'entreprise au Maroc.',
}

const guides = [
  {
    icon: Building2,
    title: 'Guide complet : Creer sa societe au Maroc',
    description: 'Tout ce que vous devez savoir pour creer votre SARL, SA ou SAS au Maroc. Etapes, documents, couts et delais.',
    category: 'Creation',
    readTime: '15 min',
    downloadable: true,
  },
  {
    icon: Calculator,
    title: 'Calendrier fiscal 2024 au Maroc',
    description: 'Toutes les echeances fiscales de l\'annee : TVA, IS, IR, declarations CNSS. Ne manquez plus aucune date.',
    category: 'Fiscalite',
    readTime: '5 min',
    downloadable: true,
  },
  {
    icon: Coins,
    title: 'Comprendre la TVA au Maroc',
    description: 'Les differents taux, les exonerations, la declaration et le remboursement de TVA expliques simplement.',
    category: 'Fiscalite',
    readTime: '10 min',
    downloadable: false,
  },
  {
    icon: Scale,
    title: 'Le statut d\'auto-entrepreneur au Maroc',
    description: 'Avantages, inconvenients, plafonds et obligations du statut d\'auto-entrepreneur marocain.',
    category: 'Creation',
    readTime: '8 min',
    downloadable: false,
  },
  {
    icon: FileText,
    title: 'Declarations CNSS : Guide pratique',
    description: 'Comment declarer vos salaries sur DAMANCOM, calculer les cotisations et gerer les conges.',
    category: 'Social',
    readTime: '12 min',
    downloadable: true,
  },
  {
    icon: BookOpen,
    title: 'Les obligations comptables des SARL',
    description: 'Tenue des livres, bilan annuel, assemblee generale : toutes les obligations legales.',
    category: 'Comptabilite',
    readTime: '10 min',
    downloadable: false,
  },
]

const articles = [
  {
    title: 'Loi de Finances 2024 : Les nouveautes fiscales',
    excerpt: 'Decouvrez les principales mesures de la loi de finances 2024 et leur impact sur votre entreprise.',
    date: 'Janvier 2024',
    category: 'Actualite',
  },
  {
    title: 'Comment optimiser legalement sa fiscalite ?',
    excerpt: 'Les strategies d\'optimisation fiscale conformes a la legislation marocaine pour reduire vos impots.',
    date: 'Decembre 2023',
    category: 'Conseil',
  },
  {
    title: 'SIMPL : Guide d\'utilisation complet',
    excerpt: 'Tutoriel pas a pas pour utiliser la plateforme SIMPL de la DGI et faire vos teledeclarations.',
    date: 'Novembre 2023',
    category: 'Tutoriel',
  },
  {
    title: 'MRE : Comment investir au Maroc ?',
    excerpt: 'Les opportunites d\'investissement et les avantages fiscaux pour les Marocains de l\'etranger.',
    date: 'Octobre 2023',
    category: 'Conseil',
  },
]

const categoryColors: Record<string, string> = {
  'Creation': 'bg-blue-100 text-blue-600',
  'Fiscalite': 'bg-green-100 text-green-600',
  'Social': 'bg-purple-100 text-purple-600',
  'Comptabilite': 'bg-orange-100 text-orange-600',
  'Actualite': 'bg-red-100 text-red-600',
  'Conseil': 'bg-primary-light text-primary',
  'Tutoriel': 'bg-yellow-100 text-yellow-600',
}

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-primary-light py-16 md:py-24">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="badge mb-4 flex items-center gap-2 w-fit">
                <BookOpen size={16} />
                Ressources
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
                Guides & Ressources
              </h1>
              <p className="text-xl text-gray-body">
                Des guides pratiques et des articles pour comprendre la comptabilite,
                la fiscalite et la creation d'entreprise au Maroc.
              </p>
            </div>
          </div>
        </section>

        {/* Guides */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8">
              Guides Pratiques
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center">
                      <guide.icon className="text-primary" size={24} />
                    </div>
                    {guide.downloadable && (
                      <button className="flex items-center gap-1 text-primary text-sm font-medium hover:underline">
                        <Download size={16} />
                        PDF
                      </button>
                    )}
                  </div>

                  <span className={`inline-block text-xs px-2 py-1 rounded-full mb-3 ${categoryColors[guide.category]}`}>
                    {guide.category}
                  </span>

                  <h3 className="text-lg font-bold text-dark mb-2">{guide.title}</h3>
                  <p className="text-gray-body text-sm mb-4">{guide.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-light text-sm flex items-center gap-1">
                      <Clock size={14} />
                      {guide.readTime}
                    </span>
                    <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      Lire
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Articles */}
        <section className="py-16 bg-primary-light">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8">
              Articles Recents
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {articles.map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 flex gap-6 hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[article.category]}`}>
                        {article.category}
                      </span>
                      <span className="text-gray-light text-sm flex items-center gap-1">
                        <Calendar size={14} />
                        {article.date}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-dark mb-2">{article.title}</h3>
                    <p className="text-gray-body text-sm mb-4">{article.excerpt}</p>

                    <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      Lire l'article
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16">
          <div className="container-custom">
            <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Restez informe
              </h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                Recevez nos actualites fiscales et nos conseils directement dans votre boite mail.
              </p>

              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 outline-none"
                />
                <button
                  type="submit"
                  className="bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  S'inscrire
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary-light">
          <div className="container-custom text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
              Besoin d'un accompagnement personnalise ?
            </h2>
            <p className="text-gray-body mb-8 max-w-xl mx-auto">
              Nos experts sont la pour repondre a vos questions et vous accompagner.
            </p>
            <a href="/#contact" className="btn-primary">
              Contactez-nous
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
