<script setup>
import { ref, computed } from 'vue'
import ImageLightbox from './ImageLightbox.vue'

const props = defineProps({
  project: { type: Object, required: true },
})

// Up to 4 thumbnails show on the card; the 4th says "+N" when there are more.
const MAX_THUMBS = 4
const images = computed(() => props.project.images || [])
const thumbs = computed(() => images.value.slice(0, MAX_THUMBS))
const extra = computed(() => images.value.length - MAX_THUMBS)
const viewing = ref(-1)

// Featured projects start expanded so the strongest work is readable without clicking.
const expanded = ref(props.project.featured)
const bodyId = `project-${props.project.id}`
</script>

<template>
  <article class="project card">
    <header class="top">
      <div>
        <h3>{{ project.title }}</h3>
        <p class="sub">{{ project.subtitle }}</p>
      </div>
      <span class="role">{{ project.role }}</span>
    </header>

    <p class="description">{{ project.description }}</p>

    <div class="stack">
      <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
    </div>

    <ul v-if="thumbs.length" class="gallery" :class="`n${thumbs.length}`">
      <li v-for="(img, i) in thumbs" :key="img.src">
        <button
          type="button"
          class="thumb"
          :aria-label="`View screenshot ${i + 1} of ${images.length}${img.caption ? ': ' + img.caption : ''}`"
          @click="viewing = i"
        >
          <img :src="img.src" :alt="img.alt || ''" loading="lazy" decoding="async" />
          <span v-if="i === MAX_THUMBS - 1 && extra > 0" class="more">+{{ extra }}</span>
        </button>
      </li>
    </ul>

    <ImageLightbox v-if="images.length" v-model:index="viewing" :images="images" :title="project.title" />

    <button
      type="button"
      class="toggle"
      :aria-expanded="expanded"
      :aria-controls="bodyId"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'Hide details' : 'Show details' }}
      <svg :class="{ flip: expanded }" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <div v-show="expanded" :id="bodyId" class="body">
      <ul :class="{ single: project.highlights.length <= 3 }">
        <li v-for="h in project.highlights" :key="h">{{ h }}</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.project {
  padding: 26px 28px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

h3 {
  font-size: 20px;
}

.sub {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 14px;
}

.role {
  flex-shrink: 0;
  font-family: var(--mono);
  font-size: 12.5px;
  padding: 4px 10px;
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--accent-text);
}

.description {
  margin: 16px 0;
  color: var(--muted);
}


.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.gallery {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

/* One or two images get more room so a single screenshot isn't a tiny tile. */
.gallery.n1 {
  grid-template-columns: minmax(0, 520px);
}

.gallery.n2 {
  grid-template-columns: repeat(2, 1fr);
}

.thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface-2);
  cursor: zoom-in;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.thumb:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(7, 6, 11, 0.65);
  color: #fff;
  font-family: var(--mono);
  font-size: 20px;
  font-weight: 700;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-text);
  font: inherit;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}

.toggle svg {
  transition: transform 0.2s ease;
}

.toggle svg.flip {
  transform: rotate(180deg);
}

.body {
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px dashed var(--border);
}


ul {
  margin: 0;
  padding-left: 18px;
  font-size: 15px;
}

/* Bottom margin (not li + li top margin) so both columns start level. */
li {
  margin-bottom: 8px;
}

/* Full card width is too long a line to read, so the list flows into two columns. */
.body ul {
  columns: 2;
  column-gap: 36px;
}

/* Short lists (3 or fewer) stay in one column. */
.body ul.single {
  columns: 1;
}

.body li {
  break-inside: avoid;
}

@media (max-width: 760px) {
  .project {
    padding: 20px;
  }
  .top {
    flex-direction: column;
    gap: 10px;
  }
  .body ul {
    columns: 1;
  }
  .gallery,
  .gallery.n2 {
    grid-template-columns: repeat(2, 1fr);
  }
  .gallery.n1 {
    grid-template-columns: 1fr;
  }
}
</style>
