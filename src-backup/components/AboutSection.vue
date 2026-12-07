<script setup>
import SmartImage from './SmartImage.vue'
import StatItem from './StatItem.vue'
import Icon from './Icon.vue'
import { stats, aboutPoints } from '../data/site'
</script>

<template>
  <section id="about" class="section section--light section--glow about">
    <div class="container">
      <div class="about__grid">
        <!-- Visual -->
        <div class="about__visual" v-reveal>
          <div class="about__photo">
            <SmartImage
              src="/images/about-company.jpg"
              alt="KRATOS team and equipment on a project site"
              tone="light"
              :icon-size="40"
            />
          </div>
          <div class="about__badge glass-dark">
            <strong>15+</strong>
            <span>Years of<br />Industry Experience</span>
          </div>
        </div>

        <!-- Text -->
        <div class="about__text">
          <div v-reveal>
            <span class="eyebrow">About Company</span>
            <h2 class="section-title">
              Built on Strength, <em>Driven</em> by Reliability
            </h2>
          </div>
          <p class="about__para" v-reveal="100">
            KRATOS is a heavy equipment company serving contractors, miners, and developers
            with dependable machines and expert support. From a single excavator to a full
            project fleet, we keep your operations productive, safe, and on schedule.
          </p>
          <p class="about__para" v-reveal="160">
            Our mission is simple: deliver high-quality equipment and professional service
            that our partners can rely on, project after project.
          </p>
          <ul class="about__points" v-reveal="220">
            <li v-for="point in aboutPoints" :key="point">
              <span class="about__check"><Icon name="check" :size="14" /></span>
              {{ point }}
            </li>
          </ul>
          <a href="#contact" class="btn btn--dark" v-reveal="280">
            Talk to Our Team <Icon name="arrow-right" :size="18" />
          </a>
        </div>
      </div>

      <!-- Stats -->
      <div class="about__stats glass-light" v-reveal>
        <StatItem
          v-for="s in stats"
          :key="s.label"
          :value="s.value"
          :suffix="s.suffix"
          :label="s.label"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 72px;
}
.about__visual {
  position: relative;
  padding: 0 0 28px 28px;
}
.about__visual::before {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 62%;
  height: 62%;
  border-radius: var(--radius-lg);
  background: var(--yellow);
  opacity: 0.9;
}
.about__photo {
  position: relative;
  aspect-ratio: 4 / 4.4;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
}
.about__photo :deep(.smart-img) {
  position: absolute;
  inset: 0;
}
.about__badge {
  position: absolute;
  right: -18px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: var(--radius);
  background: rgba(23, 23, 23, 0.82);
  color: var(--offwhite);
}
.about__badge strong {
  font-family: var(--font-display);
  font-size: 2.6rem;
  line-height: 1;
  color: var(--yellow);
}
.about__badge span {
  font-size: 0.82rem;
  line-height: 1.35;
  color: var(--text-on-dark);
}

.about__para {
  margin-top: 20px;
  color: var(--text-body);
}
.about__points {
  display: grid;
  gap: 12px;
  margin: 28px 0 36px;
}
.about__points li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-weight: 500;
}
.about__check {
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--yellow);
  color: var(--charcoal);
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 88px;
  padding: 14px;
  border-radius: var(--radius-lg);
}
.about__stats > :deep(.stat:not(:last-child)) {
  border-right: 1px solid rgba(23, 23, 23, 0.08);
  border-radius: 0;
}

@media (max-width: 960px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }
  .about__visual {
    max-width: 560px;
    margin-inline: auto;
    width: 100%;
  }
  .about__stats {
    grid-template-columns: repeat(2, 1fr);
  }
  .about__stats > :deep(.stat:nth-child(2)) {
    border-right: 0;
  }
  .about__stats > :deep(.stat:nth-child(-n + 2)) {
    border-bottom: 1px solid rgba(23, 23, 23, 0.08);
  }
}
@media (max-width: 560px) {
  .about__visual {
    padding: 0 0 20px 16px;
  }
  .about__badge {
    right: 10px;
    padding: 14px 16px;
  }
  .about__badge strong {
    font-size: 2rem;
  }
  .about__stats {
    margin-top: 64px;
  }
  .about__stats > :deep(.stat) {
    padding: 20px 14px;
  }
}
</style>
