<template>
  <section id="intro" class="home-intro">
    <div class="intro-parallax-bg" aria-hidden="true" />
    <div class="home-intro-inner">
      <div class="intro-text">
        <p class="intro-text-line"><span data-matter-hitbox>这是一个技术博客</span></p>
        <p class="intro-text-line"><span data-matter-hitbox>分享架构与工程实践</span></p>
        <p class="intro-text-line"><span data-matter-hitbox>关注可维护性与扩展性</span></p>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped>
.home-intro {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 15px;
  overflow: hidden;
}

.intro-parallax-bg {
  position: absolute;
  inset: -20%;
  background: radial-gradient(
    ellipse 80% 60% at 50% 40%,
    var(--accent-bg),
    transparent 70%
  );
  background-size: 100% 100%;
  background-position: center 0%;
  pointer-events: none;
  z-index: 0;
}

.home-intro-inner {
  position: relative;
  z-index: 1;
  max-width: 360px;
  text-align: left;
}

.intro-text {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.intro-text-line {
  font-size: 18px;
  line-height: 1.5;
  color: var(--text-h);
  margin: 0;
}
</style>
