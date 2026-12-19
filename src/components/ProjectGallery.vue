<script setup>
import { ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'
import ImageLightbox from './ImageLightbox.vue'
import Icon from './Icon.vue'
import { projects } from '../data/site'

const active = ref(null)

// ukuran tile -> class layout global (lihat bagian 8 di style.css)
const sizeClass = { wide: 'col-span-2', tall: 'row-span-2', banner: 'col-full' }
</script>

<template>
  <section id="projects" class="section section--light">
    <div class="container">
      <div class="projects__head">
        <SectionHeading
          eyebrow="Project Gallery"
          lead="A selection of projects where KRATOS equipment and teams helped deliver on time and to standard."
        >
          Work We're <em>Proud</em> Of
        </SectionHeading>
        <a href="#contact" class="btn btn--dark btn-block-sm projects__link" v-reveal>
          Discuss Your Project <Icon name="arrow-right" :size="18" />
        </a>
      </div>

      <div class="grid cols-4 gallery">
        <div
          v-for="(p, i) in projects"
          :key="p.id"
          class="grid-item"
          :class="sizeClass[p.size]"
          v-reveal="(i % 3) * 90"
        >
          <ProjectCard :project="p" @open="active = $event" />
        </div>
      </div>
    </div>

    <ImageLightbox v-if="active" :project="active" @close="active = null" />
  </section>
</template>

<style scoped>
.projects__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0 32px;
}
.projects__link {
  margin-bottom: 56px;
}
.gallery {
  --gap: 20px;
  grid-auto-rows: clamp(210px, 22vw, 260px); /* tinggi baris fluid, tanpa media query */
}
</style>

