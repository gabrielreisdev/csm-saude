import { onMounted, onBeforeUnmount, nextTick } from 'vue'

export function useScrollReveal() {
  let observer = null

  function initReveal() {
    if (typeof window === 'undefined') return

    const elements = document.querySelectorAll('[data-reveal="up"]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('reveal-ready')
      return
    }

    if (elements.length && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('reveal-ready')
      observer?.disconnect()

      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              obs.unobserve(entry.target)
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  entry.target.classList.add('is-visible')
                })
              })
            }
          })
        },
        { threshold: 0.12 }
      )

      requestAnimationFrame(() => {
        elements.forEach((el) => observer?.observe(el))
      })
    }
  }

  onMounted(async () => {
    await nextTick()
    initReveal()
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return { initReveal }
}
