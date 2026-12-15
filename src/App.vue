<script setup>
import { RouterView } from 'vue-router'
import { BirusToaster } from 'birus-ui'
import Navbar from '@/components/Navbar.vue'
import FooterSection from '@/components/FooterSection.vue'
import FabContact from '@/components/FabContact.vue'
import CookiesPolicy from '@/components/CookiesPolicy.vue'
import PageReviewWidget from '@/components/PageReviewWidget.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-[#0B1F33] relative">
    <Navbar />

    <div class="flex-1">
      <RouterView />
    </div>

    <FooterSection />
    <FabContact />
    <PageReviewWidget />
    <CookiesPolicy />
    <BirusToaster position="bottom-right" />
  </div>
</template>
