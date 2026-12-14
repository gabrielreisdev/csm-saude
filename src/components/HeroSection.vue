<script setup>
import { useRouter } from 'vue-router'
import {
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusHoverCard,
  BirusProgress,
  BirusRating,
  BirusText,
} from 'birus-ui'
import {
  ArrowRight,
  Building2,
  Clock3,
  HeartHandshake,
  Info,
  Landmark,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from '@lucide/vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()

const audienceShortcuts = [
  {
    label: 'Para gestão pública',
    sub: 'Atenção primária & SUS',
    sectionId: 'para-gestao-publica',
    icon: Landmark,
  },
  {
    label: 'Para empresas',
    sub: 'Saúde do trabalhador & NR-1',
    sectionId: 'para-empresas',
    icon: Building2,
  },
  {
    label: 'Para você',
    sub: 'App O Bom Doutor',
    sectionId: 'para-voce',
    icon: HeartHandshake,
  },
]
</script>

<template>
  <section id="inicio" class="relative overflow-hidden bg-linear-to-b from-[#F4F8FC] via-white to-white">
    <div class="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none"></div>
    <div
      class="pointer-events-none absolute -top-28 right-[-8rem] w-[36rem] h-[36rem] rounded-full bg-[#2484D6]/12 blur-3xl"
    ></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 pt-10 pb-14 sm:px-8 lg:px-10 lg:pt-14 lg:pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <!-- Esquerda -->
        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-wrap items-center gap-2.5 relative z-40" data-reveal="load">
            <BirusBadge
              dot
              variant="info"
              class="bg-[#EAF2F8] border border-[#CBD8E6] rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0D3B66]"
            >
              Tecnologia &amp; Acolhimento Humano
            </BirusBadge>

            <BirusHoverCard side="bottom" align="start" size="lg" class="bg-white text-[#0B1F33] border-[#E2EAF2] shadow-2xl z-[9999px]">
              <template #trigger>
                <button
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F6F9FC] border border-[#E2EAF2] px-3 py-1.5 text-xs font-medium text-[#52657A] hover:text-[#0D3B66] transition-colors cursor-pointer"
                >
                  <ShieldCheck class="w-3.5 h-3.5 text-[#2484D6]" />
                  Regulado CFM &amp; LGPD
                  <Info class="w-3 h-3 opacity-70" />
                </button>
              </template>

              <div class="space-y-2.5 text-left">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-xl bg-[#0D3B66] text-white flex items-center justify-center shrink-0">
                    <Stethoscope class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-[11px] font-bold text-[#2484D6] uppercase tracking-wider">Governança Clínica</p>
                    <p class="text-sm font-bold text-[#072642]">CSM Saúde e Tecnologia S/A</p>
                  </div>
                </div>
                <p class="text-xs text-[#52657A] leading-relaxed">
                  Telessaúde em conformidade com as Resoluções CFM nº 2.314/2022 e nº 2.454/2026. Direção Técnica: Dr. Elias Fernando Miziara (CRM/BA 48.159 • CREMEB 18.366).
                </p>
              </div>
            </BirusHoverCard>
          </div>

          <div class="space-y-4" data-reveal="load" style="--reveal-delay: 120ms">
            <BirusHeading
              as="h1"
              weight="bold"
              balance
              class="text-[#072642] font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-[-0.03em]"
            >
              Saúde inteligente,
              <span class="text-[#2484D6]">humanizada</span> e contínua.
            </BirusHeading>

            <BirusText
              variant="lead"
              class="text-[#52657A] text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Conectamos diagnósticos precisos, inteligência de dados sob supervisão médica e o ecossistema <strong class="text-[#0D3B66] font-semibold">O Bom Doutor</strong> para cuidar de pessoas, empresas e redes públicas de saúde.
            </BirusText>
          </div>

          <div
            class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            data-reveal="load"
            style="--reveal-delay: 240ms"
          >
            <BirusButton
              size="lg"
              class="w-full sm:w-auto cursor-pointer rounded-full h-12.5 px-7 bg-[#2484D6] hover:bg-[#196BB5] text-white text-sm sm:text-base font-semibold gap-2 border-0 shadow-[0_10px_28px_-6px_rgba(36,132,214,0.55)]"
              @click="navigateToSection(router, 'fale-conosco')"
            >
              <Sparkles class="w-4 h-4" />
              Fale conosco
              <ArrowRight class="w-4 h-4" />
            </BirusButton>

            <BirusButton
              size="lg"
              variant="outline"
              class="w-full sm:w-auto cursor-pointer rounded-full h-12.5 px-6 bg-white hover:bg-[#F6F9FC] text-[#0D3B66] border-[#CBD8E6] text-sm sm:text-base font-semibold gap-2"
              @click="navigateToSection(router, 'programas', 'visao-geral')"
            >
              Conhecer programas
            </BirusButton>
          </div>

          <div class="pt-3 space-y-2.5" data-reveal="load" style="--reveal-delay: 360ms">
            <p class="text-[11px] font-bold uppercase tracking-wider text-[#52657A]">
              Direcione sua jornada
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                v-for="item in audienceShortcuts"
                :key="item.sectionId"
                type="button"
                class="group text-left rounded-2xl border border-[#E2EAF2] bg-white hover:border-[#2484D6] hover:shadow-md p-3 transition-all duration-200 flex items-center gap-2.5 cursor-pointer"
                @click="navigateToSection(router, item.sectionId)"
              >
                <div class="w-8 h-8 rounded-xl bg-[#EAF2F8] text-[#0D3B66] group-hover:bg-[#2484D6] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <component :is="item.icon" class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <p class="text-xs font-bold text-[#072642] truncate">{{ item.label }}</p>
                  <p class="text-[11px] text-[#52657A] truncate">{{ item.sub }}</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- Direita -->
        <div
          class="lg:col-span-6 relative"
          data-reveal="load"
          style="--reveal-delay: 280ms"
        >
          <div class="relative rounded-[2rem] overflow-hidden border border-[#E2EAF2] shadow-[0_28px_70px_-20px_rgba(7,38,66,0.22)] bg-[#072642]">
            <img
              src="/images/background-hero.webp"
              alt="Atendimento médico humanizado CSM Saúde"
              width="4096"
              height="2296"
              class="w-full h-[360px] sm:h-[440px] lg:h-[480px] object-cover object-center"
            />
            <div class="absolute inset-0 bg-linear-to-t from-[#072642]/70 via-transparent to-[#072642]/15"></div>

            <div class="">
              <BirusCard
                padding="none"
                class="rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg"
              >
                <!-- <div class="p-3.5 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0D3B66]">
                      <Clock3 class="w-3.5 h-3.5 text-[#2484D6]" />
                      Acesso Prioritário
                    </span>
                    <BirusBadge variant="success" dot class="text-[10px] px-2 py-0.5">
                      Online
                    </BirusBadge>
                  </div>
                  <p class="text-xs font-extrabold text-[#072642]">Triagem em menos de 10 min</p>
                  <BirusProgress :value="94" variant="info" size="sm" />
                </div> -->
              </BirusCard>
            </div>

            <!-- <div class="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
              <BirusCard
                padding="none"
                class="rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-xl"
              >
                <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-center gap-3">
                    <div class="flex -space-x-2">
                      <BirusAvatar name="Ana Costa" size="sm" status="online" class="ring-2 ring-white bg-[#2484D6] text-white" />
                      <BirusAvatar name="Marcos Lima" size="sm" class="ring-2 ring-white bg-[#0D3B66] text-white" />
                      <BirusAvatar name="Helena Rocha" size="sm" class="ring-2 ring-white bg-[#0EA5A4] text-white" />
                    </div>
                    <div>
                      <div class="flex items-center gap-1.5">
                        <BirusRating :model-value="5" readonly size="sm" />
                        <span class="text-xs font-bold text-[#072642]">100% aprovação</span>
                      </div>
                      <p class="text-[11px] text-[#52657A]">Na experiência médica completa</p>
                    </div>
                  </div>

                  <div class="sm:text-right border-t sm:border-t-0 sm:border-l border-[#E2EAF2] pt-2.5 sm:pt-0 sm:pl-4">
                    <p class="text-lg font-extrabold text-[#0D3B66] leading-none">99,2%</p>
                    <p class="text-[11px] text-[#52657A] mt-1">Resolutividade no 1º contato</p>
                  </div>
                </div>
              </BirusCard>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
