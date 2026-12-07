<script setup>
// Gambar dengan fallback otomatis.
// - Jika file ada di public/images → tampil sebagai foto biasa.
// - Jika file BELUM ada → tampil placeholder visual yang rapi (bukan broken image).
// Saat `npm run dev`, placeholder juga menampilkan nama file yang perlu Anda taruh.
import { ref, watch } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  eager: { type: Boolean, default: false },
  tone: { type: String, default: 'dark' }, // 'dark' | 'light'
  iconSize: { type: Number, default: 34 },
})

const failed = ref(false)
const loaded = ref(false)
const isDev = import.meta.env.DEV
const fileName = () => props.src.split('/').pop()

watch(
  () => props.src,
  () => {
    failed.value = false
    loaded.value = false
  },
)

function onLoad(e) {
  // Dev server bisa mengembalikan index.html untuk file yang tidak ada;
  // naturalWidth = 0 berarti bukan gambar yang valid.
  if (!e.target.naturalWidth) {
    failed.value = true
    return
  }
  loaded.value = true
}
</script>

<template>
  <div class="smart-img" :class="[`smart-img--${tone}`, { 'is-loaded': loaded }]">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      draggable="false"
      @load="onLoad"
      @error="failed = true"
    />
    <div v-else class="smart-img__ph" role="img" :aria-label="alt">
      <span class="smart-img__stripes"></span>
      <span class="smart-img__icon"><Icon name="image" :size="iconSize" /></span>
      <span v-if="isDev" class="smart-img__hint">public/images/{{ fileName() }}</span>
    </div>
  </div>
</template>

<style scoped>
:where(.smart-img) {
  position: relative;
}
.smart-img {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.smart-img img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition:
    opacity 0.6s var(--ease),
    transform 0.9s var(--ease);
}
.smart-img.is-loaded img {
  opacity: 1;
}

/* Placeholder */
.smart-img__ph {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  overflow: hidden;
}
.smart-img--dark .smart-img__ph {
  background:
    radial-gradient(60% 70% at 78% 18%, rgba(245, 185, 0, 0.22), transparent 70%),
    linear-gradient(135deg, #2a2a2a 0%, #171717 100%);
  color: rgba(245, 185, 0, 0.8);
}
.smart-img--light .smart-img__ph {
  background:
    radial-gradient(60% 70% at 78% 18%, rgba(245, 185, 0, 0.2), transparent 70%),
    linear-gradient(135deg, #efefeb 0%, #dcdcd6 100%);
  color: var(--yellow-dark);
}
.smart-img__stripes {
  position: absolute;
  inset: 0;
  opacity: 0.5;
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.035) 0 14px,
    transparent 14px 28px
  );
}
.smart-img--light .smart-img__stripes {
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(23, 23, 23, 0.035) 0 14px,
    transparent 14px 28px
  );
}
.smart-img__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1px solid currentColor;
  background: rgba(245, 185, 0, 0.08);
}
.smart-img__hint {
  position: relative;
  max-width: 90%;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  text-align: center;
  background: rgba(0, 0, 0, 0.35);
  color: rgba(245, 245, 242, 0.85);
}
.smart-img--light .smart-img__hint {
  background: rgba(23, 23, 23, 0.08);
  color: rgba(23, 23, 23, 0.7);
}
</style>
