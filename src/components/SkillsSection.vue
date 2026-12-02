<script setup>
import { skills } from '../data/portfolio.js'
import { skillIcons, glyphPaths } from '../data/skillIcons.js'

// Some brand colors (GitHub, ngrok, DaVinci) are near-black and would vanish
// on the dark background, so those fall back to the light text color.
function readable(hex) {
  const n = parseInt(hex.slice(1), 16)
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.35 ? 'var(--text)' : hex
}

function iconFor(item) {
  const icon = skillIcons[item]
  if (!icon) return { type: 'glyph', path: glyphPaths.dot }
  if (icon.type === 'si') return { ...icon, color: readable(icon.color) }
  if (icon.type === 'glyph') return { type: 'glyph', path: glyphPaths[icon.name] }
  return icon
}

const groups = skills.map((g) => ({
  ...g,
  tools: g.items.map((name) => ({ name, icon: iconFor(name) })),
}))
</script>

<template>
  <section id="skills">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">// skills</span>
        <h2 class="title">
          Tech Stack<br />
        </h2>
      </div>

      <div class="rows">
        <div v-for="g in groups" :key="g.group" class="row">
          <div class="label">
            <h3>{{ g.group }}</h3>
          </div>
          <ul class="tools">
            <li v-for="t in g.tools" :key="t.name" class="tool">
              <span class="icon" aria-hidden="true">
                <svg v-if="t.icon.type === 'si'" viewBox="0 0 24 24" width="18" height="18" :fill="t.icon.color">
                  <path :d="t.icon.path" />
                </svg>
                <span
                  v-else-if="t.icon.type === 'mono'"
                  class="mono"
                  :style="{ color: t.icon.color, borderColor: t.icon.color }"
                >{{ t.icon.text }}</span>
                <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="t.icon.path" />
                </svg>
              </span>
              {{ t.name }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.title {
  font-size: clamp(30px, 5vw, 46px);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.rows {
  margin-top: 40px;
  border-bottom: 1px solid var(--border);
}

.row {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 24px;
  padding: 28px 0;
  border-top: 1px solid var(--border);
}

h3 {
  font-size: 18px;
  font-weight: 700;
}

.tools {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-content: start;
}

/* Same hover as .btn, plus a faint violet glow to fit the theme. */
.tool {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 7px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 14.5px;
  font-weight: 500;
  white-space: nowrap;
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}

.tool:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
  box-shadow: 0 0 18px rgba(133, 56, 255, 0.3);
}

.icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--surface-2);
  color: var(--accent-text);
  flex-shrink: 0;
}

.mono {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
}

@media (max-width: 760px) {
  .row {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 24px 0;
  }
  .tool {
    font-size: 14px;
  }
}
</style>
