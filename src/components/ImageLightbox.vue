<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'

defineProps({
  project: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const failed = ref(false)
const onKey = (e) => {
  if (e.key === 'Escape') emit('close')
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="lightbox" @click.self="emit('close')">
      <figure class="lightbox__figure" role="dialog" aria-modal="true" :aria-label="project.title">
        <button class="lightbox__close" type="button" aria-label="Close photo" @click="emit('close')">
          <Icon name="close" :size="20" />
        </button>
        <img v-if="!failed" :src="project.image" :alt="project.title" @error="failed = true" />
        <p v-else class="lightbox__missing">This photo is not available yet.</p>
        <figcaption>
          <strong>{{ project.title }}</strong>
          <span>{{ project.category }} · {{ project.location }}</span>
        </figcaption>
      </figure>
    </div>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(10, 10, 10, 0.82);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: lb-in 0.3s var(--ease);
}
.lightbox__figure {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: min(1100px, 100%);
  margin: 0;
  animation: lb-pop 0.4s var(--ease);
}
.lightbox__figure img {
  max-width: 100%;
  max-height: 76vh;
  object-fit: contain;
  border-radius: var(--radius);
  box-shadow: var(--shadow-dark);
}
.lightbox__missing {
  padding: 60px 40px;
  border-radius: var(--radius);
  background: var(--charcoal);
  color: var(--text-on-dark);
}
.lightbox figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  color: var(--offwhite);
}
.lightbox figcaption strong {
  font-family: var(--font-display);
  font-size: 1.5rem;
  text-transform: uppercase;
}
.lightbox figcaption span {
  font-size: 0.88rem;
  color: var(--text-on-dark);
}
.lightbox__close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(23, 23, 23, 0.75);
  color: var(--offwhite);
  transition: background 0.25s var(--ease);
}
.lightbox__close:hover {
  background: var(--yellow);
  color: var(--charcoal);
}
@keyframes lb-in { from { opacity: 0; } }
@keyframes lb-pop { from { opacity: 0; transform: scale(0.97); } }
</style>
