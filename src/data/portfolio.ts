export type NavLink = { id: string; label: string }

export type SocialLink = {
  id: string
  label: string
  href: string
  icon: 'linkedin' | 'github'
}

export type LinkAction = {
  id: string
  label: string
  href: string
  external?: boolean
  variant: 'primary' | 'secondary' | 'text'
}

export type Expertise = {
  id: 'procurement' | 'engineering'
  eyebrow: string
  title: string
  description: string
  capabilities: string[]
}

export type CaseStudy = {
  id: string
  pillar: Expertise['id']
  eyebrow: string
  title: string
  summary: string
  challenge: string
  approach: string[]
  proofs: string[]
  tags: string[]
  links: LinkAction[]
}

export type Project = {
  id: string
  title: string
  type: 'personal' | 'academic'
  summary: string
  features: string[]
  tags: string[]
  demo?: string
  repo?: string
  description?: string
  href?: string
  projectImg?: string
  projectImageAlt?: string
  projectImageWidth?: number
  projectImageHeight?: number
  projectImagePosition?: string
  videoCaption?: string
  brief?: { href: string; label: string }
  featured?: boolean
}

export type JourneyItem = {
  id: string
  kind: 'experience' | 'education'
  current?: boolean
  role: string
  organization: string
  period: string
  summary: string
  highlights: string[]
  logo?: string
}

export type Experience = {
  id: string
  role: string
  company: string
  companyImg: string
  period: string
  description: string
  achievements: string[]
}

export type SkillGroup = { id: string; title: string; items: string[] }

export const navLinks: NavLink[] = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'contact', label: 'Contact' }
]

export const heroContent = {
  eyebrow: 'Achats IT × Ingénierie logicielle',
  title: 'Acheteur IT issu du développement logiciel.',
  description: 'Après deux ans chez Capgemini Engineering, j’ai rejoint les achats IT de La Poste en alternance. Je suis disponible dès maintenant pour un CDI en achats IT ou en conseil en transformation des achats.',
  photoUrl: '/photo-pro.png',
  photoAlt: 'Portrait professionnel d’Ilyass Bouissa',
  actions: [
    { id: 'work', label: 'Voir les réalisations', href: '#realisations', variant: 'primary' },
    { id: 'cv', label: 'Télécharger le CV', href: '/docs/CV_Ilyass_achat.pdf', external: true, variant: 'secondary' },
    { id: 'contact', label: 'Me contacter', href: '#contact', variant: 'text' }
  ] satisfies LinkAction[],
  badge: 'Achats IT × Ingénierie logicielle',
  photoCaption: 'Ilyass Bouissa · Master MIAGE et Mastère Spécialisé Achats',
  ctaPrimary: { label: 'Voir les réalisations', href: '#realisations' },
  ctaSecondary: { label: 'Télécharger le CV', href: '/docs/CV_Ilyass_achat.pdf' },
  highlights: [
    { value: 'Analyse des offres', label: 'Achats IT', description: 'Consultations, analyse et négociation' },
    { value: 'Développement full stack', label: 'Logiciel', description: 'Produits, données et déploiement' }
  ]
}

export const expertise: Expertise[] = [
  {
    id: 'procurement', eyebrow: '01 · Achats IT', title: 'Comment comparer des offres logicielles ?',
    description: 'Avec les utilisateurs et la DSI, je précise les fonctions attendues et les contraintes d’intégration. Ces critères servent ensuite à comparer les propositions des fournisseurs et leur coût total.',
    capabilities: ['Appels d’offres & sourcing', 'Analyse technico-économique & TCO', 'Négociation & contractualisation', 'Veille marché, IoT & logiciels']
  },
  {
    id: 'engineering', eyebrow: '02 · Ingénierie logicielle', title: 'Comment traduire une règle métier en code ?',
    description: 'Pour la boucherie familiale, j’ai conçu les écrans de réservation et de préparation. Des tests vérifient par exemple qu’un retrait ne déduit pas deux fois un article du stock.',
    capabilities: ['Conception full stack', 'Architecture & données', 'Cloud, Docker & CI/CD', 'Produit, exploitation & coûts']
  }
]

export const bMarket = {
  id: 'bmarket',
  title: 'B Market',
  href: 'https://bmarket.fr',
  repo: 'https://github.com/bouissai/b-market',
  demo: 'https://youtu.be/ghMOPZ7zMuY',
  brief: '/projects/bmarket/fiche-projet.pdf',
  tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'GitHub Actions'],
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'softpos-iot', pillar: 'procurement', eyebrow: 'Achats IT · La Poste Groupe',
    title: 'Choisir une solution de paiement mobile pour plusieurs entités de La Poste.',
    summary: 'Avec ma tutrice, j’ai copiloté un appel d’offres européen pour une solution SoftPOS permettant d’accepter un paiement par carte sur un smartphone.',
    challenge: 'Comparer des offres complexes sans perdre de vue la sécurité, l’usage métier, le coût global et la capacité de déploiement.',
    approach: ['Recueil et formalisation du besoin', 'Critères techniques, RSE et conformité', 'Grille d’analyse technico-économique', 'Sourcing, négociation et contractualisation'],
    proofs: ['Besoins des métiers et des DSI réunis dans un même cahier des charges', 'Critères de sécurité des paiements PCI DSS', 'Grille de comparaison technique, économique et RSE'],
    tags: ['Appels d’offres', 'TCO', 'IoT', 'Sécurité', 'Négociation'], links: []
  },
  {
    id: 'b-market', pillar: 'engineering', eyebrow: 'B Market · Projet personnel',
    title: 'Un seul stock de rôtisserie pour le site, le téléphone et le comptoir.',
    summary: 'Pour la boucherie familiale à Fontaine, j’ai conçu un site de réservation et une interface de préparation. L’équipe y retrouve les demandes en ligne, les appels et les ventes au comptoir.',
    challenge: 'Comment éviter de compter deux fois le même poulet, à la réservation puis au retrait ?',
    approach: ['Déduire les quantités à la réservation', 'Enregistrer la remise sans nouveau décompte', 'Tester le calcul du stock disponible'],
    proofs: [
      'Sur 14 poulets, 2 réservés par téléphone et 1 vendu au comptoir laissent 11 disponibles. Après retrait des 2 réservés, il en reste toujours 11.',
      'En cas de rupture partielle, la préparation s’arrête. Le client peut accepter le panier révisé ou annuler sa réservation.',
      'Le prix affiché en ligne est une estimation. Le client règle en magasin après la pesée.',
    ],
    tags: bMarket.tags,
    links: [
      { id: 'demo', label: 'Voir la démo', href: `#${bMarket.id}`, variant: 'primary' },
      { id: 'brief', label: 'Fiche projet (PDF)', href: bMarket.brief, external: true, variant: 'text' },
      { id: 'live', label: 'Site de la boutique', href: bMarket.href, external: true, variant: 'text' },
      { id: 'repo', label: 'Code source', href: bMarket.repo, external: true, variant: 'text' }
    ]
  }
]

export const dealHeartsDemo = 'https://youtu.be/OTfgUr9btaQ'

export const projects: Project[] = [
  {
    id: bMarket.id, type: 'personal', title: bMarket.title, featured: true,
    summary: 'J’ai repensé le parcours mobile de la boucherie familiale. À partir d’une recette, le client ajoute les ingrédients au panier et estime son budget avant le retrait en boutique.',
    features: [
      'Quantités proposées par tranches de 250 g pour les produits au kilo',
      'Stock de rôtisserie visible en ligne et sur l’écran en vitrine',
      'Tests et déploiement de l’image Docker sur un VPS avec GitHub Actions',
    ],
    tags: bMarket.tags, href: bMarket.href, repo: bMarket.repo, demo: bMarket.demo,
    videoCaption: 'Démo sans son · 32 s. De la recette au panier, découvrez le prix estimé, la demande d’accord en cas de rupture et le stock affiché en vitrine.',
    brief: { href: bMarket.brief, label: 'Fiche projet (PDF)' },
  },
  { id: 'mts', type: 'academic', title: 'MTS', summary: 'Application conçue pour une entreprise de transport. Elle suit la rémunération des chauffeurs, archive les bons de livraison et gère les sociétés clientes. Elle facilite la recherche d’un bon et de ses détails pour traiter les incidents.', features: ['Gestion chauffeurs, clients et paiements', 'Recherche et archivage des bons de livraison', 'Export Excel'], tags: ['Spring Boot', 'Angular', 'PostgreSQL'], demo: 'https://www.youtube.com/watch?v=TurXDLKvCBU' },
  {
    id: 'deal-hearts', type: 'personal', title: 'Deal Hearts',
    summary: 'Pourquoi renouveler 120 abonnements pour 80 utilisateurs ? Dans ce jeu mobile, le joueur mène l’enquête, négocie avec le fournisseur et mesure le coût de ses choix sur trois ans.',
    features: [
      'Six missions d’achats IT dans cinq villes',
      'Des rencontres qui ouvrent de nouvelles destinations',
      'Jeu hors ligne avec sauvegarde locale',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zod'], demo: dealHeartsDemo,
    videoCaption: 'Démo sans son · 32 s. Deux missions en pixel art à Lyon et Dublin, puis le duel Festival Minuit.',
  },
  { id: 'monkey-quest', type: 'academic', title: 'MonkeyQuest', summary: 'Application de défis urbains à Grenoble, pensée autour de la découverte et de l’interaction locale.', features: ['Carte interactive', 'Authentification & profils', 'Géolocalisation et visites'], tags: ['Spring Boot', 'Angular', 'Heroku'], demo: 'https://www.youtube.com/watch?v=t_VteTAYGzc' }
]

export const journey: JourneyItem[] = [
  { id: 'laposte', kind: 'experience', role: 'Acheteur IT/OT · alternance', organization: 'La Poste Groupe · ITL', period: 'Sept. 2025 à nov. 2026', summary: 'Achats de logiciels, prestations IT et solutions IoT pour les activités Industrie, Technologie & Logistique.', highlights: ['Pilotage de consultations et d’analyses technico-économiques', 'Sourcing, négociation et contractualisation'], logo: '/logo/laposte.jpg' },
  { id: 'capgemini', kind: 'experience', role: 'Ingénieur logiciel et chef de projet · alternance', organization: 'Capgemini Engineering', period: 'Sept. 2022 à sept. 2024', summary: 'Pour le simulateur aérodynamique INSIDE, j’ai recueilli les besoins des ingénieurs et développé une interface Angular reliée à un service Python.', highlights: ['Spring Boot, Angular, Python et PostgreSQL', 'Déploiements Docker et Kubernetes'], logo: '/logo/capgemini.jpeg' },
  { id: 'rakuten', kind: 'experience', role: 'Software Engineer · stage', organization: 'Rakuten Advertising', period: 'Mai 2022 à août 2022', summary: 'Développement d’un pipeline publicitaire interne et déploiement sur GCP.', highlights: ['Service Java/Spring et endpoint REST', 'Docker, Kubernetes et GCP'], logo: '/logo/rakuten.webp' },
  { id: 'gem', kind: 'education', role: 'Mastère Spécialisé Achats', organization: 'Grenoble École de Management', period: 'Sept. 2025 à sept. 2026', summary: 'Processus achats, contractualisation, négociation, TCO et gestion des risques fournisseurs.', highlights: ['Achats IT', 'Conformité et risques'], logo: '/logo/gem.png' },
  { id: 'uga', kind: 'education', role: 'Master MIAGE', organization: 'Université Grenoble Alpes', period: 'Sept. 2022 à sept. 2024', summary: 'Architecture logicielle, gestion de projet, RGPD et cybersécurité.', highlights: ['Systèmes d’information', 'Développement logiciel'], logo: '/logo/uga.png' }
]

export const aboutContent = {
  title: 'Un double regard sur les décisions technologiques',
  paragraphs: ['Acheteur IT issu du développement logiciel, je relie les besoins métiers, les contraintes techniques et les enjeux économiques.', 'Je continue à coder sur des produits personnels afin de garder un regard concret sur les outils et leurs conditions d’exploitation.'],
  highlights: [] as { label: string; value: string; images?: string[] }[]
}

export const experiences: Experience[] = journey.filter((item) => item.kind === 'experience').map((item) => ({ id: item.id, role: item.role, company: item.organization, companyImg: item.logo ?? '', period: item.period, description: item.summary, achievements: item.highlights }))
export const skillGroups: SkillGroup[] = []

export const socials: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ilyassbouissa/', icon: 'linkedin' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/bouissai', icon: 'github' }
]

export const contactContent = {
  title: 'Parlons achats IT, produit et technologie.',
  email: 'bouissailyass@gmail.com', phone: '+33 6 95 50 90 33', location: 'Lyon, France',
  message: 'Disponible immédiatement pour un CDI en achats IT ou en conseil en transformation des achats. Mobile en France et à l’international.',
  cvHref: '/docs/CV_Ilyass_achat.pdf'
}
