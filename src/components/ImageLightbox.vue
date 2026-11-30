<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({
  images: { type: Array, required: true },
  // Index of the open image, or -1 when closed.
  index: { type: Number, default: -1 },
  title: { type: String, default: '' },
})

const emit = defineEmits(['update:index'])

const open = computed(() => props.index >= 0)
const current = computed(() => props.images[props.index] || null)
const many = computed(() => props.images.length > 1)
const closeBtn = ref(null)
let returnFocus = null

function close() {
  emit('update:index', -1)
}

function step(dir) {
  const n = props.images.length
  emit('update:index', (props.index + dir + n) % n)
}

function onKey(e) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight' && many.value) step(1)
  else if (e.key === 'ArrowLeft' && many.value) step(-1)
}

watch(open, async (isOpen) => {
  if (isOpen) {
    returnFocus = document.activeElement
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    closeBtn.value?.focus()
  } else {
    document.removeEventListener('keydown', onKey)
    document.documentElement.style.overflow = ''
    returnFocus?.focus?.()
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lb">
      <div
        v-if="open && current"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="title ? `${title} screenshots` : 'Screenshots'"
        @click.self="close"
      >
        <button ref="closeBtn" type="button" class="ctrl close" aria-label="Close" @click="close">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <button v-if="many" type="button" class="ctrl nav prev" aria-label="Previous image" @click="step(-1)">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <figure @click.self="close">
          <img :key="current.src" :src="current.src" :alt="current.alt || ''" />
          <figcaption>
            <span v-if="current.caption">{{ current.caption }}</span>
            <span v-if="many" class="count">{{ index + 1 }} / {{ images.length }}</span>
          </figcaption>
        </figure>

        <button v-if="many" type="button" class="ctrl nav next" aria-label="Next image" @click="step(1)">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 56px 72px;
  background: rgba(7, 6, 11, 0.92);
  backdrop-filter: blur(6px);
}

figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 100%;
  max-height: 100%;
}

img {
  display: block;
  max-width: min(1200px, 100%);
  max-height: calc(100vh - 160px);
  object-fit: contain;
  border-radius: 10px;
  border: 1px solid var(--border);
  box-shadow: 0 20px 60px rgba(133, 56, 255, 0.25);
  background: var(--surface);
}

figcaption {
  display: flex;
  gap: 16px;
  align-items: baseline;
  color: var(--muted);
  font-size: 14px;
  text-align: center;
}

.count {
  font-family: var(--mono);
  font-size: 12.5px;
  color: var(--accent-text);
}

.ctrl {
  position: absolute;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.ctrl:hover {
  border-color: var(--accent);
}

.close {
  top: 14px;
  right: 14px;
}

.nav {
  top: 50%;
  transform: translateY(-50%);
}

.prev {
  left: 14px;
}

.next {
  right: 14px;
}

.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.2s ease;
}

.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .lightbox {
    padding: 64px 12px 80px;
  }
  .nav {
    top: auto;
    bottom: 16px;
    transform: none;
  }
  .prev {
    left: calc(50% - 56px);
  }
  .next {
    right: calc(50% - 56px);
  }
}
</style>
