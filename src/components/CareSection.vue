<script setup>
import { RouterLink } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusProgress, BirusText } from 'birus-ui'
import { QrCode, Activity, FolderHeart, Check, ArrowUpRight } from '@lucide/vue'

const careCards = [
  {
    icon: QrCode,
    badge: 'Plantão & Agendamento',
    metricLabel: 'Agilidade na triagem inicial',
    metricValue: '< 10 min',
    progress: 95,
    title: 'Atendimento médico online e triagem inteligente',
    description:
      'Atendimento rápido e estruturado, com coleta inteligente de histórico clínico para que sua consulta seja mais objetiva, profunda e resolutiva.',
    bullets: [
      'Acesso imediato por QR Code ou aplicativo',
      'Coleta prévia estruturada de sinais e sintomas',
      'Encaminhamento preciso ao especialista',
    ],
  },
  {
    icon: Activity,
    badge: 'Saúde 360°',
    metricLabel: 'Foco em prevenção ativa',
    metricValue: 'Contínuo',
    progress: 100,
    title: 'Acompanhamento preventivo e longitudinal',
    description:
      'Monitoramento de indicadores vitais, estilo de vida e exames de alta precisão para identificar riscos precocemente antes que se tornem agravos.',
    bullets: [
      'Planos individuais de cuidado e metas',
      'Monitoramento de condições crônicas',
      'Integração com dispositivos de saúde',
    ],
  },
  {
    icon: FolderHeart,
    badge: 'Prontuário Unificado',
    metricLabel: 'Disponibilidade técnica',
    metricValue: '98,8%',
    progress: 99,
    title: 'Gestão integrada e segura do paciente',
    description:
      'Seu histórico clínico, resultados de exames, receitas digitais e orientações reunidos em um só lugar, conectando você a toda a equipe médica.',
    bullets: [
      'Prescrições eletrônicas com assinatura ICP-Brasil',
      'Criptografia ponta a ponta e sigilo médico',
      'Continuidade entre AMO (Atendimento Médico Online) e presencial',
    ],
  },
]
</script>

<template>
  <section
    id="how-we-care-you"
    class="relative overflow-hidden bg-linear-to-br from-[#02233E] via-[#04365E] to-[#105385] py-16 md:py-24"
  >
    <!-- Elementos decorativos sutis -->
    <div
      class="pointer-events-none absolute top-0 right-0 w-[30rem] h-[30rem] rounded-full bg-[#287BC0]/20 blur-3xl"
    ></div>
    <div
      class="pointer-events-none absolute bottom-0 left-10 w-[24rem] h-[24rem] rounded-full bg-[#5BB4F5]/10 blur-3xl"
    ></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 md:px-10 flex flex-col gap-12" data-reveal="up">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-white">
        <div class="space-y-4 max-w-2xl">
          <BirusBadge
            dot
            variant="info"
            class="bg-white/12 text-[#BAE1FF] border border-white/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
          >
            Como cuidamos de você
          </BirusBadge>
          <BirusHeading
            as="h2"
            weight="bold"
            class="text-white font-bold text-3xl sm:text-4xl leading-tight tracking-tight"
          >
            Uma experiência de saúde conectada, preventiva e simplificada
          </BirusHeading>
          <BirusText class="text-white/80 text-base sm:text-lg leading-relaxed">
            Eliminamos a fragmentação entre consultas, exames e retorno médico com uma arquitetura digital pensada para o cuidado integral.
          </BirusText>
        </div>

        <RouterLink to="/fale-conosco">
          <BirusButton
            variant="outline"
            class="w-fit bg-white/10 hover:bg-white/20 text-white border-white/25 rounded-full px-5 h-11 gap-2 shrink-0"
          >
            Levar para minha instituição
            <ArrowUpRight class="w-4 h-4" />
          </BirusButton>
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="card in careCards"
          :key="card.title"
          variant="elevated"
          padding="none"
          class="group rounded-2xl bg-white text-[#1C1C1C] border-0 shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full overflow-hidden [&>div]:flex-1 [&>div]:flex [&>div]:flex-col"
        >
          <div class="p-6 sm:p-7 flex flex-col gap-5 flex-1">
            <!-- Topo do Card -->
            <div class="flex justify-between items-center gap-3">
              <div
                class="bg-linear-to-br from-[#13466D] to-[#287BC0] rounded-2xl h-13 w-13 shrink-0 flex justify-center items-center shadow-md shadow-[#13466D]/20 group-hover:scale-105 transition-transform"
              >
                <component :is="card.icon" class="w-6 h-6 text-white" :stroke-width="2" />
              </div>

              <BirusBadge
                variant="secondary"
                class="bg-[#F2F6F9] text-[#13466D] border border-[#D5E2EC] px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
              >
                {{ card.badge }}
              </BirusBadge>
            </div>

            <!-- Título & Texto com altura mínima uniforme no desktop -->
            <div class="space-y-2.5 lg:min-h-[152px]">
              <BirusHeading as="h3" class="font-bold text-xl text-[#023155] leading-snug tracking-tight">
                {{ card.title }}
              </BirusHeading>
              <BirusText class="text-[#555555] text-sm sm:text-base leading-relaxed">
                {{ card.description }}
              </BirusText>
            </div>

            <!-- Checklist de diferenciais -->
            <ul class="space-y-2.5">
              <li
                v-for="bullet in card.bullets"
                :key="bullet"
                class="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151]"
              >
                <span class="mt-0.5 w-4.5 h-4.5 rounded-full bg-[#E6EEF4] text-[#13466D] flex items-center justify-center shrink-0">
                  <Check class="w-3 h-3" :stroke-width="2.5" />
                </span>
                <span>{{ bullet }}</span>
              </li>
            </ul>

            <!-- Indicador de performance alinhado na base -->
            <div class="mt-auto pt-4 border-t border-[#E6EEF4] space-y-2">
              <div class="flex items-center justify-between text-xs">
                <span class="text-[#555555] font-medium">{{ card.metricLabel }}</span>
                <span class="font-bold text-[#13466D]">{{ card.metricValue }}</span>
              </div>
              <BirusProgress :value="card.progress" variant="default" size="sm" />
            </div>
          </div>
        </BirusCard>
      </div>
    </div>
  </section>
</template>
