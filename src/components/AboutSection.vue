<script setup>
import SmartImage from './SmartImage.vue'
import SectionHeading from './SectionHeading.vue'
import StatItem from './StatItem.vue'
import Icon from './Icon.vue'
import { stats, aboutPoints } from '../data/site'
</script>

<template>
  <section id="about" class="section section--light section--glow">
    <div class="container">
      <div class="split about__grid">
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

        <div class="about__text">
          <SectionHeading eyebrow="About Company" flush>
            Built on Strength, <em>Driven</em> by Reliability
          </SectionHeading>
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
          <a href="#contact" class="btn btn--dark btn-block-sm" v-reveal="280">
            Talk to Our Team <Icon name="arrow-right" :size="18" />
          </a>
        </div>
      </div>

      <div class="grid cols-4 keep-2 about__stats glass-light" v-reveal>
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
  --split-gap: 72px;
  align-items: center;
}
.about__visual {
  position: relative;
  width: 100%;
  max-width: 560px;
  margin-inline: auto;
  padding: 0 0 clamp(18px, 3vw, 28px) clamp(16px, 3vw, 28px);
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
  right: -12px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  border-radius: var(--radius);
  background: rgba(23, 23, 23, 0.82);
  color: var(--offwhite);
}
.about__badge strong {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.6rem);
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
  --gap: 12px;
  margin-top: clamp(64px, 9vw, 88px);
  padding: 12px;
  border-radius: var(--radius-lg);
}
</style>

