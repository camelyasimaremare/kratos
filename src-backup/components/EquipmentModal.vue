<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import SmartImage from './SmartImage.vue'
import Icon from './Icon.vue'

defineProps({
  item: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const closeBtn = ref(null)
const onKey = (e) => {
  if (e.key === 'Escape') emit('close')
}

onMounted(async () => {
  window.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
  await nextTick()
  closeBtn.value?.focus()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="modal" @click.self="emit('close')">
      <div class="modal__dialog" role="dialog" aria-modal="true" :aria-label="`${item.name} details`">
        <button ref="closeBtn" class="modal__close" type="button" aria-label="Close details" @click="emit('close')">
          <Icon name="close" :size="20" />
        </button>

        <div class="modal__media">
          <SmartImage :src="item.image" :alt="`${item.name} heavy equipment`" />
        </div>

        <div class="modal__body">
          <span class="eyebrow">{{ item.category }}</span>
          <h3 class="modal__title">{{ item.name }}</h3>
          <p class="modal__text">{{ item.description }}</p>

          <dl class="modal__specs">
            <div v-for="spec in item.specs" :key="spec.label">
              <dt>{{ spec.label }}</dt>
              <dd>{{ spec.value }}</dd>
            </div>
          </dl>

          <a href="#contact" class="btn btn--primary modal__cta" @click="emit('close')">
            Request a Quote <Icon name="arrow-right" :size="18" />
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(10, 10, 10, 0.68);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: fade-in 0.3s var(--ease);
}
.modal__dialog {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 920px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  border-radius: var(--radius-lg);
  background: var(--charcoal);
  color: var(--offwhite);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.6);
  animation: pop-in 0.4s var(--ease);
}
.modal__close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(23, 23, 23, 0.7);
  color: var(--offwhite);
  transition: background 0.25s var(--ease);
}
.modal__close:hover {
  background: var(--yellow);
  color: var(--charcoal);
}
.modal__media {
  position: relative;
  min-height: 340px;
}
.modal__media :deep(.smart-img) {
  position: absolute;
  inset: 0;
}
.modal__body {
  padding: 44px 36px 36px;
}
.modal__title {
  margin-top: 12px;
  font-family: var(--font-display);
  font-size: 2.6rem;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
}
.modal__text {
  margin-top: 14px;
  color: var(--text-on-dark);
}
.modal__specs {
  margin: 24px 0 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.modal__specs > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.92rem;
}
.modal__specs dt {
  color: var(--text-on-dark);
}
.modal__specs dd {
  margin: 0;
  font-weight: 600;
  text-align: right;
}

@keyframes fade-in {
  from { opacity: 0; }
}
@keyframes pop-in {
  from { opacity: 0; transform: translateY(20px) scale(0.97); }
}

@media (max-width: 760px) {
  .modal__dialog {
    grid-template-columns: 1fr;
  }
  .modal__media {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }
  .modal__body {
    padding: 28px 22px 26px;
  }
  .modal__title {
    font-size: 2.2rem;
  }
  .modal__cta {
    width: 100%;
  }
}
</style>
