<script setup>
import SmartImage from './SmartImage.vue'
import Icon from './Icon.vue'
import { company, heroHighlights } from '../data/site'
</script>

<template>
  <section id="home" class="hero">
    <SmartImage
      class="hero__bg"
      src="/images/hero-excavator.jpg"
      alt="Excavator working on a large construction site"
      eager
      :icon-size="44"
    />
    <div class="hero__overlay"></div>

    <div class="container hero__inner">
      <div class="hero__content">
        <span class="eyebrow eyebrow--on-dark hero__fade" style="--d: 0.1s">
          {{ company.tagline }}
        </span>
        <h1 class="hero__title hero__fade" style="--d: 0.2s">
          Power Your Projects With <em>Heavy-Duty</em> Performance
        </h1>
        <p class="hero__text hero__fade" style="--d: 0.35s">
          {{ company.description }}
        </p>
        <div class="hero__actions hero__fade" style="--d: 0.5s">
          <a href="#equipment" class="btn btn--primary">
            Explore Equipment <Icon name="arrow-right" :size="18" />
          </a>
          <a href="#contact" class="btn btn--ghost">Contact Us</a>
        </div>
      </div>

      <ul class="hero__panel glass-dark hero__fade" style="--d: 0.65s" aria-label="Key strengths">
        <li v-for="item in heroHighlights" :key="item.title" class="hero__panel-item">
          <span class="hero__panel-icon"><Icon :name="item.icon" :size="20" /></span>
          <span>
            <strong>{{ item.title }}</strong>
            <small>{{ item.text }}</small>
          </span>
        </li>
      </ul>
    </div>

    <a href="#about" class="hero__scroll" aria-label="Scroll to About section">
      <span></span>
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-h) + 56px) 0 112px;
  background: var(--charcoal);
  color: var(--offwhite);
  overflow: hidden;
}
.hero__bg {
  position: absolute;
  inset: 0;
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(23, 23, 23, 0.93) 0%, rgba(23, 23, 23, 0.72) 48%, rgba(23, 23, 23, 0.3) 100%),
    linear-gradient(0deg, rgba(23, 23, 23, 0.85) 0%, transparent 38%);
}
.hero__inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.8fr);
  align-items: end;
  gap: 48px;
}
.hero__title {
  margin-top: 20px;
  font-family: var(--font-display);
  font-size: clamp(2.9rem, 7.4vw, 6rem);
  font-weight: 700;
  line-height: 0.95;
  text-transform: uppercase;
  letter-spacing: 0.005em;
}
.hero__title em {
  font-style: normal;
  color: var(--yellow);
}
.hero__text {
  max-width: 540px;
  margin-top: 24px;
  font-size: 1.1rem;
  color: var(--text-on-dark);
}
.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;
}

.hero__panel {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: var(--radius);
}
.hero__panel-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 14px;
  border-radius: 12px;
  transition: background 0.3s var(--ease);
}
.hero__panel-item:hover {
  background: rgba(255, 255, 255, 0.06);
}
.hero__panel-item + .hero__panel-item {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.hero__panel-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(245, 185, 0, 0.14);
  color: var(--yellow);
}
.hero__panel-item strong {
  display: block;
  font-size: 0.98rem;
  font-weight: 600;
}
.hero__panel-item small {
  display: block;
  font-size: 0.82rem;
  color: var(--text-on-dark);
}

.hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 28px;
  z-index: 2;
  width: 26px;
  height: 42px;
  margin-left: -13px;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  border-radius: 14px;
}
.hero__scroll span {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 3px;
  height: 8px;
  margin-left: -1.5px;
  border-radius: 2px;
  background: var(--yellow);
  animation: scroll-dot 1.8s var(--ease) infinite;
}
@keyframes scroll-dot {
  0% { transform: translateY(0); opacity: 1; }
  70% { transform: translateY(14px); opacity: 0; }
  100% { transform: translateY(0); opacity: 0; }
}

/* entrance animation */
.hero__fade {
  opacity: 0;
  transform: translateY(22px);
  animation: hero-in 0.9s var(--ease) forwards;
  animation-delay: var(--d, 0s);
}
@keyframes hero-in {
  to { opacity: 1; transform: none; }
}

@media (max-width: 960px) {
  .hero__inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero__panel {
    max-width: 520px;
  }
  .hero__overlay {
    background:
      linear-gradient(180deg, rgba(23, 23, 23, 0.72) 0%, rgba(23, 23, 23, 0.86) 100%);
  }
}
@media (max-width: 560px) {
  .hero {
    padding-bottom: 96px;
  }
  .hero__actions .btn {
    flex: 1 1 100%;
  }
  .hero__scroll {
    display: none;
  }
}
</style>
