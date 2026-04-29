import Matter from 'matter-js'
import type { Body as MatterBody } from 'matter-js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Ref } from 'vue'

const HITBOX_SELECTOR = '[data-matter-hitbox]'
const MAX_PARTICLES = 50
const SPAWN_ACC_SCALE = 0.001
const SCROLL_VEL_THRESHOLD = 60

/**
 * Matter.js + Canvas：滚动向下时从视口底部生成小方块，与带 data-matter-hitbox 的区域碰撞；停滚后受重力下落。
 * 与 gsap-frameworks 一致：在 DOM 就绪后创建，返回的函数用于卸载时 revert ScrollTrigger 并销毁引擎。
 */
export function useHomeMatterParticles(
  canvasRef: Ref<HTMLCanvasElement | null>,
  rootRef: Ref<HTMLElement | null>,
): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const canvas = canvasRef.value
  const root = rootRef.value
  if (!canvas || !root) {
    return () => {}
  }

  const ctx2d = canvas.getContext('2d')
  if (!ctx2d) {
    return () => {}
  }

  const scopeRoot: HTMLElement = root
  const cvs: HTMLCanvasElement = canvas
  const ctx: CanvasRenderingContext2D = ctx2d

  let width = window.innerWidth
  let height = window.innerHeight
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  const engine = Matter.Engine.create({ enableSleeping: false, gravity: { x: 0, y: 0.85 } })
  const { world } = engine

  let groundBody = Matter.Bodies.rectangle(width / 2, height + 50, width * 2, 100, {
    isStatic: true,
    label: 'ground',
  })
  Matter.Composite.add(world, groundBody)

  type HitboxPair = { el: HTMLElement; body: MatterBody }
  let hitboxPairs: HitboxPair[] = []

  /** 同步碰撞区域 */
  function syncHitboxes() {
    const els = [...scopeRoot.querySelectorAll<HTMLElement>(HITBOX_SELECTOR)]

    const needRebuild =
      els.length !== hitboxPairs.length ||
      els.some((el, i) => hitboxPairs[i]?.el !== el)

    if (needRebuild) {
      hitboxPairs.forEach(({ body }) => Matter.Composite.remove(world, body))
      hitboxPairs = []
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.width < 2 || r.height < 2) return
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const b = Matter.Bodies.rectangle(cx, cy, r.width, r.height, {
          isStatic: true,
          label: 'hitbox',
        })
        Matter.Composite.add(world, b)
        hitboxPairs.push({ el, body: b })
      })
      return
    }

    els.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      const pair = hitboxPairs[i]
      if (!pair || r.width < 2 || r.height < 2) return
      Matter.Body.setPosition(pair.body, {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
      })
    })
  }

  /** 调整画布尺寸 */
  function resizeCanvas() {
    width = window.innerWidth
    height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    cvs.width = Math.floor(width * dpr)
    cvs.height = Math.floor(height * dpr)
    cvs.style.width = `${width}px`
    cvs.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    Matter.Composite.remove(world, groundBody)
    groundBody = Matter.Bodies.rectangle(width / 2, height + 50, width * 2, 100, {
      isStatic: true,
      label: 'ground',
    })
    Matter.Composite.add(world, groundBody)

    syncHitboxes()
  }

  resizeCanvas()

  let spawnAccumulator = 0
  let lastScrollVelocity = 0

  const gsapCtx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: scopeRoot,
      start: 'top top',
      end: 'max',
      onUpdate: (self) => {
        lastScrollVelocity = self.getVelocity()
        if (lastScrollVelocity > SCROLL_VEL_THRESHOLD) {
          spawnAccumulator += lastScrollVelocity * SPAWN_ACC_SCALE
        }
      },
    })
  }, scopeRoot)

  /** 创建粒子 */
  function spawnParticle() {
    const s = 4 + Math.random() * 6
    const x = 12 + Math.random() * (width - 24)
    const y = height + s

    const body = Matter.Bodies.circle(x, y, s, {
      frictionAir: 0.018,
      restitution: 0.42,
      friction: 0.15,
      label: 'particle',
      angle: Math.random() * Math.PI,
    })

    const up = 6 + Math.random() * 8 + Math.min(Math.abs(lastScrollVelocity) * 0.025, 22)
    Matter.Body.setVelocity(body, {
      x: (Math.random() - 0.5) * 5,
      y: -up,
    })

    Matter.Composite.add(world, body)
  }

  /** 移除超出视口的粒子 */
  function cullParticles() {
    const bodies = Matter.Composite.allBodies(world)
    bodies.forEach((b: MatterBody) => {
      if (b.label !== 'particle') return
      if (b.position.y > height + 120 || b.position.x < -80 || b.position.x > width + 80) {
        Matter.Composite.remove(world, b)
      }
    })
  }

  /** 超过上限时移除最早创建的粒子，使总数 ≤ MAX_PARTICLES（Matter 的 body.id 递增） */
  function enforceParticleCap() {
    const particles = Matter.Composite.allBodies(world).filter((b: MatterBody) => b.label === 'particle')
    if (particles.length <= MAX_PARTICLES) return
    particles.sort((a, b) => a.id - b.id)
    const excess = particles.length - MAX_PARTICLES
    for (let i = 0; i < excess; i++) {
      Matter.Composite.remove(world, particles[i])
    }
  }

  /** 绘制粒子 */
  function draw() {
    ctx.clearRect(0, 0, width, height)
    const bodies = Matter.Composite.allBodies(world)
    ctx.fillStyle = 'rgba(255, 255, 255,0.5)'
    // ctx.strokeStyle = 'rgb(255, 255, 255)'
    // ctx.lineWidth = 1

    bodies.forEach((b: MatterBody) => {
      if (b.label !== 'particle') return
      const verts = b.vertices
      ctx.beginPath()
      verts.forEach((v: { x: number; y: number }, i: number) => {
        if (i === 0) ctx.moveTo(v.x, v.y)
        else ctx.lineTo(v.x, v.y)
      })
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    })
  }

  let raf = 0

  const loop = () => {
    const steps = Math.min(3, Math.floor(spawnAccumulator))
    for (let i = 0; i < steps; i++) {
      spawnParticle()
      spawnAccumulator -= 1
    }
    if (spawnAccumulator > 0) spawnAccumulator -= 0.35

    enforceParticleCap()

    syncHitboxes()
    Matter.Engine.update(engine, 1000 / 60)
    cullParticles()
    enforceParticleCap()
    draw()
    raf = requestAnimationFrame(loop)
  }

  const onResize = () => {
    resizeCanvas()
    ScrollTrigger.refresh()
  }

  window.addEventListener('resize', onResize)
  raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', onResize)
    gsapCtx.revert()
    hitboxPairs.forEach(({ body }) => Matter.Composite.remove(world, body))
    hitboxPairs = []
    Matter.Composite.clear(world, false)
    Matter.Engine.clear(engine)
  }
}
