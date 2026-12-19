import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { localizedPortfolio, setLocale } from '@/i18n'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import { projects } from '@/data/portfolio'

describe('project cards', () => {
  afterEach(() => setLocale('fr'))

  it.each(['fr', 'en'] as const)('plays the local B Market demo on request in %s', (language) => {
    setLocale(language)
    const { projects, caseStudies } = localizedPortfolio.value
    const project = projects.find((item) => item.id === 'bmarket')!
    const wrapper = mount(ProjectCard, { props: { project } })
    const video = wrapper.get('video')
    expect(wrapper.find('iframe').exists()).toBe(false)
    expect(video.attributes('src')).toBe('/projects/bmarket/demo.mp4')
    expect(video.attributes('poster')).toBe('/projects/bmarket/apercu.jpg')
    expect(video.attributes('aria-label')).toContain('B Market')
    expect(video.attributes('aria-describedby')).toBe(wrapper.get('figcaption').attributes('id'))
    expect(wrapper.get('figcaption').text()).toContain(language === 'fr' ? 'sans son' : 'in French')
    expect(video.element.controls).toBe(true)
    expect(video.element.playsInline).toBe(true)
    expect(video.element.autoplay).toBe(false)
    expect(video.element.preload).toBe('none')
    const links = wrapper.findAll('a[target="_blank"]')
    expect(links.map((link) => link.attributes('href'))).toEqual(expect.arrayContaining([
      '/projects/bmarket/demo.mp4', '/projects/bmarket/fiche-projet.pdf',
      'https://bmarket.fr', 'https://github.com/bouissai/b-market',
    ]))
    if (language === 'en') {
      expect(links.filter((link) => link.text().includes('French'))).toHaveLength(2)
    }
    const study = caseStudies.find((item) => item.id === 'b-market')!
    expect(study.links.map((link) => link.href)).toContain(`#${wrapper.attributes('id')}`)
  })

  it('embeds the Deal Hearts demo without an image', () => {
    const project = projects.find((item) => item.id === 'deal-hearts')
    const wrapper = mount(ProjectCard, { props: { project } })
    const iframe = wrapper.get('iframe')

    expect(iframe.attributes('src')).toContain('zwlI8cqxfh8')
    expect(wrapper.find('img').exists()).toBe(false)
  })

  it('embeds demos for Deal Hearts and MTS with accessible titles', () => {
    const dealHearts = projects.find((item) => item.id === 'deal-hearts')
    const mts = projects.find((item) => item.id === 'mts')
    const dealWrapper = mount(ProjectCard, { props: { project: dealHearts } })
    const mtsWrapper = mount(ProjectCard, { props: { project: mts } })

    expect(dealWrapper.get('iframe').attributes('src')).toContain('zwlI8cqxfh8')
    expect(dealWrapper.get('iframe').attributes('title')).toBe('Démonstration vidéo : Deal Hearts')
    expect(mtsWrapper.get('iframe').attributes('src')).toContain('TurXDLKvCBU')
    expect(mtsWrapper.get('iframe').attributes('title')).toBe('Démonstration vidéo : MTS')
  })
})
