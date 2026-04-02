<template>
  <div>
    <TheNavbar />
    <main>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </main>
    <TheFooter />
  </div>
</template>

<script setup>
import TheNavbar from './components/TheNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import PricingSection from './components/PricingSection.vue'
import CTASection from './components/CTASection.vue'
import TheFooter from './components/TheFooter.vue'
</script>
