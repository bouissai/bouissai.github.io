<script setup lang="ts">
import type { Project } from '@/data/portfolio'
import { localizedPortfolio } from '@/i18n'
import { ArrowUpRight, Play } from 'lucide-vue-next'
import { computed, nextTick, ref } from 'vue'

const props = defineProps<{ project: Project; featured?: boolean }>()
const content = localizedPortfolio
const player = ref<HTMLIFrameElement>()
const playing = ref(false)
const hasFourLinks = computed(() => {
  const { brief, href, repo, demo } = props.project
  return Boolean(brief && href && repo && demo)
})
const videoId = computed(() => {
  const demo = props.project.demo
  if (!demo) return
  const url = new URL(demo)
  const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v')
  return id && /^[\w-]{11}$/.test(id) ? id : undefined
})

async function playDemo() {
  playing.value = true
  await nextTick()
  player.value?.focus({ preventScroll: true })
}
</script>

<template>
  <article :id="project.id" tabindex="-1" class="project-card target:snap-start scroll-mt-6 group flex h-full flex-col rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-5 shadow-[0_10px_0_rgba(23,22,18,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[0_18px_30px_rgba(23,22,18,0.10)] sm:p-6">
    <div class="flex items-center justify-between gap-4">
      <p class="eyebrow">{{ featured ? content.ui.projects.featured : content.ui.projects.technical }}</p>
      <span class="font-[var(--font-mono)] text-xs text-[var(--color-muted)]">{{ project.tags[0] }}</span>
    </div>
    <figure v-if="videoId" class="mt-5">
      <div class="aspect-video overflow-hidden rounded-[1rem] bg-[var(--color-canvas-deep)]">
        <iframe
          v-if="playing"
          ref="player"
          :src="`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&amp;playsinline=1`"
          :title="`${content.ui.projects.videoTitle} ${project.title}`"
          class="h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
        <button
          v-else
          type="button"
          :aria-label="`${content.ui.projects.play} ${project.title}`"
          class="group/demo relative grid h-full w-full place-items-center focus-visible:outline-offset-[-4px]"
          @click="playDemo"
        >
          <img
            :src="`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`"
            alt="" loading="lazy" decoding="async" width="480" height="360"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <span class="relative grid h-12 w-16 place-items-center rounded-xl bg-black/80 text-white transition-colors group-hover/demo:bg-red-600 group-focus-visible/demo:bg-red-600">
            <Play class="h-6 w-6 fill-current" aria-hidden="true" />
          </span>
        </button>
      </div>
    </figure>
    <h3 class="mt-5 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-[var(--color-accent-strong)]">{{ project.title }}</h3>
    <p class="body-copy mt-4 leading-7">{{ project.summary }}</p>
    <ul class="mt-6 space-y-2 text-sm text-[var(--color-muted)]">
      <li v-for="feature in project.features" :key="feature" class="before:mr-3 before:text-[var(--color-accent)] before:content-['/']">{{ feature }}</li>
    </ul>
    <div class="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-6 text-xs text-[var(--color-muted)]">
      <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
    </div>
    <div class="mt-5 flex flex-wrap gap-x-5 gap-y-1" :class="{ 'project-actions--four': hasFourLinks }">
      <a v-if="project.brief" :href="project.brief.href" target="_blank" rel="noreferrer" class="text-link text-sm" :aria-label="project.brief.label">
        <span class="action-label">{{ project.brief.label }}</span>
        <span v-if="hasFourLinks" class="action-label-short">PDF</span>
        <ArrowUpRight v-else class="h-4 w-4" aria-hidden="true" />
      </a>
      <a v-if="project.href" :href="project.href" target="_blank" rel="noreferrer" class="text-link text-sm" :aria-label="content.ui.projects.product">
        <span class="action-label">{{ content.ui.projects.product }}</span>
        <span v-if="hasFourLinks" class="action-label-short">{{ content.ui.projects.shortProduct }}</span>
        <ArrowUpRight v-else class="h-4 w-4" aria-hidden="true" />
      </a>
      <a v-if="project.repo" :href="project.repo" target="_blank" rel="noreferrer" class="text-link text-sm">
        {{ content.ui.projects.source }}
        <ArrowUpRight v-if="!hasFourLinks" class="h-4 w-4" aria-hidden="true" />
      </a>
      <a v-if="project.demo" :href="project.demo" target="_blank" rel="noreferrer" class="text-link text-sm" :aria-label="content.ui.projects.demo">
        <span class="action-label">{{ content.ui.projects.demo }}</span>
        <span v-if="hasFourLinks" class="action-label-short">YouTube</span>
        <Play v-else class="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </article>
</template>

<style scoped>
.project-actions--four {
  container-type: inline-size;
  flex-wrap: nowrap;
  justify-content: space-between;
  column-gap: 0.375rem;
  white-space: nowrap;
}

.project-actions--four .text-link {
  font-size: 0.8125rem;
}

.action-label-short {
  display: none;
}

@container (width < 26rem) {
  .project-actions--four .action-label { display: none; }
  .action-label-short { display: inline; }
}

@container (width < 29.5rem) {
  .project-actions--four:lang(en) .action-label { display: none; }
  .project-actions--four:lang(en) .action-label-short { display: inline; }
}
</style>
