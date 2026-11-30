<script setup>
import { ref, computed } from 'vue'
import { projects, smallerWork } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.vue'

const filters = ['All', 'PHP', 'Laravel', 'Firestore', 'JavaScript', 'Payments', 'Google Cloud']
const paymentTags = ['ECPay', 'LINE Pay', 'Stripe', 'NewebPay']
const cloudTags = ['Google Cloud', 'Cloud Run', 'Secret Manager']

const active = ref('All')

function matches(project, filter) {
  if (filter === 'All') return true
  if (filter === 'Payments') return project.stack.some((s) => paymentTags.includes(s))
  if (filter === 'Google Cloud') return project.stack.some((s) => cloudTags.includes(s))
  if (filter === 'Firestore') return project.stack.some((s) => s.startsWith('Fire'))
  return project.stack.includes(filter)
}

const visible = computed(() => projects.filter((p) => matches(p, active.value)))
</script>

<template>
  <section id="projects" class="projects">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">// projects</span>
        <h2>Selected work</h2>
        <p>Client and employer names are left out. Each card covers the problem, my role, the stack and the decisions that mattered.</p>
      </div>

      <div class="filters" role="group" aria-label="Filter projects by technology">
        <button
          v-for="f in filters"
          :key="f"
          type="button"
          :class="['filter', { on: active === f }]"
          :aria-pressed="active === f"
          @click="active = f"
        >
          {{ f }}
        </button>
      </div>

      <TransitionGroup name="fade" tag="div" class="list">
        <ProjectCard v-for="p in visible" :key="p.id" :project="p" />
      </TransitionGroup>

      <div class="smaller card">
        <h3>Smaller work worth listing</h3>
        <ul>
          <li v-for="item in smallerWork" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: var(--surface-2);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.filter {
  font-family: var(--mono);
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  cursor: pointer;
}

.filter:hover {
  color: var(--text);
}

.filter.on {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
}

.list {
  display: grid;
  gap: 16px;
}

.smaller {
  margin-top: 32px;
  padding: 24px 28px;
}

.smaller h3 {
  font-size: 17px;
  margin-bottom: 12px;
}

.smaller ul {
  margin: 0;
  padding-left: 20px;
  color: var(--muted);
}

.smaller li + li {
  margin-top: 6px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
.fade-leave-active {
  position: absolute;
  visibility: hidden;
}
</style>
