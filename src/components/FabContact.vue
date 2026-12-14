<script setup>
import { useRouter } from 'vue-router'
import { BirusButton, BirusTooltip } from 'birus-ui'
import { MessageSquareText } from '@lucide/vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()
</script>

<template>
  <div class="fixed bottom-6 right-6 z-[60]">
    <!-- <BirusTooltip content="Fale com nossa equipe" position="left"> -->
      <BirusButton
        pill
        aria-label="Fale conosco"
        class="h-12 px-4 sm:px-5 rounded-full bg-[#2484D6] hover:bg-[#0D3B66] text-white shadow-[0_12px_30px_-6px_rgba(7,38,66,0.45)] flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 transition-all duration-300 border border-white/25"
        @click="navigateToSection(router, 'fale-conosco')"
      >
        <!-- <span class="relative flex h-2.5 w-2.5"> -->
          <!-- <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span> -->
        <!-- </span> -->
        <MessageSquareText class="w-4.5 h-4.5 text-white" />
        <span class="hidden sm:inline text-xs sm:text-sm font-semibold">Fale conosco</span>
      </BirusButton>
    <!-- </BirusTooltip> -->
  </div>
</template>
