import { describe, expect, it } from 'vitest'
import {
  caseStudies,
  dealHeartsDemo,
  expertise,
  heroContent,
  journey,
  projects,
} from '@/data/portfolio'

describe('portfolio content', () => {
  it('presents procurement and engineering with equal weight', () => {
    expect(expertise).toHaveLength(2)
    expect(expertise.map((item) => item.id)).toEqual(['procurement', 'engineering'])
    expect(heroContent.eyebrow).toBe('Achats IT × Ingénierie logicielle')
  })

  it('uses the GitHub Pages CV path', () => {
    expect(heroContent.actions.find((action) => action.id === 'cv')?.href)
      .toBe('/docs/CV_Ilyass_achat.pdf')
    expect(JSON.stringify(heroContent)).not.toContain('/public/')
  })

  it('keeps one procurement and one engineering case study', () => {
    expect(caseStudies.map((study) => study.pillar).toSorted())
      .toEqual(['engineering', 'procurement'])
    const study = caseStudies.find((item) => item.id === 'b-market')
    expect(study?.proofs).toEqual(expect.arrayContaining([
      expect.stringContaining('11 disponibles'),
      expect.stringContaining('rupture partielle'),
      expect.stringContaining('estimation'),
    ]))
    expect(projects.find((project) => project.id === 'bmarket')?.features)
      .toContainEqual(expect.stringContaining('VPS avec GitHub Actions'))
  })

  it('keeps secondary projects compact and links optional', () => {
    expect(projects.map((project) => project.id)).toEqual(['bmarket', 'mts', 'deal-hearts', 'monkey-quest'])
    expect(projects.every((project) => project.summary.length < 340)).toBe(true)
  })

  it('presents Deal Hearts as an offline mobile negotiation game without a placeholder demo', () => {
    const dealHearts = projects.find((project) => project.id === 'deal-hearts')

    expect(dealHearts).toMatchObject({
      title: 'Deal Hearts',
      demo: dealHeartsDemo,
      videoCaption: expect.stringContaining('32 s'),
    })
    expect(dealHearts?.tags).toEqual(expect.arrayContaining(['React Native', 'Expo', 'SQLite']))
    expect(dealHearts?.demo).toMatch(/^https:\/\/youtu\.be\/[\w-]{11}$/)
  })

  it('describes MTS around the transport company workflow', () => {
    const mts = projects.find((project) => project.id === 'mts')

    expect(mts?.summary).toContain('entreprise de transport')
    expect(mts?.summary).toContain('bons de livraison')
    expect(mts?.summary).toContain('incidents')
    expect(mts?.summary).not.toContain('MIAGE')
  })

  it('separates personal projects from academic projects', () => {
    expect(projects.filter((project) => project.type === 'personal').map((project) => project.id))
      .toEqual(['bmarket', 'deal-hearts'])
    expect(projects.filter((project) => project.type === 'academic').map((project) => project.id))
      .toEqual(['mts', 'monkey-quest'])
  })

  it('orders the journey from the most recent role to earlier roles and training', () => {
    expect(journey[0]?.organization).toContain('La Poste')
    expect(journey.map((item) => item.kind)).toContain('education')
  })
})
