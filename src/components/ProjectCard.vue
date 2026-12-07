<script setup>
import SmartImage from './SmartImage.vue'
import Icon from './Icon.vue'

defineProps({
  project: { type: Object, required: true },
})
defineEmits(['open'])
</script>

<template>
  <figure
    class="tile"
    tabindex="0"
    role="button"
    :aria-label="`View ${project.title}`"
    @click="$emit('open', project)"
    @keydown.enter="$emit('open', project)"
  >
    <SmartImage :src="project.image" :alt="`${project.title} project`" tone="light" />
    <div class="tile__shade"></div>
    <figcaption class="tile__caption">
      <span class="tile__cat">{{ project.category }}</span>
      <strong>{{ project.title }}</strong>
      <span class="tile__loc"><Icon name="map-pin" :size="14" /> {{ project.location }}</span>
    </figcaption>
    <span class="tile__arrow"><Icon name="expand" :size="18" /></span>
  </figure>
</template>

<style scoped>
.tile {
  position: relative;
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--lightgray);
  box-shadow: var(--shadow-sm);
  cursor: zoom-in;
  transition: box-shadow 0.4s var(--ease);
}
.tile:hover {
  box-shadow: var(--shadow);
}
.tile :deep(.smart-img) {
  position: absolute;
  inset: 0;
}
.tile :deep(img) {
  transition:
    opacity 0.6s var(--ease),
    transform 1s var(--ease);
}
.tile:hover :deep(img) {
  transform: scale(1.08);
}
.tile__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(23, 23, 23, 0.88) 0%, rgba(23, 23, 23, 0.1) 55%, transparent 100%);
  opacity: 0.78;
  transition: opacity 0.4s var(--ease);
  pointer-events: none;
}
.tile:hover .tile__shade {
  opacity: 1;
}
.tile__caption {
  position: absolute;
  inset: auto 0 0 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 22px 24px;
  color: var(--offwhite);
  transform: translateY(10px);
  transition: transform 0.45s var(--ease);
}
.tile:hover .tile__caption {
  transform: none;
}
.tile__cat {
  align-self: flex-start;
  margin-bottom: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--charcoal);
  background: var(--yellow);
}
.tile__caption strong {
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
}
.tile__loc {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--text-on-dark);
  opacity: 0;
  transition: opacity 0.4s var(--ease) 0.05s;
}
.tile:hover .tile__loc {
  opacity: 1;
}
.tile__arrow {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: var(--charcoal);
  background: var(--yellow);
  opacity: 0;
  transform: scale(0.7);
  transition:
    opacity 0.35s var(--ease),
    transform 0.45s var(--ease);
}
.tile:hover .tile__arrow {
  opacity: 1;
  transform: none;
}
/* perangkat sentuh: info selalu terlihat (bukan media query ukuran layar) */
@media (hover: none) {
  .tile__caption { transform: none; }
  .tile__loc { opacity: 1; }
}
</style>
