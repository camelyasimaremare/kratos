<script setup>
import Icon from './Icon.vue'

defineProps({
  item: { type: Object, required: true },
})
</script>

<template>
  <article class="feature glass-dark">
    <span class="feature__icon"><Icon :name="item.icon" :size="24" /></span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.text }}</p>
  </article>
</template>

<style scoped>
.feature {
  padding: 30px 26px;
  border-radius: var(--radius-lg);
  transition:
    transform 0.4s var(--ease),
    border-color 0.4s var(--ease),
    background 0.4s var(--ease);
}
.feature:hover {
  transform: translateY(-6px);
  border-color: rgba(245, 185, 0, 0.45);
  background: rgba(255, 255, 255, 0.085);
}
.feature__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 22px;
  border-radius: 14px;
  background: var(--yellow);
  color: var(--charcoal);
}
.feature h3 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
}
.feature p {
  margin-top: 10px;
  font-size: 0.93rem;
  color: var(--text-on-dark);
}
</style>
