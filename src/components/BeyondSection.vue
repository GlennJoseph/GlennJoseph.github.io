<script setup>
import { hobbies } from '../data/portfolio.js'

const icons = {
  play: 'M10 8.5v7l6-3.5-6-3.5zM3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z',
  gamepad:
    'M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 1.9L9 15h6l1.6 1.9A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z',
  globe:
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
}
</script>

<template>
  <section id="beyond">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">// beyond code</span>
        <h2>When I'm not shipping</h2>
        <p>Video, games and maps. Some of it feeds back into the work, most of it is just fun.</p>
      </div>
      <div class="grid">
        <article v-for="h in hobbies" :key="h.title" class="hobby card">
          <span class="icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path :d="icons[h.icon]" />
            </svg>
          </span>
          <h3>{{ h.title }}</h3>
          <p>{{ h.body }}</p>
          <a v-if="h.href" :href="h.href" target="_blank" rel="noopener" class="more">{{ h.cta }} &rarr;</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.hobby {
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-text);
  margin-bottom: 16px;
}

.hobby:first-child .icon {
  background: rgba(255, 62, 165, 0.15);
  color: var(--accent-2);
}

h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

p {
  margin: 0;
  color: var(--muted);
  font-size: 15px;
  flex: 1;
}

.more {
  margin-top: 16px;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  color: var(--accent-2);
}

.more:hover {
  text-decoration: underline;
}
</style>
