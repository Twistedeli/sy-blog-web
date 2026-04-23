<template>
  <header class="home-top-nav">
    <RouterLink class="brand" to="/">Blog</RouterLink>
    <nav class="links" aria-label="主导航">
      <RouterLink
        class="nav-link"
        to="/"
        :class="{ 'is-active': isHome }"
      >
        首页
      </RouterLink>
      <RouterLink class="nav-link" to="/article">文章</RouterLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isHome = computed(() => route.path === '/' || route.path === '/home')
</script>

<style lang="less" scoped>
.home-top-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-bottom: 1px solid var(--border);
  background: transparent;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.brand {
  font-weight: 600;
  font-size: 18px;
  color: var(--text-h);
  text-decoration: none;
  letter-spacing: -0.02em;
}

.links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-link {
  font-size: 16px;
  color: var(--text-h);
  text-decoration: none;
  opacity: 0.88;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }

  &.is-active,
  &.router-link-active {
    opacity: 1;
    color: var(--accent);
  }
}

.nav-link-muted {
  color: var(--text);
  cursor: default;
  opacity: 0.55;
}
</style>
