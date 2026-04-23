<template>
  <section class="home-hero">
    <div class="home-hero-bg" aria-hidden="true">
      <div class="home-hero-bg-blobs" />
      <div class="home-hero-bg-grid" />
    </div>

    <div class="home-hero-inner">
      <p class="home-hero-kicker"><span data-matter-hitbox>个人博客</span></p>
      <h1 class="home-hero-title"><span data-matter-hitbox>记录与折腾</span></h1>
      <p class="home-hero-subtitle"><span data-matter-hitbox>技术 · 工程 · 偶尔生活</span></p>
      <div class="home-hero-actions">
        <RouterLink class="hero-btn hero-btn-primary" to="/article">文章列表</RouterLink>
        <a class="hero-btn hero-btn-ghost" href="#intro">向下看看</a>
      </div>
    </div>

    <a class="scroll-hint" href="#intro" aria-label="滚动到下一屏">
      <span class="scroll-hint-mouse" />
      <span class="scroll-hint-text">SCROLL</span>
    </a>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style lang="less" scoped>
.home-hero {
  position: relative;
  min-height: 100svh;
  height: 100vh;
  width: 100%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 80px 20px 64px;
}

.home-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
}

.home-hero-bg-blobs {
  position: absolute;
  inset: -40%;
  background:
    radial-gradient(ellipse 50% 40% at 20% 30%, var(--accent-bg), transparent 55%),
    radial-gradient(ellipse 45% 35% at 85% 20%, rgba(59, 130, 246, 0.12), transparent 50%),
    radial-gradient(ellipse 60% 50% at 50% 100%, rgba(168, 85, 247, 0.08), transparent 55%);
  opacity: 0.95;
}

.home-hero-bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(color-mix(in srgb, var(--border) 35%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--border) 35%, transparent) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%);
  opacity: 0.45;
}

.home-hero-inner {
  position: relative;
  z-index: 1;
  max-width: 576px;
  text-align: center;
}

.home-hero-kicker {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
}

.home-hero-title {
  margin: 0;
  font-size: clamp(32px, 7vw, 52px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.3;
  color: var(--text-h);
}

.home-hero-subtitle {
  margin: 16px 0 0;
  font-size: 17px;
  color: var(--text);
}

.home-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 32px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 20px;
  border-radius: 999px;
  font-size: 16px;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.hero-btn-primary {
  background: var(--accent);
  color: #fff;
  border: 1px solid transparent;
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 35%, transparent);

  &:hover {
    transform: translateY(-2px);
  }
}

.hero-btn-ghost {
  border: 1px solid var(--border);
  color: var(--text-h);
  background: color-mix(in srgb, var(--bg) 55%, transparent);

  &:hover {
    border-color: var(--accent-border);
    transform: translateY(-2px);
  }
}

.scroll-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: var(--text);
  opacity: 0.65;
  font-size: 10px;
  letter-spacing: 0.18em;
  animation: scroll-hint-float 2.4s ease-in-out infinite;

  &:hover {
    opacity: 1;
    color: var(--text-h);
  }
}

.scroll-hint-mouse {
  width: 22px;
  height: 34px;
  border: 2px solid color-mix(in srgb, var(--text) 45%, transparent);
  border-radius: 12px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 7px;
    left: 50%;
    width: 3px;
    height: 6px;
    border-radius: 2px;
    background: var(--accent);
    transform: translateX(-50%);
    animation: scroll-hint-wheel 2.4s ease-in-out infinite;
  }
}

.scroll-hint-text {
  font-weight: 600;
}

@keyframes scroll-hint-float {
  0%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(6px);
  }
}

@keyframes scroll-hint-wheel {
  0% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  100% {
    opacity: 0.2;
    transform: translate(-50%, 10px);
  }
}
</style>
