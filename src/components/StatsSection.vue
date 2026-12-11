<script setup>
import { RouterLink } from 'vue-router'
import {
  BirusAreaChart,
  BirusBadge,
  BirusButton,
  BirusHeading,
  BirusRadialChart,
  BirusStatCard,
  BirusText,
} from 'birus-ui'
import { ArrowRight } from '@lucide/vue'

const kpiCards = [
  {
    label: 'Aprovação médica completa',
    value: '100%',
    trend: 'Excelência',
    trendDirection: 'up',
    progress: 100,
    caption: 'Pacientes que aprovaram a experiência clínica do início ao fim.',
  },
  {
    label: 'Resolutividade no 1º contato',
    value: '99,2%',
    trend: 'Triagem IA',
    trendDirection: 'up',
    progress: 99,
    caption: 'Casos solucionados já na primeira consulta estruturada.',
  },
  {
    label: 'Estabilidade técnica da plataforma',
    value: '98,8%',
    trend: 'Alta disponibilidade',
    trendDirection: 'up',
    progress: 99,
    caption: 'Atendimentos concluídos sem dificuldades de acesso.',
  },
  {
    label: 'Nota máxima em recomendação',
    value: '75%',
    trend: 'Promotores NPS',
    trendDirection: 'up',
    progress: 75,
    caption: 'Usuários que atribuíram nota máxima ao recomendar a CSM.',
  },
]

const radialQualityItems = [
  { label: 'Aprovação na experiência médica', value: 100, max: 100, color: '#072642' },
  { label: 'Resolutividade no 1º atendimento', value: 99.2, max: 100, color: '#0D3B66' },
  { label: 'Estabilidade técnica de acesso', value: 98.8, max: 100, color: '#2484D6' },
  { label: 'Nota máxima em recomendação', value: 75, max: 100, color: '#5BB4F5' },
]

const continuityTrendData = [
  { ciclo: 'Mês 1', resolutividade: 94, adesao: 78 },
  { ciclo: 'Mês 2', resolutividade: 96, adesao: 84 },
  { ciclo: 'Mês 3', resolutividade: 97, adesao: 89 },
  { ciclo: 'Mês 4', resolutividade: 98, adesao: 93 },
  { ciclo: 'Mês 5', resolutividade: 99, adesao: 96 },
  { ciclo: 'Mês 6', resolutividade: 99.2, adesao: 98 },
]

const continuitySeries = [
  { key: 'resolutividade', label: 'Resolutividade Clínica (%)', color: '#0D3B66' },
  { key: 'adesao', label: 'Continuidade Preventiva (%)', color: '#2484D6' },
]
</script>

<template>
  <section id="healt-future" class="py-16 md:py-22 bg-[#F6F9FC] border-y border-[#E2EAF2] bg-dot-grid">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-4 max-w-2xl">
          <BirusBadge variant="secondary" class="bg-white text-[#0D3B66] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Resultados e Evidências
          </BirusBadge>
          <BirusHeading
            as="h2"
            weight="bold"
            accent-line
            class="font-extrabold text-3xl sm:text-4xl text-[#072642] leading-tight tracking-tight"
          >
            Saúde e tecnologia conectadas com resultados comprovados
          </BirusHeading>
        </div>

        <div class="flex flex-col sm:items-end gap-3">
          <BirusText class="text-sm text-[#52657A] lg:max-w-md lg:text-right leading-relaxed">
            Indicadores reais de qualidade assistencial, satisfação e estabilidade da plataforma CSM Saúde.
          </BirusText>
          <RouterLink to="/programas/resultados-e-evidencias">
            <BirusButton variant="outline" size="sm" class="rounded-full bg-white border-[#CBD8E6] text-[#0D3B66] gap-1.5">
              Ver painel completo de evidências
              <ArrowRight class="w-3.5 h-3.5" />
            </BirusButton>
          </RouterLink>
        </div>
      </div>

      <!-- 4 KPIs Executivos -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <BirusStatCard
          v-for="kpi in kpiCards"
          :key="kpi.label"
          :label="kpi.label"
          :value="kpi.value"
          :trend="kpi.trend"
          :trend-direction="kpi.trendDirection"
          :progress="kpi.progress"
          :caption="kpi.caption"
          class="rounded-2xl border-[#E2EAF2] bg-white hover:shadow-md transition-all"
        />
      </div>

      <!-- Gráficos SVG birusUI -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div class="lg:col-span-5 flex">
          <BirusRadialChart
            title="Índice de Qualidade Assistencial"
            description="Síntese dos pilares de aprovação clínica, resolutividade e estabilidade."
            :items="radialQualityItems"
            :size="184"
            :stroke-width="11"
            center-value="99,2%"
            center-label="Resolutividade"
            show-legend
            class="w-full rounded-3xl border-[#E2EAF2] bg-white shadow-xs flex flex-col justify-between"
          />
        </div>

        <div class="lg:col-span-7 flex">
          <BirusAreaChart
            title="Evolução do Cuidado Contínuo"
            description="Crescimento da resolutividade clínica e adesão preventiva ao longo do acompanhamento."
            :data="continuityTrendData"
            index-key="ciclo"
            :series="continuitySeries"
            curve="smooth"
            :height="230"
            value-suffix="%"
            show-grid
            show-legend
            class="w-full rounded-3xl border-[#E2EAF2] bg-white shadow-xs"
          />
        </div>
      </div>
    </div>
  </section>
</template>
