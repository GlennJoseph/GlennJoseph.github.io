<script setup>
import { lessons } from '../data/portfolio.js'
</script>

<template>
  <section id="lessons">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">// lessons learned</span>
        <h2>Things production taught me</h2>
        <p>Short notes from real bugs and incidents. Each one cost time once so it does not have to again.</p>
      </div>
      <div class="grid">
        <article v-for="(l, i) in lessons" :key="l.title" class="lesson card">
          <div class="meta">
            <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="chip">{{ l.tag }}</span>
          </div>
          <h3>{{ l.title }}</h3>
          <p>{{ l.body }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.lesson {
  padding: 20px;
}

.meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.num {
  font-family: var(--mono);
  color: var(--accent-text);
  font-weight: 700;
}

h3 {
  font-size: 16px;
  margin-bottom: 6px;
}

p {
  margin: 0;
  color: var(--muted);
  font-size: 14.5px;
}
</style>
