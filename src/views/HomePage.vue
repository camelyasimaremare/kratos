<script setup>
// Homepage = gabungan seluruh section landing page.
// Urutan di sini = urutan tampil di website.
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import EquipmentSection from '../components/EquipmentSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import WhyChooseUs from '../components/WhyChooseUs.vue'
import ProjectGallery from '../components/ProjectGallery.vue'
import ContactSection from '../components/ContactSection.vue'
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <EquipmentSection />
    <ServicesSection />
    <WhyChooseUs />
    <ProjectGallery />
    <ContactSection />
  </main>
</template>
