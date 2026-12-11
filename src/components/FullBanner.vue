<script setup>
import { BirusBadge, BirusButton, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight } from '@lucide/vue'
import { useContactModal } from '@/composables/useContactModal'

defineProps({
  image: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: '',
  },
  badge: {
    type: String,
    default: 'Compromisso CSM Saúde',
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  showCta: {
    type: Boolean,
    default: false,
  },
})

const { openContactModal } = useContactModal()
</script>

<template>
  <section class="h-88 relative overflow-hidden md:h-112" data-reveal="up">
    <div class="-z-10 absolute inset-0">
      <img
        :src="image"
        :alt="alt"
        loading="lazy"
        class="w-full h-full object-cover object-center"
      />
      <div class="absolute inset-0 bg-linear-to-r from-[#021E36]/80 via-[#023155]/45 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-t from-[#021E36]/75 via-transparent to-transparent"></div>
    </div>

    <article class="flex flex-col gap-4 max-w-7xl mx-auto px-5 py-8 md:px-10 md:py-12 justify-end h-full text-white">
      <BirusBadge class="w-fit bg-white/15 border border-white/25 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
        {{ badge }}
      </BirusBadge>

      <BirusHeading
        as="h2"
        weight="bold"
        class="text-white font-bold text-3xl sm:text-4xl lg:text-5xl max-w-lg leading-tight tracking-tight"
      >
        {{ title }}
      </BirusHeading>

      <BirusText v-if="subtitle" class="text-white/85 text-base sm:text-lg max-w-xl">
        {{ subtitle }}
      </BirusText>

      <div v-if="showCta" class="pt-1">
        <BirusButton
          class="bg-[#287BC0] hover:bg-[#13466D] text-white rounded-xl px-5 h-11 border-0 gap-2"
          @click="openContactModal('')"
        >
          Falar com nossa equipe
          <ArrowRight class="w-4 h-4" />
        </BirusButton>
      </div>
    </article>
  </section>
</template>
