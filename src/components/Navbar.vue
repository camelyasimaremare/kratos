<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import BrandLogo from './BrandLogo.vue'
import Icon from './Icon.vue'
import { navLinks } from '../data/site'

const scrolled = ref(false)
const open = ref(false)
const active = ref('home')
let observer = null

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}
const onResize = () => {
  if (window.innerWidth > 960) open.value = false
}
const onKey = (e) => {
  if (e.key === 'Escape') open.value = false
}

// kunci scroll body saat menu mobile terbuka
watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKey)

  // scroll-spy: tandai link sesuai section yang sedang terlihat
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  navLinks.forEach(({ id }) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKey)
  if (observer) observer.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="container nav__inner">
      <BrandLogo tone="light" />

      <nav class="nav__links" aria-label="Main navigation">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav__link"
          :class="{ 'is-active': active === link.id }"
        >
          {{ link.label }}
        </a>
      </nav>

      <a href="#contact" class="btn btn--primary btn--sm nav__cta">
        Get in Touch <Icon name="arrow-right" :size="16" />
      </a>

      <button
        class="nav__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
        @click="open = !open"
      >
        <Icon :name="open ? 'close' : 'menu'" :size="24" />
      </button>
    </div>

    <!-- Mobile menu -->
    <div id="mobile-menu" class="nav__mobile" :aria-hidden="!open">
      <div class="container nav__mobile-inner">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav__mobile-link"
          :class="{ 'is-active': active === link.id }"
          :tabindex="open ? 0 : -1"
          @click="open = false"
        >
          {{ link.label }}
        </a>
        <a
          href="#contact"
          class="btn btn--primary nav__mobile-cta"
          :tabindex="open ? 0 : -1"
          @click="open = false"
        >
          Get in Touch <Icon name="arrow-right" :size="16" />
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  border-bottom: 1px solid transparent;
  background: rgba(23, 23, 23, 0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition:
    background 0.35s var(--ease),
    border-color 0.35s var(--ease),
    box-shadow 0.35s var(--ease);
}
.nav.is-scrolled,
.nav.is-open {
  background: rgba(23, 23, 23, 0.82);
  border-bottom-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
}
.nav__inner {
  height: var(--nav-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.nav__links {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-inline: auto;
}
.nav__link {
  position: relative;
  padding: 8px 14px;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(245, 245, 242, 0.78);
  transition: color 0.25s var(--ease);
}
.nav__link::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 2px;
  height: 2px;
  border-radius: 2px;
  background: var(--yellow);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease);
}
.nav__link:hover,
.nav__link.is-active {
  color: var(--white);
}
.nav__link:hover::after,
.nav__link.is-active::after {
  transform: scaleX(1);
}

.nav__toggle {
  display: none;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: var(--offwhite);
  transition: background 0.25s var(--ease);
}
.nav__toggle:hover {
  background: rgba(255, 255, 255, 0.14);
}

/* Mobile panel */
.nav__mobile {
  display: none;
}

@media (max-width: 960px) {
  .nav__links,
  .nav__cta {
    display: none;
  }
  .nav__toggle {
    display: grid;
  }
  .nav__inner {
    justify-content: space-between;
  }
  .nav__mobile {
    display: block;
    max-height: 0;
    overflow: hidden;
    visibility: hidden;
    opacity: 0;
    transition:
      max-height 0.45s var(--ease),
      opacity 0.3s var(--ease),
      visibility 0.45s;
  }
  .nav.is-open .nav__mobile {
    max-height: calc(100vh - var(--nav-h));
    visibility: visible;
    opacity: 1;
    overflow-y: auto;
  }
  .nav__mobile-inner {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 8px;
    padding-bottom: 28px;
  }
  .nav__mobile-link {
    display: flex;
    align-items: center;
    min-height: 52px;
    padding: 0 6px;
    font-size: 1.05rem;
    font-weight: 500;
    color: rgba(245, 245, 242, 0.85);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .nav__mobile-link.is-active {
    color: var(--yellow);
  }
  .nav__mobile-cta {
    margin-top: 18px;
    width: 100%;
  }
}
</style>
