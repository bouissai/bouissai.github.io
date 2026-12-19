import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { localizedPortfolio, setLocale } from '@/i18n'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import { dealHeartsDemo, projects } from '@/data/portfolio'

describe('project cards', () => {
  afterEach(() => setLocale('fr'))

  it.each(['fr', 'en'] as const)('keeps the B Market links without a video caption in %s', async (language) => {
    setLocale(language)
    const { projects, caseStudies } = localizedPortfolio.value
    const project = projects.find((item) => item.id === 'bmarket')!
    const wrapper = mount(ProjectCard, { props: { project } })
    expect(wrapper.find('figcaption').exists()).toBe(false)
    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toContain(language === 'fr' ? 'Lire' : 'Play')
    await button.trigger('click')
    expect(wrapper.get('iframe').attributes('title')).toContain('B Market')
    const links = wrapper.findAll('a[target="_blank"]')
    expect(links.map((link) => link.attributes('href'))).toEqual([
      '/projects/bmarket/fiche-projet.pdf', 'https://bmarket.fr',
      'https://github.com/bouissai/b-market', 'https://youtu.be/ghMOPZ7zMuY',
    ])
    expect(links.some((link) => link.text().includes('YouTube'))).toBe(true)
    const study = caseStudies.find((item) => item.id === 'b-market')!
    expect(study.links.map((link) => link.href)).toContain(`#${wrapper.attributes('id')}`)
  })

  it.each([
    ['bmarket', 'ghMOPZ7zMuY'],
    ['deal-hearts', dealHeartsDemo.split('/').pop()],
    ['mts', 'TurXDLKvCBU'],
    ['monkey-quest', 't_VteTAYGzc'],
  ])('loads the %s player only on request', async (id, videoId) => {
    const project = projects.find((item) => item.id === id)!
    const wrapper = mount(ProjectCard, { props: { project } })
    expect(wrapper.find('iframe, video').exists()).toBe(false)
    expect(wrapper.get('img').attributes('loading')).toBe('lazy')
    expect(wrapper.get('img').attributes('src')).toContain(`https://i.ytimg.com/vi/${videoId}/`)
    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toContain(project.title)
    await button.trigger('click')
    expect(wrapper.find('button').exists()).toBe(false)
    const iframe = wrapper.get('iframe')
    expect(iframe.attributes('title')).toContain(project.title)
    const src = new URL(iframe.attributes('src'))
    expect(src.origin).toBe('https://www.youtube-nocookie.com')
    expect(src.pathname).toBe(`/embed/${videoId}`)
    expect(src.searchParams.get('autoplay')).toBe('1')
  })

  it('renders no empty player for a project without a demo', () => {
    const project = { ...projects[0]!, demo: undefined }
    const wrapper = mount(ProjectCard, { props: { project } })
    expect(wrapper.find('figure, iframe, video, button').exists()).toBe(false)
  })
})
