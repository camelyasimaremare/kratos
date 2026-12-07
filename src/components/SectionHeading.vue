<script setup>
// Heading section yang dipakai ulang di semua section.
// Style (.section-head, .eyebrow, .section-title, .section-lead) ada di style.css.
// Isi judul lewat slot; bungkus kata aksen dengan <em>.
defineProps({
  eyebrow: { type: String, required: true },
  lead: { type: String, default: '' },
  center: { type: Boolean, default: false },
  flush: { type: Boolean, default: false }, // tanpa margin bawah
})
</script>

<template>
  <header
    class="section-head"
    :class="{ 'section-head--center': center, 'section-head--flush': flush }"
    v-reveal
  >
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 class="section-title"><slot /></h2>
    <p v-if="lead" class="section-lead">{{ lead }}</p>
  </header>
</template>
