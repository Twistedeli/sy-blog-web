<template>
  <section id="articles" class="home-articles">
    <h2 class="home-articles-heading"><span data-matter-hitbox>精选文章</span></h2>
    <el-row :gutter="20">
      <el-col v-for="i in 6" :key="i" :xs="24" :sm="12" :md="8">
        <el-card class="article-card" shadow="hover">
          <template #header>
            <span>文章 {{ i }}</span>
          </template>
          <p class="article-card-excerpt">摘要占位，后续可接入接口数据。</p>
        </el-card>
      </el-col>
    </el-row>
  </section>
</template>

<style lang="less" scoped>
.home-articles {
  min-height: 80vh;
  box-sizing: border-box;
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 20px 64px;
}

.home-articles-heading {
  margin-bottom: 20px;
}

.article-card {
  margin-bottom: 20px;
  transition: transform 0.3s ease;
  text-align: left;
}

.article-card:hover {
  transform: translateY(-6px);
}

.article-card-excerpt {
  margin: 0;
  font-size: 16px;
  color: var(--text);
}
</style>
