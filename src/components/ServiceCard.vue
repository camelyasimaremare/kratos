<script setup>
import Icon from './Icon.vue'

defineProps({
  service: { type: Object, required: true },
  index: { type: Number, default: 0 },
})
</script>

<template>
  <article class="service glass-light">
    <span class="service__num">0{{ index + 1 }}</span>
    <span class="service__icon"><Icon :name="service.icon" :size="26" /></span>
    <h3 class="service__title">{{ service.title }}</h3>
    <p class="service__text">{{ service.text }}</p>
    <ul class="service__points">
      <li v-for="point in service.points" :key="point">
        <Icon name="check" :size="15" /> {{ point }}
      </li>
    </ul>
  </article>
</template>

<style scoped>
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
  inset: auto 0 0 0;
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
  flex: 1;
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
</style>
