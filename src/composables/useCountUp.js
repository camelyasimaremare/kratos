import { ref, onMounted, onBeforeUnmount } from 'vue'

// Menghitung naik dari 0 ke `target` saat elemen terlihat di layar.
export function useCountUp(target, duration = 1600) {
  const el = ref(null)
  const value = ref(0)
  let observer = null
  let raf = 0

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const run = () => {
    if (reduce) {
      value.value = target
      return
    }
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      value.value = Math.round(target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
  }

  onMounted(() => {
    if (!el.value || typeof IntersectionObserver === 'undefined') {
      value.value = target
      return
    }
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el.value)
  })

  onBeforeUnmount(() => {
    if (observer) observer.disconnect()
    cancelAnimationFrame(raf)
  })

  return { el, value }
}
