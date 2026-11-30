<script setup>
import { profile } from '../data/portfolio.js'

const initial = profile.name.charAt(0)
</script>

<template>
  <section id="top" class="hero">
    <div class="container grid">
      <div>
        <span class="eyebrow">// {{ profile.title.toLowerCase() }}</span>
        <h1>
          Hi, I'm {{ profile.name }}.<br />
          <span class="accent">I build reliable commerce backends.</span>
        </h1>
        <p class="tagline">{{ profile.tagline }}</p>
        <div class="cta">
          <a class="btn primary" href="#projects">See projects</a>
          <a class="btn" href="#contact">Get in touch</a>
        </div>
      </div>

      <div class="photo card" aria-hidden="true">
        <img v-if="profile.photo" :src="profile.photo" :alt="profile.name" />
        <span v-else class="initial">{{ initial }}</span>
      </div>
    </div>

    <div id="about" class="container about">
      <div class="about-text card">
        <span class="eyebrow">// about</span>
        <ul>
          <li v-for="line in profile.about" :key="line">{{ line }}</li>
        </ul>
      </div>
      <div class="stats">
        <div v-for="s in profile.highlights" :key="s.label" class="stat card">
          <strong>{{ s.value }}</strong>
          <span>{{ s.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 64px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 260px;
  gap: 48px;
  align-items: center;
}

h1 {
  font-size: clamp(34px, 6vw, 56px);
  letter-spacing: -0.025em;
  line-height: 1.08;
}

.accent {
  color: var(--accent-text);
}

.tagline {
  font-size: 18px;
  color: var(--muted);
  max-width: 580px;
  margin: 20px 0 28px;
}

.cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.photo {
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(circle at 30% 25%, var(--accent-soft), transparent 70%),
    var(--surface);
}

.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.initial {
  font-family: var(--mono);
  font-size: 110px;
  font-weight: 700;
  color: var(--accent);
}

.about {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 20px;
  margin-top: 64px;
}

.about-text {
  padding: 28px;
}

.about-text ul {
  margin: 0;
  padding-left: 20px;
}

.about-text li + li {
  margin-top: 10px;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stat {
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.stat strong {
  font-size: 30px;
  font-family: var(--mono);
  color: var(--accent-text);
  line-height: 1.1;
}

.stat span {
  font-size: 14px;
  color: var(--muted);
}

@media (max-width: 820px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .photo {
    display: none;
  }
  .about {
    grid-template-columns: 1fr;
    margin-top: 48px;
  }
}
</style>
