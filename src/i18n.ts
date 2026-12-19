import { computed, ref } from 'vue'
import type { CaseStudy, Expertise, JourneyItem, LinkAction, NavLink, Project } from '@/data/portfolio'
import { bMarket, caseStudies, contactContent, dealHeartsDemo, expertise, heroContent, journey, navLinks, projects, socials } from '@/data/portfolio'

export type Locale = 'fr' | 'en'

export type UiCopy = {
  skipToContent: string
  navAria: string
  mobileNavAria: string
  discuss: string
  contactMe: string
  mobileMenuOpen: string
  mobileMenuClose: string
  language: { switchToFrench: string; switchToEnglish: string; current: string }
  expertise: { eyebrow: string; title: string; description: string }
  caseStudies: { eyebrow: string; title: string; description: string }
  projects: { eyebrow: string; title: string; description: string; academicLabel: string; featured: string; technical: string; product: string; source: string; demo: string; play: string; videoTitle: string }
  journey: { eyebrow: string; title: string; description: string; experiences: string; experienceCount: string; experienceAria: string; education: string; educationCount: string; educationAria: string; currentJob: string; pastJob: string; currentEducation: string; pastEducation: string }
  contact: { eyebrow: string; title: string; scheduleCall: string; writeEmail: string }
  footer: { label: string; navAria: string }
  companion: Record<'initial' | 'home' | 'expertise' | 'realisations' | 'projets' | 'parcours' | 'contact', string>
}

type PortfolioContent = {
  navLinks: NavLink[]
  heroContent: typeof heroContent
  expertise: Expertise[]
  caseStudies: CaseStudy[]
  projects: Project[]
  journey: JourneyItem[]
  contactContent: typeof contactContent
  socials: typeof socials
  ui: UiCopy
}

export const locale = ref<Locale>('fr')

export const setLocale = (nextLocale: Locale) => { locale.value = nextLocale }

export const toggleLocale = () => { locale.value = locale.value === 'fr' ? 'en' : 'fr' }

const frenchUi: UiCopy = {
  skipToContent: 'Aller au contenu', navAria: 'Navigation principale', mobileNavAria: 'Navigation mobile', discuss: 'Discuter', contactMe: 'Me contacter', mobileMenuOpen: 'Ouvrir le menu', mobileMenuClose: 'Fermer le menu',
  language: { switchToFrench: 'Passer en français', switchToEnglish: 'Switch to English', current: 'Langue actuelle' },
  expertise: { eyebrow: 'Expertise', title: 'Deux expertises. Un seul regard.', description: 'Je relie les enjeux économiques, métier et techniques pour prendre de meilleures décisions numériques.' },
  caseStudies: { eyebrow: 'Réalisations', title: 'Du choix d’un logiciel à sa conception.', description: 'À La Poste, j’ai comparé des solutions de paiement. Pour la boucherie familiale, j’ai développé un outil de réservation.' },
  projects: { eyebrow: 'Projets techniques', title: 'Je garde les mains dans le code.', description: 'Découvrez le parcours client de B Market, un jeu de négociation sur mobile et deux projets universitaires.', academicLabel: 'Projets académiques', featured: 'Projet phare', technical: 'Projet technique', product: 'Voir le produit', source: 'Code source', demo: 'Voir sur YouTube', play: 'Lire la démo de', videoTitle: 'Démonstration vidéo de' },
  journey: { eyebrow: 'Parcours', title: 'Logiciel et achats IT', description: 'Des expériences en logiciel et en achats IT. Une formation qui complète ce parcours.', experiences: 'Expériences professionnelles', experienceCount: 'postes', experienceAria: 'Expériences professionnelles, de la plus récente à la plus ancienne', education: 'Formations', educationCount: 'diplômes', educationAria: 'Formations, de la plus récente à la plus ancienne', currentJob: 'Poste actuel', pastJob: 'Poste terminé', currentEducation: 'Formation en cours', pastEducation: 'Formation terminée' },
  contact: { eyebrow: 'Contact', title: 'Parlons de ce qu’on peut construire.', scheduleCall: 'Programmer un appel', writeEmail: 'Écrire un email' },
  footer: { label: 'Achats IT × Ingénierie logicielle', navAria: 'Navigation de pied de page' },
  companion: { initial: 'Bienvenue', home: 'Enchanté !', expertise: 'Mon double regard', realisations: 'Mes réalisations', projets: 'Côté code', parcours: 'Mon parcours', contact: 'On se rencontre ?' },
}

const englishUi: UiCopy = {
  skipToContent: 'Skip to content', navAria: 'Main navigation', mobileNavAria: 'Mobile navigation', discuss: 'Let’s talk', contactMe: 'Get in touch', mobileMenuOpen: 'Open menu', mobileMenuClose: 'Close menu',
  language: { switchToFrench: 'Passer en français', switchToEnglish: 'Switch to English', current: 'Current language' },
  expertise: { eyebrow: 'Expertise', title: 'Two areas of expertise. One perspective.', description: 'I connect business, financial and technical considerations to make better digital decisions.' },
  caseStudies: { eyebrow: 'Selected work', title: 'Choosing software and building it.', description: 'I evaluated payment solutions at La Poste and built a reservation system for my family’s butcher shop.' },
  projects: { eyebrow: 'Technical projects', title: 'I still build with code.', description: 'Explore B Market’s reservation process, a mobile negotiation game and two university projects.', academicLabel: 'Academic projects', featured: 'Featured project', technical: 'Technical project', product: 'View product', source: 'Source code', demo: 'Watch on YouTube', play: 'Play the demo for', videoTitle: 'Video demo for' },
  journey: { eyebrow: 'Journey', title: 'Software and IT procurement', description: 'Experience in software and IT procurement, supported by a focused academic background.', experiences: 'Professional experience', experienceCount: 'roles', experienceAria: 'Professional experience, most recent first', education: 'Education', educationCount: 'degrees', educationAria: 'Education, most recent first', currentJob: 'Current role', pastJob: 'Previous role', currentEducation: 'Current program', pastEducation: 'Completed program' },
  contact: { eyebrow: 'Contact', title: 'Let’s talk about what we can build.', scheduleCall: 'Schedule a call', writeEmail: 'Send an email' },
  footer: { label: 'IT Procurement × Software Engineering', navAria: 'Footer navigation' },
  companion: { initial: 'Welcome', home: 'Nice to meet you!', expertise: 'Two perspectives', realisations: 'Selected work', projets: 'Code side', parcours: 'My journey', contact: 'Let’s meet?' },
}

const englishNavLinks: NavLink[] = [
  { id: 'expertise', label: 'Expertise' }, { id: 'realisations', label: 'Work' }, { id: 'projets', label: 'Projects' }, { id: 'parcours', label: 'Journey' }, { id: 'contact', label: 'Contact' },
]

const englishHeroContent: typeof heroContent = {
  ...heroContent,
  eyebrow: 'IT Procurement × Software Engineering',
  title: 'IT buyer with a software development background.',
  description: 'After two years at Capgemini Engineering, I joined La Poste’s IT procurement team as an apprentice. I’m available immediately for a permanent role in IT procurement or procurement transformation consulting.',
  photoAlt: 'Professional portrait of Ilyass Bouissa',
  photoCaption: 'Ilyass Bouissa · Master’s in Information Systems (MIAGE) and Advanced Master in Purchasing',
  actions: [
    { id: 'work', label: 'View selected work', href: '#realisations', variant: 'primary' },
    { id: 'cv', label: 'Download resume', href: '/docs/Resume.pdf', external: true, variant: 'secondary' },
    { id: 'contact', label: 'Get in touch', href: '#contact', variant: 'text' },
  ] satisfies LinkAction[],
  badge: 'IT Procurement × Software Engineering',
  ctaPrimary: { label: 'View selected work', href: '#realisations' },
  ctaSecondary: { label: 'Download resume', href: '/docs/Resume.pdf' },
  highlights: [
    { value: 'Bid evaluation', label: 'IT procurement', description: 'Consultations, analysis and negotiation' },
    { value: 'Full-stack development', label: 'Software', description: 'Products, data and deployment' },
  ],
}

const englishExpertise: Expertise[] = [
  { id: 'procurement', eyebrow: '01 · IT Procurement', title: 'How do I compare software proposals?', description: 'I work with end users and IT teams to define the features they need and how the product should fit their systems. I use these criteria to assess each proposal and its total cost.', capabilities: ['Tenders and sourcing', 'Technical and financial analysis', 'Negotiation and contracting', 'Market, IoT and software monitoring'] },
  { id: 'engineering', eyebrow: '02 · Software Engineering', title: 'How do I turn a business rule into code?', description: 'I built reservation and order preparation screens for my family’s butcher shop. Automated tests check that collecting a reserved item does not reduce stock a second time.', capabilities: ['Full-stack design', 'Architecture and data', 'Cloud, Docker and CI/CD', 'Product, operations and costs'] },
]

const englishCaseStudies: CaseStudy[] = [
  { id: 'softpos-iot', pillar: 'procurement', eyebrow: 'IT Procurement · La Poste Groupe', title: 'Choosing a mobile payment solution for several La Poste business units.', summary: 'I worked alongside the lead buyer on a European tender for a SoftPOS solution that lets staff accept card payments on a smartphone.', challenge: 'Compare complex offers without losing sight of security, business use, total cost and deployment capacity.', approach: ['Gather and formalize the need', 'Technical, CSR and compliance criteria', 'Technical and financial analysis grid', 'Sourcing, negotiation and contracting'], proofs: ['One specification for business and IT requirements', 'PCI DSS payment security criteria', 'Scoring matrix covering technical fit, cost and sustainability'], tags: ['Tenders', 'TCO', 'IoT', 'Security', 'Negotiation'], links: [] },
  {
    id: 'b-market', pillar: 'engineering', eyebrow: 'B Market · Personal project',
    title: 'One stock count for online, phone and counter orders.',
    summary: 'I built a reservation site and a staff dashboard for my family’s butcher shop in Fontaine, France. The team can track rotisserie orders across all three channels.',
    challenge: 'How do we avoid counting the same chicken twice, once at reservation and again at pickup?',
    approach: ['Deduct each reservation from available stock', 'Record pickup without another deduction', 'Test the available stock calculation'],
    proofs: [
      'With 14 chickens, 2 reserved by phone and 1 sold at the counter, 11 are available. When the customer picks up the 2 reserved chickens, 11 are still available.',
      'If an item is unavailable, staff pause preparation. The customer can accept the revised order or cancel the reservation.',
      'The online price is an estimate. Customers pay in the shop after weighing.',
    ],
    tags: bMarket.tags,
    links: [
      { id: 'demo', label: 'Watch demo (French)', href: `#${bMarket.id}`, variant: 'primary' },
      { id: 'brief', label: 'Project brief (PDF, French)', href: bMarket.brief, external: true, variant: 'text' },
      { id: 'live', label: 'Shop website', href: bMarket.href, external: true, variant: 'text' },
      { id: 'repo', label: 'Source code', href: bMarket.repo, external: true, variant: 'text' },
    ],
  },
]

const englishProjects: Project[] = [
  {
    id: bMarket.id, type: 'personal', title: bMarket.title, featured: true,
    summary: 'I redesigned the mobile experience for my family’s butcher shop. Customers can add ingredients from a recipe to their basket and estimate the cost before collecting their order.',
    features: [
      'Products sold by weight can be reserved in 250 g increments',
      'The website and shop window display share the same rotisserie stock count',
      'GitHub Actions runs tests and deploys the Docker image to a VPS',
    ],
    tags: bMarket.tags, href: bMarket.href, repo: bMarket.repo, demo: bMarket.demo,
    videoCaption: 'Silent demo in French · 32 s. A customer adds recipe ingredients to the basket, sees an estimated price and is asked to approve changes if an item is unavailable. The shop window shows the shared rotisserie stock count.',
    brief: { href: bMarket.brief, label: 'Project brief (PDF, French)' },
  },
  { id: 'mts', type: 'academic', title: 'MTS', summary: 'Application designed for a transport company. It tracks driver pay, archives delivery notes and manages client companies. It helps teams find a note and its details when resolving incidents.', features: ['Driver, client and payment management', 'Delivery-note search and archiving', 'Excel export'], tags: ['Spring Boot', 'Angular', 'PostgreSQL'], demo: 'https://www.youtube.com/watch?v=TurXDLKvCBU' },
  {
    id: 'deal-hearts', type: 'personal', title: 'Deal Hearts',
    summary: 'Why renew 120 subscriptions for 80 users? In this mobile game, players investigate, negotiate with the supplier and see how their decisions affect costs over three years.',
    features: [
      'Six IT procurement missions across five cities',
      'New contacts unlock destinations',
      'Offline play with local saves',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zod'], demo: dealHeartsDemo,
    videoCaption: 'Silent demo in French · 32 s. Two pixel art missions in Lyon and Dublin, followed by the Festival Minuit duel.',
  },
  { id: 'monkey-quest', type: 'academic', title: 'MonkeyQuest', summary: 'Urban challenge app in Grenoble, designed around discovery and local interaction.', features: ['Interactive map', 'Authentication and profiles', 'Geolocation and visits'], tags: ['Spring Boot', 'Angular', 'Heroku'], demo: 'https://www.youtube.com/watch?v=t_VteTAYGzc' },
]

const englishJourney: JourneyItem[] = [
  { id: 'laposte', kind: 'experience', role: 'IT/OT Buyer · apprenticeship', organization: 'La Poste Groupe · ITL', period: 'Sep. 2025 to Nov. 2026', summary: 'Software, IT services and IoT procurement for Industry, Technology and Logistics activities.', highlights: ['Technology consultations and technical-financial analysis', 'Sourcing, negotiation and contracting'], logo: '/logo/laposte.jpg' },
  { id: 'capgemini', kind: 'experience', role: 'Software Engineer and Project Lead · apprenticeship', organization: 'Capgemini Engineering', period: 'Sep. 2022 to Sep. 2024', summary: 'I gathered requirements from engineers and built an Angular interface connected to a Python service for INSIDE, an aerodynamic simulation tool.', highlights: ['Spring Boot, Angular, Python and PostgreSQL', 'Docker and Kubernetes deployments'], logo: '/logo/capgemini.jpeg' },
  { id: 'rakuten', kind: 'experience', role: 'Software Engineer · internship', organization: 'Rakuten Advertising', period: 'May 2022 to Aug. 2022', summary: 'Development of an internal advertising pipeline and deployment on GCP.', highlights: ['Java/Spring service and REST endpoint', 'Docker, Kubernetes and GCP'], logo: '/logo/rakuten.webp' },
  { id: 'gem', kind: 'education', role: 'Specialized Master’s in Procurement', organization: 'Grenoble École de Management', period: 'Sep. 2025 to Sep. 2026', summary: 'Procurement processes, contracting, negotiation, TCO and supplier risk management.', highlights: ['IT procurement', 'Compliance and risk'], logo: '/logo/gem.png' },
  { id: 'uga', kind: 'education', role: 'Master’s in Information Systems', organization: 'Université Grenoble Alpes', period: 'Sep. 2022 to Sep. 2024', summary: 'Software architecture, project management, GDPR and cybersecurity.', highlights: ['Information systems', 'Software development'], logo: '/logo/uga.png' },
]

const englishContactContent = { ...contactContent, title: 'Let’s talk about what we can build.', message: 'Available immediately for a permanent role in IT procurement or procurement transformation consulting. Open to relocation in France and abroad.', cvHref: '/docs/Resume.pdf', location: 'Lyon, France' }

const frenchPortfolio: PortfolioContent = { navLinks, heroContent, expertise, caseStudies, projects, journey, contactContent, socials, ui: frenchUi }
const englishPortfolio: PortfolioContent = { navLinks: englishNavLinks, heroContent: englishHeroContent, expertise: englishExpertise, caseStudies: englishCaseStudies, projects: englishProjects, journey: englishJourney, contactContent: englishContactContent, socials, ui: englishUi }

export const localizedPortfolio = computed<PortfolioContent>(() => locale.value === 'en' ? englishPortfolio : frenchPortfolio)
