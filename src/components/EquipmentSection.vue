<script setup>
import { ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import EquipmentCard from './EquipmentCard.vue'
import EquipmentModal from './EquipmentModal.vue'
import Icon from './Icon.vue'
import { equipment } from '../data/equipment'

const selected = ref(null)
</script>

<template>
  <section id="equipment" class="section section--dark">
    <div class="equipment__glow" aria-hidden="true"></div>
    <div class="container">
      <SectionHeading
        eyebrow="Heavy Equipment"
        lead="Choose from our range of dependable, regularly serviced machines — built to handle the toughest conditions on site."
      >
        A Fleet Ready for <em>Every</em> Job
      </SectionHeading>

      <div class="grid cols-3 equipment__grid">
        <div v-for="(item, i) in equipment" :key="item.id" class="grid-item" v-reveal="(i % 3) * 100">
          <EquipmentCard :item="item" @details="selected = $event" />
        </div>

        <!-- Kartu CTA mengisi slot terakhir agar grid rapi -->
        <div class="grid-item" v-reveal="200">
          <div class="equipment__cta">
            <span class="equipment__cta-icon"><Icon name="truck" :size="26" /></span>
            <h3>Need a Different Machine?</h3>
            <p>
              Our fleet goes beyond what's shown here. Tell us your project requirements and
              we'll match you with the right equipment.
            </p>
            <a href="#contact" class="btn btn--primary btn--sm">
              Ask Our Team <Icon name="arrow-right" :size="16" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <EquipmentModal v-if="selected" :item="selected" @close="selected = null" />
  </section>
</template>

<style scoped>
.equipment__glow {
  position: absolute;
  top: -120px;
  left: 50%;
  width: min(900px, 100%);
  height: 420px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(245, 185, 0, 0.14), transparent);
  pointer-events: none;
}
.equipment__grid {
  --gap: 28px;
}
.equipment__cta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 36px 30px;
  border-radius: var(--radius-lg);
  border: 1px dashed rgba(245, 185, 0, 0.5);
  background: linear-gradient(160deg, rgba(245, 185, 0, 0.1), rgba(245, 185, 0, 0.02));
}
.equipment__cta-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  margin-bottom: 20px;
  border-radius: 14px;
  background: var(--yellow);
  color: var(--charcoal);
}
.equipment__cta h3 {
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
}
.equipment__cta p {
  margin: 12px 0 26px;
  font-size: 0.95rem;
  color: var(--text-on-dark);
}
</style>

