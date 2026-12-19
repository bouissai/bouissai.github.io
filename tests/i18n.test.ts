import { beforeEach, describe, expect, it } from 'vitest'
import { locale, localizedPortfolio, setLocale } from '@/i18n'

describe('portfolio language mode', () => {
  beforeEach(() => setLocale('fr'))

  it('starts in French with the French CV', () => {
    expect(locale.value).toBe('fr')
    expect(localizedPortfolio.value.heroContent.eyebrow).toContain('Achats IT')
    expect(localizedPortfolio.value.heroContent.actions.find((action) => action.id === 'cv')?.href)
      .toBe('/docs/CV_Ilyass_achat.pdf')
  })

  it('switches every localized content source to English', () => {
    setLocale('en')

    expect(localizedPortfolio.value.navLinks.map((link) => link.label)).toEqual(['Expertise', 'Work', 'Projects', 'Journey', 'Contact'])
    expect(localizedPortfolio.value.heroContent.eyebrow).toBe('IT Procurement × Software Engineering')
    expect(localizedPortfolio.value.heroContent.actions.find((action) => action.id === 'cv')?.href).toBe('/docs/Resume.pdf')
    expect(localizedPortfolio.value.contactContent.cvHref).toBe('/docs/Resume.pdf')
    expect(localizedPortfolio.value.heroContent.description).toContain('procurement transformation consulting')
    expect(localizedPortfolio.value.projects.find((project) => project.id === 'mts')?.summary).toContain('transport company')
    expect(localizedPortfolio.value.ui.companion.projets).toBe('Code side')
  })

  it('shares the same YouTube demos in both languages', () => {
    const demos = () => localizedPortfolio.value.projects.map(({ id, demo }) => [id, demo])
    const frenchDemos = demos()
    setLocale('en')
    expect(demos()).toEqual(frenchDemos)
  })

  it.each([
    ['fr', 'Sept. 2025 à nov. 2026', 'Sept. 2022 à sept. 2024', 'Sept. 2025 à sept. 2026'],
    ['en', 'Sep. 2025 to Nov. 2026', 'Sep. 2022 to Sep. 2024', 'Sep. 2025 to Sep. 2026'],
  ] as const)('shows completed apprenticeships and education in %s', (language, poste, cap, gem) => {
    setLocale(language)
    const { journey } = localizedPortfolio.value
    expect(journey.filter((item) => item.current)).toEqual([])
    expect(journey.find((item) => item.id === 'laposte')?.period).toBe(poste)
    expect(journey.find((item) => item.id === 'capgemini')?.period).toBe(cap)
    expect(journey.find((item) => item.id === 'gem')?.period).toBe(gem)
  })
})
