<script setup>
import { skills } from '../data/portfolio.js'
</script>

<template>
  <section id="skills">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">// skills</span>
        <h2>What I work with</h2>
        <p>Strongest on PHP and Laravel, with a lot of time spent on data modeling, search and third-party integrations.</p>
      </div>
      <div class="groups">
        <div v-for="g in skills" :key="g.group" class="group card">
          <h3>{{ g.group }}</h3>
          <div class="chips">
            <span v-for="item in g.items" :key="item" class="chip">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.group {
  padding: 22px;
}

h3 {
  font-size: 16px;
  margin-bottom: 14px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 400px) {
  .groups {
    grid-template-columns: 1fr;
  }
}
</style>
