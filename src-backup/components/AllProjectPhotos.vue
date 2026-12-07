
<script setup>
import { ref } from 'vue'
import { projectPhotos } from '../data/projectPhotos'
const open = ref(null)
</script>

<template>
  <section id="all-photos" class="aph">
    <h2>Galeri Semua Proyek</h2>
    <div v-for="p in projectPhotos" :key="p.title" class="aph-group">
      <h3>{{ p.title }} <small>{{ p.images.length }} foto</small></h3>
      <div class="aph-grid">
        <img v-for="src in p.images" :key="src" :src="src" :alt="p.title" loading="lazy" @click="open = src" />
      </div>
    </div>
    <div v-if="open" class="aph-box" @click="open = null">
      <img :src="open" alt="" />
    </div>
  </section>
</template>

<style scoped>
.aph { max-width: 1160px; margin: 0 auto; padding: 64px 20px; }
.aph h2 { font-size: 2rem; margin-bottom: 24px; }
.aph-group { margin-bottom: 40px; }
.aph-group h3 { font-size: 1.25rem; margin-bottom: 12px; }
.aph-group small { color: #f5b800; font-weight: 500; margin-left: 8px; }
.aph-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
.aph-grid img { width: 100%; height: 160px; object-fit: cover; border-radius: 12px; cursor: zoom-in; transition: transform .2s; }
.aph-grid img:hover { transform: scale(1.03); }
.aph-box { position: fixed; inset: 0; background: rgba(0,0,0,.88); display: grid; place-items: center; z-index: 999; cursor: zoom-out; padding: 20px; }
.aph-box img { max-width: 100%; max-height: 100%; border-radius: 12px; }
</style>