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

// Every project starts collapsed; the header row opens and closes it.
const expanded = ref(false)
const bodyId = `project-${props.project.id}`

// Don't toggle when the click was the end of selecting text to copy.
function toggleFromSummary() {
  if (window.getSelection()?.toString()) return
  expanded.value = !expanded.value
}

// "Google Cloud" -> "#GoogleCloud"
const tags = computed(() => props.project.stack.map((s) => '#' + s.replace(/\s+/g, '')))
</script>

<template>
  <article class="project card" :class="{ open: expanded }">
    <h3 class="head">
      <button
        type="button"
        class="toggle"
        :aria-expanded="expanded"
        :aria-controls="bodyId"
        @click="expanded = !expanded"
      >
        <span class="titles">
          <span class="title">{{ project.title }}</span>
          <span class="sub">{{ project.subtitle }}</span>
        </span>
        <span class="role">{{ project.role }}</span>
        <svg class="chev" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </h3>

    <!-- Mouse shortcut for the header button; keyboard and screen reader users
         toggle with the button itself, so this div stays out of tab order. -->
    <div class="summary" @click="toggleFromSummary">
      <p class="description">{{ project.description }}</p>
      <p class="tags">
        <span class="sr-only">Tech stack: </span>
        <span v-for="t in tags" :key="t">{{ t }}</span>
      </p>
    </div>

    <!-- Grid rows 0fr -> 1fr animates to the content's natural height. inert keeps
         the hidden links and buttons out of tab order while collapsed. -->
    <div :id="bodyId" class="collapse" :inert="!expanded">
      <div class="collapse-inner">
        <div class="body">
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

          <ul class="highlights" :class="{ single: project.highlights.length <= 3 }">
            <li v-for="h in project.highlights" :key="h">{{ h }}</li>
          </ul>
        </div>
      </div>
    </div>

    <ImageLightbox v-if="images.length" v-model:index="viewing" :images="images" :title="project.title" />
  </article>
</template>

<style scoped>
.project {
  padding: 0;
}

.project.open {
  border-color: var(--accent);
}

.head {
  margin: 0;
  font-size: inherit;
}

.toggle {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  padding: 24px 28px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  border-radius: inherit;
}

.titles {
  flex: 1;
  min-width: 0;
}

.title {
  display: block;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  transition: color 0.15s ease;
}

.toggle:hover .title,
.project:has(.summary:hover) .title {
  color: var(--accent-text);
}

.sub {
  display: block;
  margin-top: 4px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 400;
}

.role {
  flex-shrink: 0;
  font-family: var(--mono);
  font-size: 12.5px;
  font-weight: 400;
  padding: 4px 10px;
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--accent-text);
}

.chev {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--muted);
  transition: transform 0.25s ease, color 0.15s ease;
}

.toggle:hover .chev,
.project:has(.summary:hover) .chev {
  color: var(--accent-text);
}

.open .chev {
  transform: rotate(180deg);
}

.summary {
  padding: 14px 28px 24px;
  cursor: pointer;
}

.description {
  margin: 0;
  color: var(--muted);
}

.collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.open .collapse {
  grid-template-rows: 1fr;
}

.collapse-inner {
  min-height: 0;
  overflow: hidden;
}

.body {
  margin: 0 28px 26px;
  padding-top: 18px;
  border-top: 1px dashed var(--border);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin: 12px 0 0;
  font-family: var(--mono);
  font-size: 12.5px;
  color: var(--muted);
  opacity: 0.8;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.gallery {
  list-style: none;
  margin: 0 0 18px;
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

.highlights {
  margin: 0;
  padding-left: 18px;
  font-size: 15px;
  /* Full card width is too long a line to read, so the list flows into two columns. */
  columns: 2;
  column-gap: 36px;
}

/* Short lists (3 or fewer) stay in one column. */
.highlights.single {
  columns: 1;
}

/* Bottom margin (not li + li top margin) so both columns start level. */
.highlights li {
  margin-bottom: 8px;
  break-inside: avoid;
}

@media (prefers-reduced-motion: reduce) {
  .collapse,
  .chev {
    transition: none;
  }
}

@media (max-width: 760px) {
  .toggle {
    flex-wrap: wrap;
    padding: 20px 20px 0;
    gap: 10px;
  }
  .titles {
    flex-basis: calc(100% - 28px);
  }
  .role {
    order: 3;
  }
  .summary {
    padding: 12px 20px 20px;
  }
  .body {
    margin: 0 20px 20px;
  }
  .highlights {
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
