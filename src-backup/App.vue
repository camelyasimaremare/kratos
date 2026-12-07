<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import EquipmentSection from './components/EquipmentSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import ProjectGallery from './components/ProjectGallery.vue'
import AllProjectPhotos from './components/AllProjectPhotos.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <Navbar />
  <main>
    <HeroSection />
    <AboutSection />
    <EquipmentSection />
    <ServicesSection />
    <WhyChooseUs />
    <ProjectGallery />
    <AllProjectPhotos />
    <ContactSection />
  </main>
  <FooterSection />
</template>