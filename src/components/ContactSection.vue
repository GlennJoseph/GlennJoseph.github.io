<script setup>
import { profile, links } from '../data/portfolio.js'

const year = new Date().getFullYear()
</script>

<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="panel card">
        <span class="eyebrow">// contact</span>
        <h2>Let's talk</h2>
        <p>Open to conversations about backend work, e-commerce platforms, and payment or logistics integrations in Taiwan.</p>
        <div class="links">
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
  padding: 40px;
  text-align: center;
  background:
    radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 70%),
    var(--surface);
}

h2 {
  font-size: clamp(26px, 4vw, 34px);
}

p {
  color: var(--muted);
  max-width: 520px;
  margin: 12px auto 24px;
}

.links {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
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
    padding: 28px 20px;
  }
}
</style>
