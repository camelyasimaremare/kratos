<script setup>
import SmartImage from './SmartImage.vue'
import Icon from './Icon.vue'
import { projects } from '../data/site'
</script>

<template>
  <section id="projects" class="section section--light projects">
    <div class="container">
      <div class="projects__head" v-reveal>
        <div class="section-head">
          <span class="eyebrow">Project Gallery</span>
          <h2 class="section-title">Work We're <em>Proud</em> Of</h2>
          <p class="section-lead">
            A selection of projects where KRATOS equipment and teams helped deliver on time and
            to standard.
          </p>
        </div>
        <a href="#contact" class="btn btn--dark projects__link">
          Discuss Your Project <Icon name="arrow-right" :size="18" />
        </a>
      </div>

      <div class="gallery">
        <figure
          v-for="(p, i) in projects"
          :key="p.id"
          class="tile"
          :class="p.size ? `tile--${p.size}` : ''"
          v-reveal="(i % 3) * 90"
        >
          <SmartImage :src="p.image" :alt="`${p.title} project`" tone="light" />
          <div class="tile__shade"></div>
          <figcaption class="tile__caption">
            <span class="tile__cat">{{ p.category }}</span>
            <strong>{{ p.title }}</strong>
            <span class="tile__loc"><Icon name="map-pin" :size="14" /> {{ p.location }}</span>
          </figcaption>
          <span class="tile__arrow"><Icon name="arrow-up-right" :size="18" /></span>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}
.projects__head .section-head {
  margin-bottom: 48px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 250px;
  gap: 20px;
}
.tile {
  position: relative;
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--lightgray);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    box-shadow 0.4s var(--ease),
    transform 0.4s var(--ease);
}
.tile :deep(.smart-img) {
  position: absolute;
  inset: 0;
}
.tile--wide { grid-column: span 2; }
.tile--tall { grid-row: span 2; }
.tile--banner { grid-column: span 4; }

.tile:hover {
  box-shadow: var(--shadow);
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
  left: 0;
  right: 0;
  bottom: 0;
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
  transform: scale(0.7) rotate(-20deg);
  transition:
    opacity 0.35s var(--ease),
    transform 0.45s var(--ease);
}
.tile:hover .tile__arrow {
  opacity: 1;
  transform: none;
}

/* Perangkat sentuh: caption selalu terlihat */
@media (hover: none) {
  .tile__caption { transform: none; }
  .tile__loc { opacity: 1; }
}

@media (max-width: 960px) {
  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 230px;
  }
  .tile--wide,
  .tile--banner { grid-column: span 2; }
  .tile--tall { grid-row: span 1; }
  .projects__head {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }
  .projects__link { margin-bottom: 40px; }
}
@media (max-width: 560px) {
  .gallery {
    grid-template-columns: 1fr;
    grid-auto-rows: 240px;
    gap: 16px;
  }
  .tile--wide,
  .tile--banner,
  .tile--tall { grid-column: span 1; grid-row: span 1; }
  .projects__link { width: 100%; }
}
</style>
