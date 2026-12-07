<script setup>
import SmartImage from './SmartImage.vue'
import Icon from './Icon.vue'

defineProps({
  item: { type: Object, required: true },
})
defineEmits(['details'])
</script>

<template>
  <article class="eq-card glass-dark">
    <div class="eq-card__media">
      <SmartImage :src="item.image" :alt="`${item.name} heavy equipment`" />
      <span class="eq-card__tag">{{ item.category }}</span>
    </div>
    <div class="eq-card__body">
      <h3 class="eq-card__title">{{ item.name }}</h3>
      <p class="eq-card__text">{{ item.description }}</p>
      <button type="button" class="eq-card__btn btn btn--outline btn--sm" @click="$emit('details', item)">
        View Details <Icon name="arrow-right" :size="16" />
      </button>
    </div>
  </article>
</template>

<style scoped>
.eq-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition:
    transform 0.4s var(--ease),
    border-color 0.4s var(--ease),
    box-shadow 0.4s var(--ease);
}
.eq-card:hover {
  transform: translateY(-8px);
  border-color: rgba(245, 185, 0, 0.45);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.5);
}
.eq-card__media {
  position: relative;
  aspect-ratio: 16 / 11;
  overflow: hidden;
}
.eq-card__media :deep(.smart-img) {
  position: absolute;
  inset: 0;
}
.eq-card__media :deep(img) {
  transition:
    opacity 0.6s var(--ease),
    transform 0.9s var(--ease);
}
.eq-card:hover .eq-card__media :deep(img) {
  transform: scale(1.06);
}
.eq-card__media::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 45%;
  background: linear-gradient(0deg, rgba(23, 23, 23, 0.55), transparent);
  pointer-events: none;
}
.eq-card__tag {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--charcoal);
  background: var(--yellow);
}
.eq-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px 24px 26px;
}
.eq-card__title {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  line-height: 1.05;
}
.eq-card__text {
  flex: 1;
  margin-top: 10px;
  font-size: 0.95rem;
  color: var(--text-on-dark);
}
.eq-card__btn {
  align-self: flex-start;
  margin-top: 22px;
}
</style>
