<script setup>
import { useCountUp } from '../composables/useCountUp'

const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true },
})

const { el, value } = useCountUp(props.value)
</script>

<template>
  <div ref="el" class="stat">
    <strong class="stat__value">{{ value }}<span>{{ suffix }}</span></strong>
    <span class="stat__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.stat {
  padding: 26px 24px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(23, 23, 23, 0.06);
  transition:
    transform 0.35s var(--ease),
    background 0.35s var(--ease);
}
.stat:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.95);
}
.stat__value {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 700;
  line-height: 1;
  color: var(--charcoal);
}
.stat__value span {
  color: var(--yellow-dark);
}
.stat__label {
  display: block;
  margin-top: 8px;
  font-size: 0.88rem;
  color: var(--text-body);
}
</style>
