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
  if (sectionObj.value) {
    items.push({ label: sectionObj.value.label, sectionId: sectionObj.value.id })
  }
  items.push({ label: props.title, value: route.path, current: true })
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
    <!-- Hero Editorial da Página -->
    <section
      class="relative overflow-hidden border-b bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#13466D] text-white border-white/10"
    >
      <div
        class="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2484D6]/20 blur-3xl"
      ></div>

      <div class="relative z-10 max-w-7xl mx-auto px-5 py-6 md:px-10 lg:py-8 space-y-3">
        <BirusBreadcrumb
          :items="breadcrumbItems"
          class="[&_button]:text-white/75 [&_button:hover]:text-white [&_span]:text-white"
          @navigate="handleBreadcrumbNavigate"
        />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div
            :class="[
              'flex flex-col items-start gap-4',
              heroMetrics.length ? 'lg:col-span-8' : 'lg:col-span-12',
            ]"
          >
            <BirusBadge
              v-if="badge"
              dot
              class="bg-white/12 text-[#BAE1FF] border-white/20"
            >
              {{ badge }}
            </BirusBadge>

            <BirusHeading
              as="h1"
              weight="bold"
              class="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight text-white"
            >
              {{ title }}
            </BirusHeading>

            <BirusText
              v-if="subtitle"
              class="text-xs sm:text-lg w-full leading-relaxed text-white/80"
            >
              {{ subtitle }}
            </BirusText>
          </div>

          <div v-if="heroMetrics.length" class="lg:col-span-4 grid grid-cols-2 gap-3">
            <div
              v-for="metric in heroMetrics"
              :key="metric.label"
              class="rounded-2xl p-4 border bg-white/10 border-white/15 backdrop-blur-sm"
            >
              <p class="text-xl sm:text-2xl font-extrabold leading-tight text-white">
                {{ metric.value }}
              </p>
              <p class="text-xs mt-1 leading-snug text-white/75">
                {{ metric.label }}
              </p>
            </div>
          </div>
        </div>
      </div>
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
    <div class="bg-white">
      <slot />
    </div>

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
