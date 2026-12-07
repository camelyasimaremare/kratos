<script setup>
import Icon from './Icon.vue'
import { services } from '../data/services'
</script>

<template>
  <section id="services" class="section section--soft section--glow services">
    <div class="container">
      <div class="section-head section-head--center" v-reveal>
        <span class="eyebrow">Our Services</span>
        <h2 class="section-title">Complete Support, <em>End to End</em></h2>
        <p class="section-lead">
          More than equipment — we provide the services that keep your project productive from
          mobilisation to completion.
        </p>
      </div>

      <div class="services__grid">
        <article
          v-for="(s, i) in services"
          :key="s.title"
          class="service glass-light"
          v-reveal="i * 90"
        >
          <span class="service__num">0{{ i + 1 }}</span>
          <span class="service__icon"><Icon :name="s.icon" :size="26" /></span>
          <h3 class="service__title">{{ s.title }}</h3>
          <p class="service__text">{{ s.text }}</p>
          <ul class="service__points">
            <li v-for="p in s.points" :key="p">
              <Icon name="check" :size="15" /> {{ p }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}
.service {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 34px 28px 30px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition:
    transform 0.4s var(--ease),
    box-shadow 0.4s var(--ease),
    background 0.4s var(--ease);
}
.service::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 3px;
  background: var(--yellow);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}
.service:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: var(--shadow);
}
.service:hover::after {
  transform: scaleX(1);
}
.service__num {
  position: absolute;
  top: 22px;
  right: 24px;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: rgba(23, 23, 23, 0.16);
}
.service__icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  margin-bottom: 24px;
  border-radius: 16px;
  background: var(--charcoal);
  color: var(--yellow);
  transition: transform 0.4s var(--ease);
}
.service:hover .service__icon {
  transform: rotate(-6deg) scale(1.06);
}
.service__title {
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
}
.service__text {
  margin-top: 12px;
  font-size: 0.95rem;
  color: var(--text-body);
}
.service__points {
  display: grid;
  gap: 8px;
  margin-top: 22px;
  padding-top: 20px;
  border-top: 1px solid rgba(23, 23, 23, 0.1);
  font-size: 0.86rem;
  font-weight: 500;
}
.service__points li {
  display: flex;
  align-items: center;
  gap: 8px;
}
.service__points svg {
  flex: none;
  color: var(--yellow-dark);
}

@media (max-width: 1100px) {
  .services__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .services__grid {
    grid-template-columns: 1fr;
  }
  .service {
    padding: 28px 22px 26px;
  }
}
</style>
