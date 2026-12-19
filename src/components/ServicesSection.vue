<script setup>
import SectionHeading from './SectionHeading.vue'
import ServiceCard from './ServiceCard.vue'
import { services } from '../data/services'
</script>

<template>
  <section id="services" class="section section--soft section--glow">
    <div class="container">
      <SectionHeading
        eyebrow="Our Services"
        lead="More than equipment — we provide the services that keep your project productive from mobilisation to completion."
        center
      >
        Complete Support, <em>End to End</em>
      </SectionHeading>

      <div class="grid cols-4">
        <div v-for="(s, i) in services" :key="s.title" class="grid-item" v-reveal="i * 90">
          <ServiceCard :service="s" :index="i" />
        </div>
      </div>
    </div>
  </section>
</template>



