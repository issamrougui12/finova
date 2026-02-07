import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, Phone, Calendar, Building2, Calculator, Wallet, Scale, Coins, BarChart3, Globe, FileX2, FileText } from 'lucide-react'

const services = {
  'creation-societe': {
    title: 'Creation de Societe',
    subtitle: 'Lancez votre entreprise au Maroc en toute serenite',
    icon: Building2,
    description: 'Finova vous accompagne dans toutes les etapes de creation de votre societe au Maroc. Que vous souhaitiez creer une SARL, SA, SAS ou vous installer en tant que personne physique, nous gerons toutes les formalites administratives.',
    features: [
      'Obtention du certificat negatif (nom de societe)',
      'Redaction des statuts sur mesure',
      'Constitution du dossier complet',
      'Immatriculation au Registre de Commerce',
      'Obtention de la patente et IF',
      'Ouverture du compte bancaire professionnel',
      'Affiliation CNSS',
      'Declaration d\'existence fiscale',
    ],
    process: [
      { step: 1, title: 'Consultation initiale', desc: 'Analyse de votre projet et choix de la forme juridique adaptee' },
      { step: 2, title: 'Preparation des documents', desc: 'Collecte des pieces et redaction des statuts' },
      { step: 3, title: 'Depot et immatriculation', desc: 'Depot au CRI et obtention du RC' },
      { step: 4, title: 'Finalisation', desc: 'Patente, IF, CNSS et compte bancaire' },
    ],
    pricing: 'A partir de 3 500 DH',
    duration: '5-7 jours ouvrables',
    faq: [
      { q: 'Quel capital minimum pour une SARL ?', a: 'Le capital minimum pour une SARL au Maroc est de 1 DH symbolique, mais nous recommandons un capital adapte a votre activite.' },
      { q: 'Puis-je creer une societe a distance ?', a: 'Oui, Finova peut gerer toute la procedure a distance. Ideal pour les MRE et investisseurs etrangers.' },
      { q: 'Quels documents dois-je fournir ?', a: 'CIN ou passeport, justificatif de domicile, et attestation de domiciliation de la societe.' },
    ],
  },
  'comptabilite-fiscalite': {
    title: 'Comptabilite & Fiscalite',
    subtitle: 'Une comptabilite rigoureuse, une fiscalite optimisee',
    icon: Calculator,
    description: 'Confiez votre comptabilite a nos experts. Nous assurons la tenue de vos comptes, la preparation de vos declarations fiscales et l\'etablissement de vos etats financiers dans le respect des normes marocaines.',
    features: [
      'Tenue comptable complete (saisie, lettrage, rapprochement)',
      'Declarations TVA mensuelles ou trimestrielles via SIMPL',
      'Declarations IS et acomptes provisionnels',
      'Declaration IR et revenus fonciers',
      'Etablissement du bilan et compte de resultat',
      'Liasse fiscale annuelle',
      'Optimisation fiscale legale',
      'Conseil et accompagnement permanent',
    ],
    process: [
      { step: 1, title: 'Analyse initiale', desc: 'Audit de votre situation comptable actuelle' },
      { step: 2, title: 'Mise en place', desc: 'Organisation du flux documentaire et outils' },
      { step: 3, title: 'Suivi mensuel', desc: 'Tenue des comptes et declarations' },
      { step: 4, title: 'Cloture annuelle', desc: 'Bilan, liasse fiscale et conseil' },
    ],
    pricing: 'A partir de 2 000 DH/mois',
    duration: 'Accompagnement continu',
    faq: [
      { q: 'Quand dois-je declarer la TVA ?', a: 'Mensuellement si votre CA depasse 1 million DH, trimestriellement en dessous.' },
      { q: 'Qu\'est-ce que SIMPL ?', a: 'SIMPL est le portail de teledeclaration de la DGI pour les declarations fiscales en ligne.' },
      { q: 'Pouvez-vous reprendre une comptabilite en cours d\'annee ?', a: 'Oui, nous pouvons reprendre votre comptabilite a tout moment avec une mise a jour des ecritures.' },
    ],
  },
  'gestion-paie': {
    title: 'Gestion de la Paie',
    subtitle: 'Simplifiez la gestion de vos salaries',
    icon: Wallet,
    description: 'Externalisez la gestion de votre paie et concentrez-vous sur votre coeur de metier. Nous gerons les bulletins de paie, les declarations sociales et le conseil en droit du travail.',
    features: [
      'Elaboration des bulletins de paie',
      'Declarations CNSS via DAMANCOM',
      'Gestion des conges et absences',
      'Contrats de travail et avenants',
      'Calcul des indemnites (licenciement, depart)',
      'Conseil en droit social marocain',
      'Gestion des fins de contrat',
      'Reporting RH et tableaux de bord',
    ],
    process: [
      { step: 1, title: 'Audit social', desc: 'Analyse de vos pratiques actuelles' },
      { step: 2, title: 'Parametrage', desc: 'Configuration selon votre convention collective' },
      { step: 3, title: 'Production mensuelle', desc: 'Bulletins et declarations' },
      { step: 4, title: 'Conseil continu', desc: 'Accompagnement sur les questions RH' },
    ],
    pricing: 'A partir de 100 DH/salarie/mois',
    duration: 'Accompagnement continu',
    faq: [
      { q: 'Qu\'est-ce que DAMANCOM ?', a: 'DAMANCOM est la plateforme de la CNSS pour les declarations sociales en ligne.' },
      { q: 'Gerez-vous les contentieux prud\'homaux ?', a: 'Nous vous conseillons et pouvons vous orienter vers des avocats specialises si necessaire.' },
      { q: 'Quand sont dues les cotisations CNSS ?', a: 'Les declarations CNSS sont mensuelles, avant le 10 du mois suivant.' },
    ],
  },
  'conseil-juridique': {
    title: 'Conseil Juridique',
    subtitle: 'Securisez vos operations juridiques',
    icon: Scale,
    description: 'Notre equipe vous accompagne dans tous les aspects juridiques de votre entreprise : droit des societes, contrats commerciaux, modifications statutaires et resolution de litiges.',
    features: [
      'Redaction et revision de contrats',
      'Modifications statutaires (siege, capital, gerance)',
      'Assemblees Generales (PV, convocations)',
      'Cession de parts sociales',
      'Transformation de forme juridique',
      'Conseil en droit des affaires',
      'Resolution amiable de litiges',
      'Accompagnement cooperatives',
    ],
    process: [
      { step: 1, title: 'Consultation', desc: 'Analyse de votre problematique juridique' },
      { step: 2, title: 'Conseil', desc: 'Recommandations et options possibles' },
      { step: 3, title: 'Redaction', desc: 'Preparation des actes juridiques' },
      { step: 4, title: 'Formalites', desc: 'Depot et enregistrement' },
    ],
    pricing: 'Sur devis',
    duration: 'Selon la prestation',
    faq: [
      { q: 'Puis-je changer le siege social de ma societe ?', a: 'Oui, cela necessite une modification des statuts et une publication legale.' },
      { q: 'Comment ceder mes parts sociales ?', a: 'La cession necessite l\'accord des associes, un acte de cession et l\'enregistrement fiscal.' },
      { q: 'Accompagnez-vous les cooperatives ?', a: 'Oui, nous avons une expertise specifique pour les cooperatives agricoles et artisanales.' },
    ],
  },
  'financements': {
    title: 'Financements & Subventions',
    subtitle: 'Trouvez les financements pour vos projets',
    icon: Coins,
    description: 'Finova vous aide a obtenir les financements necessaires a votre developpement : montage de dossiers bancaires, recherche de subventions et elaboration de business plans.',
    features: [
      'Elaboration de business plans',
      'Montage de dossiers de credit bancaire',
      'Recherche de subventions (Maroc PME, Intelaka)',
      'Etudes de faisabilite financiere',
      'Previsions financieres sur 3-5 ans',
      'Accompagnement aux levees de fonds',
      'Relations avec les banques',
      'Suivi post-financement',
    ],
    process: [
      { step: 1, title: 'Diagnostic', desc: 'Evaluation de vos besoins financiers' },
      { step: 2, title: 'Business Plan', desc: 'Elaboration du dossier complet' },
      { step: 3, title: 'Recherche', desc: 'Identification des financements adaptes' },
      { step: 4, title: 'Accompagnement', desc: 'Negociation et suivi du dossier' },
    ],
    pricing: 'A partir de 5 000 DH',
    duration: '2-4 semaines',
    faq: [
      { q: 'Qu\'est-ce que le programme Intelaka ?', a: 'Intelaka est un programme de credits garantis pour les jeunes entrepreneurs et les auto-entrepreneurs.' },
      { q: 'Quelles subventions existent pour les PME ?', a: 'Maroc PME propose des programmes comme Istitmar, Mouwakaba, et des aides sectorielles.' },
      { q: 'Combien puis-je emprunter ?', a: 'Cela depend de votre projet, votre apport et votre capacite de remboursement.' },
    ],
  },
  'audit-conseil': {
    title: 'Audit & Conseil',
    subtitle: 'Pilotez votre entreprise avec clarte',
    icon: BarChart3,
    description: 'Beneficiez d\'un regard expert sur votre entreprise. Nos missions d\'audit et de conseil vous permettent d\'identifier les opportunites d\'amelioration et de prendre les bonnes decisions.',
    features: [
      'Audit comptable et financier',
      'Audit fiscal (due diligence)',
      'Commissariat aux comptes',
      'Diagnostic financier',
      'Conseil en organisation',
      'Tableaux de bord et KPIs',
      'Accompagnement a la transmission',
      'Evaluation d\'entreprise',
    ],
    process: [
      { step: 1, title: 'Cadrage', desc: 'Definition du perimetre et objectifs' },
      { step: 2, title: 'Travaux', desc: 'Collecte et analyse des donnees' },
      { step: 3, title: 'Synthese', desc: 'Rapport et recommandations' },
      { step: 4, title: 'Suivi', desc: 'Accompagnement dans la mise en oeuvre' },
    ],
    pricing: 'Sur devis',
    duration: 'Selon le perimetre',
    faq: [
      { q: 'Quelle difference entre audit et commissariat aux comptes ?', a: 'Le commissariat aux comptes est une mission legale obligatoire pour certaines societes, l\'audit est contractuel.' },
      { q: 'Quand un commissaire aux comptes est-il obligatoire ?', a: 'Pour les SA, et pour les SARL depassant certains seuils (CA > 50M DH ou effectif > 50).' },
      { q: 'Pouvez-vous evaluer mon entreprise pour une cession ?', a: 'Oui, nous realisons des evaluations selon plusieurs methodes (DCF, multiples, patrimoniale).' },
    ],
  },
  'accompagnement-mre': {
    title: 'Accompagnement MRE',
    subtitle: 'Investissez au Maroc depuis l\'etranger',
    icon: Globe,
    description: 'Vous etes Marocain Residant a l\'Etranger et souhaitez investir au Maroc ? Finova vous accompagne a distance dans tous vos projets : creation de societe, investissement immobilier, gestion fiscale.',
    features: [
      'Creation de societe a distance',
      'Gestion comptable a distance',
      'Declarations fiscales (IR, revenus fonciers)',
      'Conseil en investissement immobilier',
      'Conventions fiscales internationales',
      'Gestion de patrimoine au Maroc',
      'Rapatriement de devises',
      'Procurations et formalites consulaires',
    ],
    process: [
      { step: 1, title: 'Echange initial', desc: 'Visio pour comprendre votre projet' },
      { step: 2, title: 'Conseil', desc: 'Recommandations adaptees a votre situation' },
      { step: 3, title: 'Execution', desc: 'Gestion des formalites au Maroc' },
      { step: 4, title: 'Suivi', desc: 'Reporting regulier et accompagnement' },
    ],
    pricing: 'Sur devis',
    duration: 'Selon les besoins',
    faq: [
      { q: 'Puis-je creer une societe sans me deplacer ?', a: 'Oui, avec une procuration legalisee au consulat, nous gerons tout a distance.' },
      { q: 'Comment declarer mes revenus fonciers marocains ?', a: 'Les revenus fonciers sont soumis a l\'IR au Maroc. Nous gerons les declarations pour vous.' },
      { q: 'Existe-t-il des avantages fiscaux pour les MRE ?', a: 'Certains investissements beneficient d\'exonerations. Nous analysons votre situation.' },
    ],
  },
  'dissolution': {
    title: 'Dissolution & Liquidation',
    subtitle: 'Fermez votre societe en toute legalite',
    icon: FileX2,
    description: 'Besoin de fermer votre societe ? Finova vous accompagne dans toutes les etapes de dissolution et liquidation, qu\'elle soit amiable ou judiciaire.',
    features: [
      'Dissolution amiable',
      'Liquidation de societe',
      'Nomination du liquidateur',
      'Apurement du passif',
      'Cloture des comptes',
      'Radiation du RC',
      'Cloture fiscale et sociale',
      'Conseil en restructuration',
    ],
    process: [
      { step: 1, title: 'AG de dissolution', desc: 'Decision des associes et nomination du liquidateur' },
      { step: 2, title: 'Liquidation', desc: 'Realisation de l\'actif et paiement des dettes' },
      { step: 3, title: 'Cloture', desc: 'AG de cloture et approbation des comptes' },
      { step: 4, title: 'Radiation', desc: 'Radiation RC, IF, CNSS' },
    ],
    pricing: 'A partir de 4 000 DH',
    duration: '2-6 mois',
    faq: [
      { q: 'Quelle difference entre dissolution et liquidation ?', a: 'La dissolution est la decision de fermer, la liquidation est le processus de regularisation.' },
      { q: 'Puis-je dissoudre une societe avec des dettes ?', a: 'Oui, mais les dettes doivent etre apurees pendant la liquidation.' },
      { q: 'Combien de temps dure une dissolution ?', a: 'Entre 2 et 6 mois selon la complexite et les formalites a accomplir.' },
    ],
  },
  'domiciliation': {
    title: 'Domiciliation',
    subtitle: 'Une adresse professionnelle a Tanger',
    icon: FileText,
    description: 'Beneficiez d\'une adresse commerciale et fiscale prestigieuse a Tanger pour votre societe. Service ideal pour les entrepreneurs a distance et les societes en creation.',
    features: [
      'Adresse fiscale et commerciale',
      'Reception et gestion du courrier',
      'Attestation de domiciliation',
      'Mise a disposition de salles de reunion',
      'Accueil telephonique (option)',
      'Adresse pour le Registre de Commerce',
      'Prestige d\'une adresse professionnelle',
      'Flexibilite et economies',
    ],
    process: [
      { step: 1, title: 'Choix de l\'adresse', desc: 'Selection de l\'adresse adaptee' },
      { step: 2, title: 'Contrat', desc: 'Signature du contrat de domiciliation' },
      { step: 3, title: 'Attestation', desc: 'Delivrance de l\'attestation officielle' },
      { step: 4, title: 'Services', desc: 'Gestion du courrier et services associes' },
    ],
    pricing: 'A partir de 500 DH/mois',
    duration: 'Contrat annuel renouvelable',
    faq: [
      { q: 'La domiciliation est-elle legale au Maroc ?', a: 'Oui, la domiciliation commerciale est encadree par la loi marocaine.' },
      { q: 'Puis-je utiliser l\'adresse pour le RC ?', a: 'Oui, l\'adresse de domiciliation est valable pour l\'immatriculation au RC.' },
      { q: 'Que se passe-t-il avec mon courrier ?', a: 'Nous le receptionnons, le scannons et vous l\'envoyons par email.' },
    ],
  },
}

type ServiceKey = keyof typeof services

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = services[params.slug as ServiceKey]
  if (!service) return { title: 'Service non trouve' }

  return {
    title: `${service.title} | Finova Solutions - Cabinet Comptable Tanger`,
    description: service.description,
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services[params.slug as ServiceKey]

  if (!service) {
    notFound()
  }

  const Icon = service.icon

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="bg-primary-light py-16 md:py-24">
        <div className="container-custom">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-primary font-medium mb-6 hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Retour aux services
          </Link>

          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
              <Icon className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-gray-body max-w-2xl">
                {service.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-dark mb-4">Presentation</h2>
              <p className="text-gray-body leading-relaxed text-lg mb-8">
                {service.description}
              </p>

              <h3 className="text-xl font-bold text-dark mb-4">Ce que nous proposons</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                    <span className="text-gray-body">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-primary-light rounded-2xl p-6 sticky top-28">
                <h3 className="text-lg font-bold text-dark mb-4">Informations</h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <div className="text-sm text-gray-body">Tarif indicatif</div>
                    <div className="text-xl font-bold text-primary">{service.pricing}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-body">Delai</div>
                    <div className="font-semibold text-dark">{service.duration}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <a href="/#contact" className="btn-primary w-full justify-center">
                    <Calendar size={18} />
                    Demander un devis
                  </a>
                  <a href="tel:+212668035201" className="btn-secondary w-full justify-center">
                    <Phone size={18} />
                    06 68 03 52 01
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-dark mb-8 text-center">Notre processus</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold text-dark mb-2">{step.title}</h3>
                <p className="text-gray-body text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-primary-light">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-dark mb-8 text-center">Questions frequentes</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {service.faq.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-dark mb-2">{item.q}</h3>
                <p className="text-gray-body">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Besoin de ce service ?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Contactez-nous pour discuter de votre projet et obtenir un devis personnalise.
          </p>
          <a href="/#contact" className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
            <Calendar size={20} />
            Prendre rendez-vous
          </a>
        </div>
      </section>
    </main>
  )
}
