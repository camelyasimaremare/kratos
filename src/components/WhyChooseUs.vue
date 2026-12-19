<script setup>
import SectionHeading from './SectionHeading.vue'
import FeatureCard from './FeatureCard.vue'
import Icon from './Icon.vue'
import { whyChooseUs } from '../data/site'
</script>

<template>
  <section id="why-us" class="section section--dark">
    <div class="why__bg" aria-hidden="true"></div>
    <div class="container split why__grid">
      <div>
        <SectionHeading
          eyebrow="Why Choose Us"
          lead="We combine proven equipment with experienced people, so you get consistent results whatever the scale of your project."
          flush
        >
          The Partner Your Project <em>Can Rely On</em>
        </SectionHeading>
        <a href="#contact" class="btn btn--primary btn-block-sm why__cta" v-reveal="120">
          Start Your Project <Icon name="arrow-right" :size="18" />
        </a>
      </div>

      <div class="grid cols-2 why__cards">
        <div v-for="(item, i) in whyChooseUs" :key="item.title" class="grid-item" v-reveal="i * 90">
          <FeatureCard :item="item" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(50% 60% at 100% 0%, rgba(245, 185, 0, 0.13), transparent 70%),
    radial-gradient(40% 50% at 0% 100%, rgba(245, 185, 0, 0.07), transparent 70%),
    repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.018) 0 2px, transparent 2px 26px);
  pointer-events: none;
}
.why__grid {
  --split: minmax(0, 0.9fr) minmax(0, 1.3fr);
  --split-gap: 72px;
  align-items: center;
}
.why__cta {
  margin-top: 32px;
}
.why__cards {
  --gap: 22px;
}
</style>

