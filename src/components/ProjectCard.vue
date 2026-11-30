<script setup>
import { ref } from 'vue'

const props = defineProps({
  project: { type: Object, required: true },
})

// Featured projects start expanded so the strongest work is readable without clicking.
const expanded = ref(props.project.featured)
const bodyId = `project-${props.project.id}`
</script>

<template>
  <article class="project card">
    <header class="top">
      <div>
        <h3>{{ project.title }}</h3>
        <p class="sub">{{ project.subtitle }}</p>
      </div>
      <span class="role">{{ project.role }}</span>
    </header>

    <p class="problem"><strong>Problem.</strong> {{ project.problem }}</p>

    <div class="stack">
      <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
    </div>

    <button
      type="button"
      class="toggle"
      :aria-expanded="expanded"
      :aria-controls="bodyId"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'Hide details' : 'Show details' }}
      <svg :class="{ flip: expanded }" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <div v-show="expanded" :id="bodyId" class="body">
      <div>
        <h4>What I did</h4>
        <ul>
          <li v-for="h in project.highlights" :key="h">{{ h }}</li>
        </ul>
      </div>
      <div class="decisions">
        <h4>Key decisions</h4>
        <ul>
          <li v-for="d in project.decisions" :key="d">{{ d }}</li>
        </ul>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project {
  padding: 26px 28px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

h3 {
  font-size: 20px;
}

.sub {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 14px;
}

.role {
  flex-shrink: 0;
  font-family: var(--mono);
  font-size: 12.5px;
  padding: 4px 10px;
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--accent-text);
}

.problem {
  margin: 16px 0;
}

.problem strong {
  color: var(--accent-text);
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-text);
  font: inherit;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}

.toggle svg {
  transition: transform 0.2s ease;
}

.toggle svg.flip {
  transform: rotate(180deg);
}

.body {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 28px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px dashed var(--border);
}

h4 {
  margin: 0 0 10px;
  font-size: 13px;
  font-family: var(--mono);
  font-weight: 500;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

ul {
  margin: 0;
  padding-left: 18px;
  font-size: 15px;
}

li + li {
  margin-top: 8px;
}

.decisions {
  background: var(--surface-2);
  border-radius: 10px;
  padding: 16px 18px;
  align-self: start;
}

@media (max-width: 760px) {
  .project {
    padding: 20px;
  }
  .top {
    flex-direction: column;
    gap: 10px;
  }
  .body {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
