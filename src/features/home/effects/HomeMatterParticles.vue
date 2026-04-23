<template>
  <canvas ref="canvasRef" class="home-matter-canvas" aria-hidden="true" />
</template>

<script setup lang="ts">
import { inject, nextTick, onMounted, onUnmounted, ref, type Ref } from 'vue'
import { useHomeMatterParticles } from './useHomeMatterParticles'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const rootRef = inject<Ref<HTMLElement | null>>('homeRoot')

let cleanup: (() => void) | undefined

onMounted(async () => {
  await nextTick()
  if (!rootRef?.value || !canvasRef.value) return
  cleanup = useHomeMatterParticles(canvasRef, rootRef)
})

onUnmounted(() => {
  cleanup?.()
})
</script>

<style lang="less" scoped>
.home-matter-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 40;
}
</style>
