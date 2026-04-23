import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ComponentPublicInstance, Ref } from 'vue'

gsap.registerPlugin(ScrollTrigger)

/** 子区块组件 ref：挂载后可通过 $el 取根 DOM */
export type HomeSectionRef = Ref<ComponentPublicInstance | null>

export interface HomeAnimationRefs {
  /** 整页根节点：作为 gsap.context 的 scope，限制内部字符串选择器作用域 */
  root: Ref<HTMLElement | null>
  hero: HomeSectionRef
  intro: HomeSectionRef
  articles: HomeSectionRef
  footer: HomeSectionRef
}

function sectionEl(ref: HomeSectionRef): HTMLElement | null {
  const inst = ref.value
  const el = inst?.$el
  return el instanceof HTMLElement ? el : null
}

/**
 * 集中注册首页滚动动画；返回的函数在组件 onUnmounted 中调用以 revert 上下文、回收 ScrollTrigger。
 */
export function useHomeAnimation(refs: HomeAnimationRefs): () => void {
  const root = refs.root.value
  if (!root) {
    return () => {}
  }

  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const ctx = gsap.context(() => {
    const heroEl = sectionEl(refs.hero)
    const introEl = sectionEl(refs.intro)
    const articlesEl = sectionEl(refs.articles)
    const footerEl = sectionEl(refs.footer)

    if (heroEl) {
      gsap.to(heroEl, {
        opacity: 0,
        scale: 0.9,
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      const hint = heroEl.querySelector('.scroll-hint')
      if (hint instanceof HTMLElement) {
        gsap.to(hint, {
          opacity: 0,
          y: 12,
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'center top',
            scrub: true,
          },
        })
      }
    }

    if (introEl) {
      gsap.from('.intro-text-line', {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        scrollTrigger: {
          trigger: introEl,
          start: 'top 80%',
          end: 'top 30%',
          scrub: true,
        },
      })

      const parallaxBg = introEl.querySelector('.intro-parallax-bg')
      if (parallaxBg instanceof HTMLElement) {
        gsap.fromTo(
          parallaxBg,
          { backgroundPositionY: '0%' },
          {
            backgroundPositionY: '30%',
            ease: 'none',
            scrollTrigger: {
              trigger: introEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }
    }

    if (articlesEl) {
      gsap.fromTo(
        articlesEl,
        {
          opacity: 0,
          y: 120,
          filter: 'blur(12px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: articlesEl,
            start: 'top 80%',
            end: 'top 30%',
            scrub: true,
          },
        },
      )

      gsap.from('.article-card', {
        opacity: 0,
        y: 60,
        stagger: 0.12,
        scrollTrigger: {
          trigger: articlesEl,
          start: 'top 75%',
          end: 'top 35%',
          scrub: true,
        },
      })
    }

    if (footerEl) {
      gsap.from(footerEl, {
        opacity: 0,
        y: 80,
        scrollTrigger: {
          trigger: footerEl,
          start: 'top 90%',
          end: 'top 50%',
          scrub: true,
        },
      })
    }
  }, root)

  return () => {
    ctx.revert()
  }
}
