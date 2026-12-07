<script setup>
import Icon from './Icon.vue'
import { whyChooseUs } from '../data/site'
</script>

<template>
  <section id="why-us" class="section section--dark why">
    <div class="why__bg" aria-hidden="true"></div>
    <div class="container why__grid">
      <div class="why__intro" v-reveal>
        <span class="eyebrow">Why Choose Us</span>
        <h2 class="section-title">The Partner Your Project <em>Can Rely On</em></h2>
        <p class="section-lead">
          We combine proven equipment with experienced people, so you get consistent results
          whatever the scale of your project.
        </p>
        <a href="#contact" class="btn btn--primary why__cta">
          Start Your Project <Icon name="arrow-right" :size="18" />
        </a>
      </div>

      <div class="why__cards">
        <article
          v-for="(item, i) in whyChooseUs"
          :key="item.title"
          class="why-card glass-dark"
          v-reveal="i * 90"
        >
          <span class="why-card__icon"><Icon :name="item.icon" :size="24" /></span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(50% 60% at 100% 0%, rgba(245, 185, 0, 0.13), transparent 70%),
    radial-gradient(40% 50% at 0% 100%, rgba(245, 185, 0, 0.07), transparent 70%),
    repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.018) 0 2px, transparent 2px 26px);
  pointer-events: none;
}
.why__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr);
  align-items: center;
  gap: 72px;
}
.why__cta {
  margin-top: 32px;
}
.why__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}
.why-card {
  padding: 30px 26px;
  border-radius: var(--radius-lg);
  transition:
    transform 0.4s var(--ease),
    border-color 0.4s var(--ease),
    background 0.4s var(--ease);
}
.why-card:hover {
  transform: translateY(-6px);
  border-color: rgba(245, 185, 0, 0.45);
  background: rgba(255, 255, 255, 0.085);
}
.why-card__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 22px;
  border-radius: 14px;
  background: var(--yellow);
  color: var(--charcoal);
}
.why-card h3 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
}
.why-card p {
  margin-top: 10px;
  font-size: 0.93rem;
  color: var(--text-on-dark);
}

@media (max-width: 1024px) {
  .why__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}
@media (max-width: 600px) {
  .why__cards {
    grid-template-columns: 1fr;
  }
  .why__cta {
    width: 100%;
  }
}
</style>
