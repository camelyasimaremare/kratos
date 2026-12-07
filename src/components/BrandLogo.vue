<script setup>
defineProps({
  tone: { type: String, default: 'light' }, // 'light' = teks putih (di bg gelap)
})
</script>

<template>
  <a href="#home" class="brand" :class="`brand--${tone}`" aria-label="KRATOS — back to top">
    <span class="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="22" height="22">
        <path d="M9 7h4v7l7-7h5l-8 9 8 9h-5l-7-7v7H9z" fill="currentColor" />
      </svg>
    </span>
    <span class="brand__word">KRATOS</span>
  </a>
</template>

<style scoped>
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.brand__mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--yellow);
  color: var(--charcoal);
  box-shadow: 0 6px 16px rgba(245, 185, 0, 0.3);
  transition: transform 0.3s var(--ease);
}
.brand:hover .brand__mark {
  transform: rotate(-6deg) scale(1.05);
}
.brand__word {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1;
}
.brand--light .brand__word {
  color: var(--offwhite);
}
.brand--dark .brand__word {
  color: var(--charcoal);
}
</style>
