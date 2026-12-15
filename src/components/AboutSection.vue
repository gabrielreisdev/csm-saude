<script setup>
import { RouterLink } from 'vue-router'
import { BirusAlert, BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { Smartphone, BarChart3, HeartHandshake, CheckCircle2, ArrowRight } from '@lucide/vue'

const pillars = [
  {
    image: '/images/card-praticidade.webp',
    alt: 'Mulher utilizando serviço digital de saúde',
    badge: 'Jornada Fluida',
    icon: Smartphone,
    title: 'Praticidade em cada etapa',
    description: 'Fluxos digitais intuitivos do agendamento ao acompanhamento pós-consulta, sem burocracia.',
    highlights: ['Agendamento simplificado', 'Prescrições e exames no celular'],
  },
  {
    image: '/images/card-decisoes.webp',
    alt: 'Monitoramento inteligente de dados em saúde',
    badge: 'Inteligência Clínica',
    icon: BarChart3,
    title: 'Decisões baseadas em dados',
    description: 'Monitoramento inteligente de indicadores clínicos para um cuidado preventivo, preditivo e assertivo.',
    highlights: ['Protocolos baseados em evidências', 'Prevenção ativa de riscos'],
  },
  {
    image: '/images/card-acolhimento.webp',
    alt: 'Acolhimento humano em saúde',
    badge: 'Cuidado Humano',
    icon: HeartHandshake,
    title: 'Acolhimento real',
    description: 'Atendimento médico humanizado e escuta ativa em todas as etapas da sua jornada de saúde.',
    highlights: ['Médicos que conhecem seu contexto', 'Continuidade pós-atendimento'],
  },
]
</script>

<template>
  <section id="who-is-us" class="py-16 md:py-22 bg-white">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-12" data-reveal="up">
      <!-- Cabeçalho Editorial em 2 Colunas Alinhado pelo Topo -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Quem Somos
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading
              as="h2"
              weight="bold"
              class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
            >
              Tecnologia e inovação a serviço da saúde humana
            </BirusHeading>
          </div>

          <div class="lg:col-span-6 space-y-4">
            <BirusText class="text-base sm:text-lg text-[#3B4F66] leading-relaxed">
              Na <strong class="text-[#072642]">CSM Saúde</strong>, integramos medicina de excelência e tecnologia própria para transformar a forma como o cuidado é oferecido e acompanhado em todo o país.
            </BirusText>
            <div class="flex flex-wrap gap-3">
              <RouterLink to="/quem-somos/nossa-historia">
                <BirusButton variant="outline" size="sm" class="rounded-full border-[#CBD8E6] text-[#0D3B66] gap-1.5">
                  Nossa história
                  <ArrowRight class="w-3.5 h-3.5" />
                </BirusButton>
              </RouterLink>
              <RouterLink to="/quem-somos/estrutura-e-governanca-clinica">
                <BirusButton variant="ghost" size="sm" class="rounded-full text-[#2484D6] hover:bg-[#EAF2F8]">
                  Estrutura e governança clínica
                </BirusButton>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <BirusAlert
        variant="info"
        title="Inteligência Artificial com Supervisão Médica Garantida"
        description="A tecnologia organiza dados e agiliza a triagem, mas cada diagnóstico, conduta e prescrição é tomado exclusivamente por médicos habilitados, sob governança da Comissão de IA e Atendimento Médico Online (AMO) (Res. CFM nº 2.454/2026)."
        class="bg-[#F6F9FC] border-[#E2EAF2] text-[#072642] rounded-2xl"
      />

      <!-- Grid de Pilares -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="item in pillars"
          :key="item.title"
          variant="interactive"
          accent-top
          padding="none"
          class="group flex flex-col h-full rounded-3xl overflow-hidden bg-white border border-[#E2EAF2] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
        >
          <template #media>
            <div class="relative h-52 overflow-hidden">
              <img
                :src="item.image"
                :alt="item.alt"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-linear-to-t from-[#072642]/55 via-transparent to-transparent"></div>
              <div class="absolute top-3.5 left-3.5">
                <BirusBadge class="bg-white/95 text-[#072642] backdrop-blur-sm border-0 font-semibold text-xs shadow-sm">
                  {{ item.badge }}
                </BirusBadge>
              </div>
              <div class="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-xl bg-[#0D3B66] text-white flex items-center justify-center shadow-md">
                <component :is="item.icon" class="w-5 h-5" />
              </div>
            </div>
          </template>

          <div class="p-6 flex flex-col justify-between gap-5 flex-1">
            <div class="space-y-2">
              <BirusHeading as="h3" class="font-bold text-xl text-[#072642] tracking-tight">
                {{ item.title }}
              </BirusHeading>
              <BirusText class="text-[#52657A] text-sm leading-relaxed">
                {{ item.description }}
              </BirusText>
            </div>

            <ul class="pt-4 border-t border-[#F1F5F9] space-y-2">
              <li
                v-for="point in item.highlights"
                :key="point"
                class="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0D3B66]"
              >
                <CheckCircle2 class="w-4 h-4 text-[#2484D6] shrink-0" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </BirusCard>
      </div>
    </div>
  </section>
</template>
