<script setup>
import HeroSection from '@/components/HeroSection.vue'
import ProgramasSection from '@/components/ProgramasSection.vue'
import FeedbacksSection from '@/components/FeedbacksSection.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()
</script>

<template>
  <main>
    <HeroSection />
    <ProgramasSection />
    <FeedbacksSection />
  </main>
</template>
