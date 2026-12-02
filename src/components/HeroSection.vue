<script setup>
import { profile } from '../data/portfolio.js'

const initial = profile.name.charAt(0)
</script>

<template>
  <section id="top" class="hero">
    <div class="container grid">
      <div class="intro">
        <h1>
          Hi, I'm {{ profile.name }}.<br />
          <span class="gradient-text">{{ profile.title }}</span>
        </h1>
        <p class="tagline">{{ profile.tagline }}</p>
        <div class="cta">
          <a class="btn primary" href="#projects">See projects</a>
          <a v-if="profile.resume" class="btn" :href="profile.resume" target="_blank" rel="noopener">
            View CV
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
          <a class="btn" href="#contact">Get in touch</a>
        </div>
      </div>

      <div class="portrait">
        <div class="sun" aria-hidden="true"></div>
        <div class="clip">
          <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait of ${profile.name}`" />
          <span v-else class="initial" aria-hidden="true">{{ initial }}</span>
        </div>
      </div>
    </div>

    <div id="about" class="container about">
      <div class="journey-card card">
        <span class="eyebrow">// journey</span>
        <ol class="journey">
          <li v-for="j in profile.journey" :key="j.years + j.role">
            <span class="years">{{ j.years }}</span>
            <div>
              <strong>{{ j.role }}</strong>
              <p>{{ j.note }}</p>
            </div>
          </li>
        </ol>
      </div>
      <div class="about-text card">
        <span class="eyebrow">// about</span>
        <p v-for="(line, i) in profile.about" :key="line" :class="{ lead: i === 0 }">{{ line }}</p>

        <dl v-if="profile.facts" class="facts">
          <div v-for="f in profile.facts" :key="f.label" class="fact">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 56px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 48px;
  align-items: center;
}

/* Poppins runs wide, so the size is a bit smaller and lines are balanced
   to avoid a single word ("web") wrapping onto its own line. */
h1 {
  font-size: clamp(32px, 5.2vw, 52px);
  letter-spacing: -0.025em;
  line-height: 1.1;
  text-wrap: balance;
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

/* Solid gradient circle behind a transparent cutout photo.
   The image is taller than the circle so the head rises above it,
   and the bottom is clipped to the circle's lower edge. */
.portrait {
  position: relative;
  width: 300px;
  height: 330px;
  justify-self: center;
}

/* Clips the photo to the circle's bottom edge. The glow lives on .sun,
   outside this box, so it is not cut off into a visible rectangle. */
.clip {
  position: absolute;
  inset: 0;
  border-radius: 0 0 150px 150px;
  overflow: hidden;
}

.sun {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 300px;
  border-radius: 50%;
  /* Violet synthwave: light violet at the top down to deep indigo. */
  background: linear-gradient(180deg, #b77bff 0%, #8538ff 50%, #4a1fd6 100%);
  box-shadow: 0 0 80px rgba(133, 56, 255, 0.5);
}

.portrait img {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 300px;
  height: 330px;
  transform: translateX(-50%);
  object-fit: cover;
  object-position: center top;
}

.initial {
  position: absolute;
  inset: auto 0 0 0;
  height: 300px;
  display: grid;
  place-items: center;
  font-family: var(--mono);
  font-size: 110px;
  font-weight: 700;
  color: #fff;
}

.about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 64px;
}

.journey-card,
.about-text {
  padding: 28px;
}

.about-text {
  display: flex;
  flex-direction: column;
}

.about-text p {
  margin: 0;
  color: var(--muted);
  font-size: 15px;
}

.about-text p + p {
  margin-top: 12px;
}

.about-text p.lead {
  color: var(--text);
  font-size: 17px;
  line-height: 1.55;
}

/* margin-top: auto pins the facts to the bottom so the card's
   height matches the Journey card without a blank gap mid-card. */
.facts {
  margin: auto 0 0;
  padding-top: 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.fact {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  transition: transform 0.15s ease, border-color 0.15s ease;
}

/* Same hover as .btn */
.fact:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.fact dt {
  font-family: var(--mono);
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-text);
}

.fact dd {
  margin: 2px 0 0;
  font-size: 14.5px;
  font-weight: 600;
}

/* Journey fills the card's full height (set by the taller About card)
   and spreads its entries evenly instead of leaving a gap at the bottom. */
.journey-card {
  display: flex;
  flex-direction: column;
}

.journey {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  list-style: none;
  margin: 0;
  padding: 0 0 0 4px;
  border-left: 2px solid var(--border);
}

.journey li {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 12px;
  position: relative;
  padding: 0 0 0 18px;
}

.journey li::before {
  content: '';
  position: absolute;
  left: -8px;
  top: 6px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.journey li:first-child::before {
  background: var(--accent-2);
  box-shadow: 0 0 10px var(--accent-2);
}

.years {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--muted);
  padding-top: 2px;
}

.journey strong {
  font-size: 15px;
}

.journey p {
  margin: 2px 0 0;
  font-size: 14px;
  color: var(--muted);
}

@media (max-width: 820px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .portrait {
    order: -1;
    width: 200px;
    height: 220px;
  }
  .clip {
    border-radius: 0 0 100px 100px;
  }
  .sun {
    height: 200px;
  }
  .portrait img {
    width: 200px;
    height: 220px;
  }
  .about {
    grid-template-columns: 1fr;
    margin-top: 48px;
  }
}

@media (max-width: 480px) {
  .journey li {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
