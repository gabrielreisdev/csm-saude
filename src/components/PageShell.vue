<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { BirusBadge, BirusBreadcrumb, BirusButton, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight } from '@lucide/vue'
import { getSectionByKey } from '@/data/navigation'
import { navigateToSection } from '@/composables/useSiteNavigation'

const props = defineProps({
  sectionKey: {
    type: String,
    default: '',
  },
  badge: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  heroMetrics: {
    type: Array,
    default: () => [],
  },
  ctaLabel: {
    type: String,
    default: 'Fale conosco',
  },
  ctaTo: {
    type: String,
    default: '/fale-conosco',
  },
  darkHero: {
    type: Boolean,
    default: false,
  },
  hideSubNav: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const router = useRouter()

const sectionObj = computed(() => (props.sectionKey ? getSectionByKey(props.sectionKey) : null))

const breadcrumbItems = computed(() => {
  const items = [{ label: 'Início', value: '/' }]
  const sectionLabel = sectionObj.value?.label?.trim()
  const pageTitle = props.title?.trim()
  const skipMiddleSection = props.sectionKey === 'programas' || props.sectionKey === 'conteudos'

  if (
    !skipMiddleSection &&
    sectionObj.value &&
    sectionLabel &&
    sectionLabel.toLowerCase() !== pageTitle.toLowerCase()
  ) {
    items.push({ label: sectionLabel, sectionId: sectionObj.value.id })
  }

  items.push({ label: pageTitle, value: route.path, current: true })
  return items
})

function isItemActive(slug) {
  if (props.sectionKey === 'programas') {
    if (slug === 'visao-geral') return route.path === '/programas'
    return route.path === `/programas/${slug}`
  }
  return route.hash === `#${slug}`
}

function handleBreadcrumbNavigate(item) {
  if (item?.value === '/') {
    router.push('/')
  } else if (item?.sectionId) {
    navigateToSection(router, item.sectionId)
  }
}
</script>

<template>
  <div>
    <!-- Hero Editorial da Página (claro, moderno e com separação visual clara) -->
    <section class="relative overflow-hidden bg-gradient-to-br from-[#E9F3FC] via-[#F1F7FD] to-[#E4EFFA] border-b border-[#CFE0F2]">
      <!-- Detalhes gráficos sutis no lado direito para diferenciar do corpo da página -->
      <div
        class="pointer-events-none absolute inset-0 opacity-[0.45]"
        style="background-image: radial-gradient(#9BC2E6 1px, transparent 1px); background-size: 22px 22px; mask-image: radial-gradient(ellipse 65% 95% at 92% 45%, black 15%, transparent 75%);"
      ></div>
      <div
        class="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#2484D6]/[0.11] blur-3xl"
      ></div>
      <div
        class="pointer-events-none hidden lg:block absolute -right-16 top-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-[#2484D6]/15"
      ></div>
      <div
        class="pointer-events-none hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-[230px] h-[230px] rounded-full border border-[#2484D6]/12 bg-white/25 backdrop-blur-[2px]"
      ></div>

      <div class="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-7 pb-9 md:pt-9 md:pb-12">
        <div class="inline-flex items-center rounded-full bg-white/90 border border-[#D2E3F4] px-3.5 py-1 shadow-2xs">
          <BirusBreadcrumb
            :items="breadcrumbItems"
            class="text-xs [&_button]:text-[#5A7189] [&_button:hover]:text-[#2484D6] [&_span]:text-[#0D3B66] [&_span]:font-semibold"
            @navigate="handleBreadcrumbNavigate"
          />
        </div>

        <div class="mt-6 md:mt-7 max-w-3xl">
          <span class="block w-12 h-1 rounded-full bg-gradient-to-r from-[#2484D6] to-[#0D3B66] mb-4"></span>

          <BirusHeading
            as="h1"
            weight="bold"
            class="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.12] tracking-[-0.025em] text-[#072642]"
          >
            {{ title }}
          </BirusHeading>

          <BirusText
            v-if="subtitle"
            class="mt-3.5 text-sm sm:text-base leading-relaxed text-[#475E75] max-w-2xl"
          >
            {{ subtitle }}
          </BirusText>
        </div>
      </div>

      <!-- Linha inferior de destaque sutil -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#2484D6]/50 via-[#2484D6]/15 to-transparent"></div>
    </section>

    <!-- Barra Sticky de Sub-Navegação entre Páginas da Seção -->
    <div
      v-if="sectionObj && !hideSubNav"
      class="bg-white/95 backdrop-blur-md sticky z-30 py-2.5 mt-12"
      style="top: var(--header-height, 76px)"
    >
      <div class="max-w-7xl mx-auto px-5 md:px-10">
        <nav
          :aria-label="`Submenu ${sectionObj.label}`"
          class="inline-flex max-w-full items-center gap-1.5 p-1.5 rounded-2xl bg-[#F2F6FA] border border-[#DCE6F0] overflow-x-auto"
        >
          <button
            v-for="item in sectionObj.items"
            :key="item.slug"
            type="button"
            :class="[
              'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 shrink-0 cursor-pointer select-none active:scale-[0.98]',
              isItemActive(item.slug)
                ? 'bg-[#0D3B66] text-white shadow-[0_4px_12px_-2px_rgba(13,59,102,0.4)]'
                : 'bg-white/80 text-[#3B4F66] border border-[#DCE6F0]/80 shadow-2xs hover:bg-white hover:text-[#0D3B66] hover:border-[#2484D6]/50 hover:shadow-sm hover:-translate-y-px',
            ]"
            @click="navigateToSection(router, sectionObj.id, item.slug)"
          >
            {{ item.label }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Conteúdo Principal -->
    <main class="bg-white">
      <slot />
    </main>

    <!-- Faixa Final de CTA Contextual -->
    <section class="bg-[#F6F9FC] border-t border-[#E2EAF2] py-12 md:py-14">
      <div class="max-w-7xl mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-1.5 max-w-xl">
          <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Próximo passo</p>
          <h2 class="text-xl sm:text-2xl font-bold text-[#072642]">
            Quer aprofundar este tema com a equipe da CSM Saúde?
          </h2>
          <p class="text-sm text-[#52657A]">
            Atendemos pacientes, empresas, operadoras e gestores públicos com soluções sob medida.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <RouterLink :to="ctaTo">
            <BirusButton class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-6 h-11 border-0 gap-2 font-semibold">
              {{ ctaLabel }}
              <ArrowRight class="w-4 h-4" />
            </BirusButton>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
