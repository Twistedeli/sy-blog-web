<template>
  <section class="home-footer">
    <h2 class="home-footer-title"><span data-matter-hitbox>欢迎交流</span></h2>
    <p class="home-footer-desc"><span data-matter-hitbox>留言、邮件或关注更新。</span></p>
    <RouterLink class="home-footer-link" to="/article">
      <el-button type="primary">浏览文章</el-button>
    </RouterLink>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style lang="less" scoped>
.home-footer {
  min-height: 40vh;
  padding: 40px 15px calc(60px + 80px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  border-top: 1px solid var(--border);
  box-sizing: border-box;
}

.home-footer-title {
  margin: 0;
}

.home-footer-desc {
  margin: 0;
  color: var(--text);
  max-width: 280px;
}

.home-footer-link {
  text-decoration: none;
}
</style>
