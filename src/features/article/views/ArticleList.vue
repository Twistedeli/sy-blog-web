<template>
    <div>
        <h1>文章列表</h1>
        <button @click="loadArticles">加载文章</button>
        <ul>
            <li v-for="item in list" :key="item.id">{{ item.title }}</li>
        </ul>

        <h1>创建文章</h1>
        <input type="text" v-model="title" placeholder="标题" />
        <input type="text" v-model="content" placeholder="内容" />
        <button @click="onCreateArticle">创建</button>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { getArticles } from '../../../api/article.api';
import { createArticle } from '../../../api/article.api';

const list = ref<any[]>([]);
const title = ref('');
const content = ref('');

const onCreateArticle = async () => {
  const res = await createArticle({ title: title.value, content: content.value, authorId: 1 });
  if (res.data.code === 200) {
    alert('创建成功');
    loadArticles();
  } else {
    alert('创建失败');
  }
};

const loadArticles = async () => {
  try {
    const res = await getArticles();
    list.value = res.data.content;
  } catch (e: unknown) {
    alert('加载失败');
  }
};
</script>
<style lang="less" scoped></style>