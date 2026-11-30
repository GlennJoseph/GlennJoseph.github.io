<script setup>
import { profile, links } from '../data/portfolio.js'

const year = new Date().getFullYear()
const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`
</script>

<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="panel card">
        <span class="eyebrow">// contact</span>
        <h2>Let's <span class="gradient-text">talk!</span></h2>
        <p>Open to conversations about web development work.</p>

        <a class="btn primary big" :href="mailto">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          {{ profile.email }}
        </a>

        <div class="links">
          <a v-if="profile.resume" class="btn" :href="profile.resume" target="_blank" rel="noopener">View CV</a>
          <a
            v-for="l in links"
            :key="l.href"
            :href="l.href"
            class="btn"
            target="_blank"
            rel="noopener"
          >
            {{ l.label }}
          </a>
        </div>
      </div>
    </div>
    <footer class="container footer">
      <span>&copy; {{ year }} {{ profile.name }}</span>
      <span>Built with Vue and Vite</span>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  padding-bottom: 24px;
}

.panel {
  position: relative;
  overflow: hidden;
  padding: 48px 40px;
  text-align: center;
  background:
    radial-gradient(circle at 50% 0%, rgba(133, 56, 255, 0.3), transparent 65%),
    var(--surface);
}

/* Faint synthwave grid floor along the bottom of the panel. */
.panel::after {
  content: '';
  position: absolute;
  left: -20%;
  right: -20%;
  bottom: 0;
  height: 45%;
  background-image:
    linear-gradient(rgba(255, 62, 165, 0.25) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 62, 165, 0.25) 1px, transparent 1px);
  background-size: 40px 40px;
  transform: perspective(300px) rotateX(55deg);
  transform-origin: bottom;
  mask-image: linear-gradient(to top, #000, transparent);
  -webkit-mask-image: linear-gradient(to top, #000, transparent);
  pointer-events: none;
}

.panel > * {
  position: relative;
  z-index: 1;
}

h2 {
  font-size: clamp(28px, 5vw, 40px);
}

p {
  color: var(--muted);
  max-width: 520px;
  margin: 12px auto 28px;
}

.big {
  font-size: 16px;
  padding: 14px 24px;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.links {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 20px;
}

.footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 48px;
  font-size: 14px;
  color: var(--muted);
}

@media (max-width: 640px) {
  .panel {
    padding: 32px 20px;
  }
}
</style>
