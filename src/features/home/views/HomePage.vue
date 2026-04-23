<template>
  <div ref="rootRef" class="home-page">
    <HomeMatterParticles />
    <HomeTopNav />
    <HeroSection ref="heroRef" />
    <IntroSection ref="introRef" />
    <ArticlesSection ref="articlesRef" />
    <FooterSection ref="footerRef" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, provide, ref } from 'vue'
import HeroSection from '../sections/HeroSection.vue'
import IntroSection from '../sections/IntroSection.vue'
import ArticlesSection from '../sections/ArticlesSection.vue'
import FooterSection from '../sections/FooterSection.vue'
import HomeTopNav from './HomeTopNav.vue'
import HomeMatterParticles from '../effects/HomeMatterParticles.vue'
import { useHomeAnimation } from '../animations/useHomeAnimation'

const rootRef = ref<HTMLElement | null>(null)
provide('homeRoot', rootRef)
const heroRef = ref<InstanceType<typeof HeroSection> | null>(null)
const introRef = ref<InstanceType<typeof IntroSection> | null>(null)
const articlesRef = ref<InstanceType<typeof ArticlesSection> | null>(null)
const footerRef = ref<InstanceType<typeof FooterSection> | null>(null)

let cleanup: (() => void) | undefined

onMounted(async () => {
  await nextTick()
  cleanup = useHomeAnimation({
    root: rootRef,
    hero: heroRef,
    intro: introRef,
    articles: articlesRef,
    footer: footerRef,
  })
})

onUnmounted(() => {
  cleanup?.()
})
</script>

<style lang="less" scoped>
.home-page {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  overflow-x: clip;
  text-align: center;
}
</style>
