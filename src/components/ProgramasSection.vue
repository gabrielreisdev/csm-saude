<script setup>
import { RouterLink } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight, Brain, HeartPulse, LineChart, Smartphone, Stethoscope } from '@lucide/vue'

const programs = [
  {
    badge: 'PAC',
    icon: Stethoscope,
    image: '/images/background-pac.webp',
    title: 'Atendimento Clínico',
    to: '/programas/atendimento-clinico',
    description:
      'Acompanhamento focado em prevenção, diagnóstico precoce e consultas com plano individual para elevar a qualidade de vida.',
  },
  {
    badge: 'PCS',
    icon: HeartPulse,
    image: '/images/background-pcs.webp',
    title: 'Corpo Saudável',
    to: '/programas/corpo-saudavel',
    description:
      'Cuidado personalizado e preventivo para desenvolver hábitos saudáveis, controlar fatores de risco e cuidar de condições crônicas.',
  },
  {
    badge: 'PMS',
    icon: Brain,
    image: '/images/background-pms.webp',
    title: 'Mente Saudável',
    to: '/programas/mente-saudavel',
    description:
      'Equilíbrio emocional e bem-estar por meio de acompanhamento individualizado, sigiloso e estratégias práticas de rotina.',
  },
]
</script>

<template>
  <section id="programas" class="py-16 md:py-22 bg-[#F6F9FC] border-y border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-white text-[#0D3B66] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Programas
        </BirusBadge>

        <div class="">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Um sistema, três soluções integradas em saúde
            </BirusHeading>
          </div>
          <div class="lg:col-span-6 space-y-4">
            <BirusText class="text-base sm:text-md mt-2 text-[#52657A] leading-relaxed">
              Cada programa possui página dedicada com detalhes assistenciais, entregas e integração com a Plataforma <strong class="text-[#0D3B66]">O Bom Doutor</strong>.
            </BirusText>
            <div class="flex flex-wrap gap-3">
              <RouterLink to="/programas">
                <BirusButton variant="outline" size="sm" class="rounded-full bg-white border-[#CBD8E6] text-[#0D3B66] gap-1.5">
                  Visão geral dos programas
                  <ArrowRight class="w-3.5 h-3.5" />
                </BirusButton>
              </RouterLink>
              <RouterLink to="/programas/resultados-e-evidencias">
                <BirusButton variant="ghost" size="sm" class="rounded-full text-[#2484D6] hover:bg-[#EAF2F8] gap-1.5">
                  <LineChart class="w-3.5 h-3.5" />
                  Resultados e evidências
                </BirusButton>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid dos 3 Programas (card inteiro clicável) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <RouterLink
          v-for="prog in programs"
          :key="prog.to"
          :to="prog.to"
          class="group block h-full"
        >
          <BirusCard
            variant="interactive"
            padding="none"
            class="rounded-3xl overflow-hidden bg-white border border-[#E2EAF2] shadow-xs group-hover:shadow-xl group-hover:-translate-y-0.5 transition-all flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
          >
            <template #media>
              <div class="relative h-48 overflow-hidden">
                <img
                  :src="prog.image"
                  :alt="prog.title"
                  class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <BirusBadge class="absolute top-3 right-3 bg-[#072642] text-white border-0 text-xs">
                  {{ prog.badge }}
                </BirusBadge>
              </div>
            </template>

            <div class="p-6 flex flex-col gap-4 flex-1">
              <div class="space-y-2">
                <h3 class="text-xl font-bold text-[#072642] group-hover:text-[#2484D6] transition-colors">{{ prog.title }}</h3>
                <p class="text-sm text-[#52657A] leading-relaxed">{{ prog.description }}</p>
              </div>

              <div class="mt-auto pt-3 border-t border-[#F1F5F9]">
                <BirusButton
                  variant="outline"
                  size="sm"
                  block
                  class="rounded-full border-[#CBD8E6] text-[#0D3B66] justify-between pointer-events-none"
                >
                  <span>Acessar página do programa</span>
                  <ArrowRight class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </BirusButton>
              </div>
            </div>
          </BirusCard>
        </RouterLink>
      </div>

      <!-- Card Horizontal: Plataforma O Bom Doutor -->
      <BirusCard
        padding="none"
        class="rounded-3xl bg-white border-[#E2EAF2] overflow-hidden shadow-sm"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div class="lg:col-span-5 relative min-h-[220px]">
            <img
              src="/images/senior-woman-using-phone.webp"
              alt="Plataforma O Bom Doutor"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-linear-to-t from-[#072642]/80 via-transparent to-transparent"></div>
            <p class="absolute bottom-5 left-6 text-white text-xl font-extrabold">
              Uma plataforma, várias jornadas!
            </p>
          </div>

          <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div class="space-y-2.5 max-w-xl">
              <img src="/images/logo-obd-sistema.svg" alt="Logo O Bom Doutor" class="h-10 w-auto" />
              <h3 class="text-xl sm:text-2xl font-bold text-[#072642]">Plataforma O Bom Doutor</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">
                Consultas, triagem digital, prontuário unificado e acompanhamento dos três programas em um só aplicativo.
              </p>
            </div>

            <RouterLink to="/programas/plataforma-o-bom-doutor" class="shrink-0">
              <BirusButton class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-6 h-11 border-0 gap-2 font-semibold">
                <Smartphone class="w-4 h-4" />
                Conhecer plataforma
                <ArrowRight class="w-4 h-4" />
              </BirusButton>
            </RouterLink>
          </div>
        </div>
      </BirusCard>
    </div>
  </section>
</template>
