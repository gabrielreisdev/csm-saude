<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  BirusAccordion,
  BirusBadge,
  BirusButton,
  BirusDrawer,
  BirusSeparator,
  BirusText,
} from 'birus-ui'
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  Building2,
  ChevronDown,
  Compass,
  Download,
  FileCheck,
  HeartHandshake,
  HeartPulse,
  HelpCircle,
  History,
  Layers,
  LayoutGrid,
  LifeBuoy,
  LineChart,
  Megaphone,
  Menu,
  Network,
  Newspaper,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Tags,
  Users,
  UsersRound,
} from '@lucide/vue'
import { NAV_SECTIONS } from '@/data/navigation'
import { navigateToSection } from '@/composables/useSiteNavigation'

const route = useRoute()
const router = useRouter()

const headerRef = ref(null)
const isScrolled = ref(false)
const activeDropdown = ref(null)
const isMobileDrawerOpen = ref(false)

let closeTimer = null

const iconMap = {
  Activity,
  Award,
  Brain,
  Briefcase,
  Building2,
  Compass,
  Download,
  FileCheck,
  HeartHandshake,
  HeartPulse,
  HelpCircle,
  History,
  Layers,
  LayoutGrid,
  LifeBuoy,
  LineChart,
  Megaphone,
  Network,
  Newspaper,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Tags,
  Users,
  UsersRound,
}

function hasSubsections(section) {
  return Array.isArray(section?.items) && section.items.length > 0
}

const isHomeActive = computed(() => route.path === '/')

const activeSectionObj = computed(() => {
  const sec = NAV_SECTIONS.find((s) => s.key === activeDropdown.value)
  return sec && hasSubsections(sec) ? sec : null
})

const mobileAccordionItems = computed(() =>
  NAV_SECTIONS.filter((sec) => hasSubsections(sec)).map((sec) => ({
    id: sec.key,
    title: sec.label,
    subtitle: `${sec.items.length} tópicos`,
    section: sec,
  }))
)

const mobileDirectSections = computed(() =>
  NAV_SECTIONS.filter((sec) => !hasSubsections(sec))
)

function isSectionActive(section) {
  return route.path === `/${section.id}` || route.path.startsWith(`/${section.id}/`)
}

function openDropdown(key) {
  clearTimeout(closeTimer)
  activeDropdown.value = key
}

function scheduleCloseDropdown() {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    activeDropdown.value = null
  }, 150)
}

function cancelCloseDropdown() {
  clearTimeout(closeTimer)
}

function closeAllMenus() {
  clearTimeout(closeTimer)
  activeDropdown.value = null
  isMobileDrawerOpen.value = false
}

function handleNavClick(sectionId, subSlug = null) {
  closeAllMenus()
  navigateToSection(router, sectionId, subSlug)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 12
}

function handleGlobalKeydown(e) {
  if (e.key === 'Escape') {
    activeDropdown.value = null
  }
}

function updateHeaderHeightVar() {
  if (headerRef.value) {
    document.documentElement.style.setProperty('--header-height', `${headerRef.value.offsetHeight}px`)
  }
}

watch(
  () => route.fullPath,
  () => {
    closeAllMenus()
  }
)

onMounted(() => {
  handleScroll()
  updateHeaderHeightVar()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', updateHeaderHeightVar)
  window.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  clearTimeout(closeTimer)
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', updateHeaderHeightVar)
  window.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <header
    ref="headerRef"
    :class="[
      'sticky top-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white/92 backdrop-blur-xl border-b border-[#E2EAF2] shadow-[0_10px_30px_-15px_rgba(7,38,66,0.12)]'
        : 'bg-white border-b border-[#E2EAF2]/80',
    ]"
    @mouseleave="scheduleCloseDropdown"
  >
    <div
      id="nav-bar"
      class="max-w-7xl mx-auto w-full h-[76px] flex justify-between items-center px-5 md:px-8 lg:px-10 gap-4"
    >
      <!-- Logo -->
      <RouterLink
        to="/"
        class="flex items-center shrink-0 cursor-pointer active:scale-95 transition-transform duration-150 focus:outline-none"
        @click="handleNavClick('inicio')"
      >
        <img
          src="/images/logo-csm-saude.svg"
          alt="CSM Saúde"
          width="152"
          height="46"
          class="h-9 lg:h-10 w-auto"
        />
      </RouterLink>

      <!-- Menu Principal (Desktop xl+) -->
      <nav aria-label="Navegação principal" class="hidden xl:flex items-center gap-0.5">
        <button
          type="button"
          :class="[
            'inline-flex items-center px-2.5 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap',
            isHomeActive
              ? 'text-[#0D3B66] bg-[#F2F6FA]'
              : 'text-[#3B4F66] hover:text-[#0D3B66] hover:bg-[#F6F9FC]',
          ]"
          @mouseenter="activeDropdown = null"
          @click="handleNavClick('inicio')"
        >
          <span>Início</span>
        </button>

        <div
          v-for="section in NAV_SECTIONS"
          :key="section.key"
          class="relative"
          @mouseenter="hasSubsections(section) ? openDropdown(section.key) : (activeDropdown = null)"
        >
          <button
            type="button"
            :aria-expanded="hasSubsections(section) ? String(activeDropdown === section.key) : undefined"
            :aria-haspopup="hasSubsections(section) ? 'menu' : undefined"
            :class="[
              'inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap',
              isSectionActive(section) || activeDropdown === section.key
                ? 'text-[#0D3B66] bg-[#F2F6FA]'
                : 'text-[#3B4F66] hover:text-[#0D3B66] hover:bg-[#F6F9FC]',
            ]"
            @click="handleNavClick(section.id)"
          >
            <span>{{ section.label }}</span>
            <ChevronDown
              v-if="hasSubsections(section)"
              :class="[
                'w-3.5 h-3.5 transition-transform duration-150 shrink-0',
                activeDropdown === section.key ? 'rotate-180 text-[#2484D6]' : 'text-[#64748B]',
              ]"
            />
          </button>
        </div>
      </nav>

      <!-- Versão compacta lg..xl -->
      <nav aria-label="Navegação principal" class="hidden lg:flex xl:hidden items-center gap-0.5">
        <button
          type="button"
          :class="[
            'inline-flex items-center px-2 py-1.5 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer whitespace-nowrap',
            isHomeActive
              ? 'text-[#0D3B66] bg-[#F2F6FA]'
              : 'text-[#3B4F66] hover:text-[#0D3B66] hover:bg-[#F6F9FC]',
          ]"
          @mouseenter="activeDropdown = null"
          @click="handleNavClick('inicio')"
        >
          <span>Início</span>
        </button>

        <div
          v-for="section in NAV_SECTIONS"
          :key="section.key"
          class="relative"
          @mouseenter="hasSubsections(section) ? openDropdown(section.key) : (activeDropdown = null)"
        >
          <button
            type="button"
            :aria-expanded="hasSubsections(section) ? String(activeDropdown === section.key) : undefined"
            :aria-haspopup="hasSubsections(section) ? 'menu' : undefined"
            :class="[
              'inline-flex items-center gap-0.5 px-2 py-1.5 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer whitespace-nowrap',
              isSectionActive(section) || activeDropdown === section.key
                ? 'text-[#0D3B66] bg-[#F2F6FA]'
                : 'text-[#3B4F66] hover:text-[#0D3B66] hover:bg-[#F6F9FC]',
            ]"
            @click="handleNavClick(section.id)"
          >
            <span>{{ section.label }}</span>
            <ChevronDown
              v-if="hasSubsections(section)"
              :class="[
                'w-3 h-3 transition-transform duration-150 shrink-0',
                activeDropdown === section.key ? 'rotate-180 text-[#2484D6]' : 'text-[#64748B]',
              ]"
            />
          </button>
        </div>
      </nav>

      <!-- Ação Direita: Botão Fale Conosco -->
      <div class="hidden lg:flex items-center shrink-0">
        <BirusButton
          class="bg-[#2484D6] hover:bg-[#196BB5] text-white font-semibold text-sm rounded-full px-5 h-10 border-0 shadow-[0_6px_18px_-4px_rgba(36,132,214,0.5)] gap-1.5"
          @click="handleNavClick('fale-conosco')"
        >
          Fale conosco
          <ArrowRight class="w-3.5 h-3.5" />
        </BirusButton>
      </div>

      <!-- Controles Mobile -->
      <div class="flex items-center gap-2 lg:hidden">
        <BirusButton
          size="sm"
          class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-3.5 text-xs font-semibold border-0"
          @click="handleNavClick('fale-conosco')"
        >
          Fale conosco
        </BirusButton>

        <BirusButton
          variant="outline"
          aria-label="Abrir menu completo"
          class="inline-flex h-9 w-9 p-0 items-center justify-center rounded-xl text-[#0D3B66] border-[#E2EAF2] bg-[#F6F9FC] hover:bg-[#EAF2F8]"
          @click="isMobileDrawerOpen = true"
        >
          <Menu class="h-4.5 w-4.5" />
        </BirusButton>
      </div>
    </div>

    <!-- Mega-Menu Dropdown Desktop (redirecionando por seção/aba na Home) -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="activeSectionObj"
        class="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-xl border-b border-[#E2EAF2] shadow-[0_24px_60px_-15px_rgba(7,38,66,0.16)]"
        @mouseenter="cancelCloseDropdown"
        @mouseleave="scheduleCloseDropdown"
      >
        <div class="max-w-7xl mx-auto px-8 lg:px-10 py-7 grid grid-cols-12 gap-8 items-start">
          <div class="col-span-8 space-y-4">
            <div class="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">
                  {{ activeSectionObj.label }}
                </p>
                <p class="text-xs text-[#52657A] mt-0.5">{{ activeSectionObj.tagline }}</p>
              </div>
              <button
                type="button"
                class="text-xs font-semibold text-[#0D3B66] hover:text-[#2484D6] inline-flex items-center gap-1 cursor-pointer"
                @click="handleNavClick(activeSectionObj.id)"
              >
                Ir para a seção
                <ArrowRight class="w-3.5 h-3.5" />
              </button>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <button
                v-for="item in activeSectionObj.items"
                :key="item.slug"
                type="button"
                class="group text-left flex items-start gap-3 p-3 rounded-2xl border border-transparent hover:bg-[#F6F9FC] hover:border-[#E2EAF2] transition-all duration-150 cursor-pointer"
                @click="handleNavClick(activeSectionObj.id, item.slug)"
              >
                <div
                  class="w-9 h-9 rounded-xl bg-[#EAF2F8] text-[#0D3B66] group-hover:bg-[#0D3B66] group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <component :is="iconMap[item.icon] || Activity" class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-[#072642] group-hover:text-[#2484D6] transition-colors leading-snug">
                    {{ item.label }}
                  </p>
                  <p class="text-xs text-[#52657A] line-clamp-2 mt-0.5 leading-relaxed">
                    {{ item.description }}
                  </p>
                </div>
              </button>
            </div>
          </div>

          <div class="col-span-4 rounded-2xl bg-linear-to-br from-[#072642] to-[#0D3B66] p-6 text-white flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <BirusBadge class="bg-white/15 text-[#BAE1FF] border-white/20 text-[11px]">
                {{ activeSectionObj.featured.badge }}
              </BirusBadge>
              <h3 class="text-lg font-bold leading-snug text-white">
                {{ activeSectionObj.featured.title }}
              </h3>
              <p class="text-xs text-white/80 leading-relaxed">
                {{ activeSectionObj.featured.description }}
              </p>
            </div>

            <BirusButton
              size="sm"
              class="w-full justify-between bg-[#2484D6] hover:bg-[#196BB5] text-white border-0 rounded-xl h-10 px-4 text-xs font-semibold"
              @click="handleNavClick(activeSectionObj.id, activeSectionObj.featured.slug)"
            >
              <span>{{ activeSectionObj.featured.ctaLabel }}</span>
              <ArrowRight class="w-4 h-4" />
            </BirusButton>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Drawer Mobile (6 seções + Fale conosco) -->
    <BirusDrawer
      v-model="isMobileDrawerOpen"
      side="right"
      size="md"
      title="Mapa do Site"
      description="Navegue pelas seções da CSM Saúde"
    >
      <div class="flex flex-col gap-5 pt-2 pb-6">
        <button
          type="button"
          :class="[
            'w-full text-left flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold border transition-colors cursor-pointer',
            isHomeActive
              ? 'bg-[#EAF2F8] text-[#0D3B66] border-[#CFE0F2]'
              : 'bg-[#F6F9FC] text-[#072642] border-[#E2EAF2] hover:bg-[#EAF2F8]',
          ]"
          @click="handleNavClick('inicio')"
        >
          <span>Início</span>
          <ArrowRight class="w-4 h-4 text-[#2484D6]" />
        </button>

        <BirusAccordion
          :items="mobileAccordionItems"
          variant="separated"
          default-open="quem-somos"
          class="space-y-2"
        >
          <template
            v-for="acc in mobileAccordionItems"
            :key="acc.id"
            #[`item-${acc.id}`]
          >
            <div class="flex flex-col gap-1 pt-1">
              <button
                v-for="sub in acc.section.items"
                :key="sub.slug"
                type="button"
                class="w-full text-left flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#0B1F33] hover:bg-[#F6F9FC] hover:text-[#2484D6] transition-colors cursor-pointer"
                @click="handleNavClick(acc.section.id, sub.slug)"
              >
                <span>{{ sub.label }}</span>
                <ArrowRight class="w-3.5 h-3.5 text-[#52657A]" />
              </button>
            </div>
          </template>
        </BirusAccordion>

        <div v-if="mobileDirectSections.length" class="flex flex-col gap-2">
          <button
            v-for="sec in mobileDirectSections"
            :key="sec.key"
            type="button"
            class="w-full text-left flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold bg-[#F6F9FC] text-[#072642] border border-[#E2EAF2] hover:bg-[#EAF2F8] transition-colors cursor-pointer"
            @click="handleNavClick(sec.id)"
          >
            <span>{{ sec.label }}</span>
            <ArrowRight class="w-4 h-4 text-[#2484D6]" />
          </button>
        </div>

        <BirusSeparator label="Contato" />

        <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-4 space-y-3">
          <BirusText variant="small" class="text-xs text-[#52657A]">
            Escolha seu perfil, consulte nossos canais ou envie sua mensagem diretamente à equipe.
          </BirusText>
          <BirusButton
            block
            class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-xl font-semibold gap-2 border-0"
            @click="handleNavClick('fale-conosco')"
          >
            Fale conosco
            <ArrowRight class="w-4 h-4" />
          </BirusButton>
        </div>
      </div>
    </BirusDrawer>
  </header>
</template>
