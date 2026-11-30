<script setup>
import { ref } from 'vue'
import { profile } from '../data/portfolio.js'

const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#beyond', label: 'Beyond code' },
  { href: '#contact', label: 'Contact' },
]

const open = ref(false)
</script>

<template>
  <header class="header">
    <div class="container bar">
      <a href="#top" class="brand" @click="open = false">
        <span>{{ profile.name }}<span class="dot">.</span></span>
      </a>

      <nav :class="['nav', { open }]" aria-label="Main">
        <a v-for="item in nav" :key="item.href" :href="item.href" @click="open = false">
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(7, 6, 11, 0.75);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  gap: 16px;
}

.brand {
  font-weight: 800;
  font-size: 20px;
  color: var(--text);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.dot {
  color: var(--accent-2);
}

.nav {
  display: flex;
  gap: 4px;
}

.nav a {
  color: var(--muted);
  text-decoration: none;
  font-size: 15px;
  padding: 6px 12px;
  border-radius: 8px;
}

.nav a:hover {
  color: var(--text);
  background: var(--surface-2);
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cv {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--accent);
  color: var(--text);
  text-decoration: none;
}

.cv:hover {
  background: var(--accent);
}

.icon-btn {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
}

.menu {
  display: none;
}

@media (max-width: 820px) {
  .menu {
    display: grid;
  }
  .nav {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 8px 16px 16px;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
  }
  .nav.open {
    display: flex;
  }
  .nav a {
    padding: 12px;
  }
}
</style>
