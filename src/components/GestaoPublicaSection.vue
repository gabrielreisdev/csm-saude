<script setup>
import { useRouter } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { Activity, ArrowRight, Award, Check, FileCheck, Network } from '@lucide/vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()

const publicPillars = [
  {
    icon: Activity,
    badge: 'Atenção Primária',
    title: 'Atenção primária',
    description:
      'Triagem digital em menos de 10 minutos e AMO (Atendimento Médico Online) ambulatorial para reduzir filas nas UBSs e prontos-atendimentos, com registro no Cartão Nacional de Saúde (CNS).',
    points: ['Integração com CNS e sistemas SUS', 'Encaminhamento coordenado à rede'],
  },
  {
    icon: Network,
    badge: 'Rede Assistencial',
    title: 'Programas para a rede',
    description:
      'Implantação integrada do Atendimento Clínico (PAC), Corpo Saudável (PCS) e Mente Saudável (PMS) para linhas de cuidado e controle de crônicos.',
    points: ['Redução de internações evitáveis', 'Painéis epidemiológicos anonimizados'],
  },
  {
    icon: FileCheck,
    badge: 'Contratação',
    title: 'Modelos de contratação',
    description:
      'Formatos juridicamente estruturados pela Lei nº 14.133/2021 para municípios, estados, consórcios intermunicipais e organizações sociais de saúde.',
    points: ['Termos de referência e SLAs auditáveis', 'Consórcios regionais e pregões'],
  },
  {
    icon: Award,
    badge: 'Implantação Ágil',
    title: 'Casos e pilotos',
    description:
      'Projetos piloto municipais estruturados em 30 dias com capacitação da equipe local e entrega de relatório executivo de resolutividade e satisfação.',
    points: ['99,2% resolutividade no 1º contato', '98,8% de estabilidade técnica'],
  },
]
</script>

<template>
  <section id="para-gestao-publica" class="relative overflow-hidden bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#13466D] py-16 md:py-22 text-white">
    <div class="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#2484D6]/20 blur-3xl"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge dot variant="info" class="bg-white/12 text-[#BAE1FF] border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Para gestão pública
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-white text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Mais acesso e resolutividade para a rede pública de saúde
            </BirusHeading>
          </div>
          <div class="lg:col-span-6">
            <BirusText class="text-white/80 text-base sm:text-lg leading-relaxed">
              Soluções desenhadas para secretarias municipais, estaduais e consórcios ampliarem a atenção primária com segurança jurídica e conformidade SUS.
            </BirusText>
          </div>
        </div>
      </div>

      <!-- 4 Cards perfeitamente alinhados -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <BirusCard
          v-for="item in publicPillars"
          :key="item.title"
          padding="none"
          class="rounded-3xl bg-white text-[#0B1F33] border-0 shadow-xl flex flex-col h-full [&>div]:flex-1 [&>div]:flex [&>div]:flex-col"
        >
          <div class="p-6 sm:p-7 flex flex-col gap-4 flex-1">
            <div class="flex items-center justify-between gap-3">
              <div class="w-11 h-11 rounded-2xl bg-[#EAF2F8] text-[#0D3B66] flex items-center justify-center shrink-0">
                <component :is="item.icon" class="w-5 h-5" />
              </div>
              <BirusBadge variant="secondary" class="bg-[#F6F9FC] text-[#2484D6] border-[#CBD8E6] text-xs font-semibold">
                {{ item.badge }}
              </BirusBadge>
            </div>

            <div class="space-y-2">
              <h3 class="text-xl font-bold text-[#072642]">{{ item.title }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ item.description }}</p>
            </div>

            <ul class="mt-auto pt-4 border-t border-[#F1F5F9] space-y-2">
              <li
                v-for="pt in item.points"
                :key="pt"
                class="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0D3B66]"
              >
                <Check class="w-4 h-4 text-[#2484D6] shrink-0" />
                <span>{{ pt }}</span>
              </li>
            </ul>
          </div>
        </BirusCard>
      </div>

      <!-- Faixa 5º item do mapa: Solicite uma proposta -->
      <div class="rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-1.5 max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Setor Público &amp; SUS</p>
          <h3 class="text-xl sm:text-2xl font-bold text-white">
            Leve a CSM Saúde para a rede assistencial do seu município
          </h3>
          <p class="text-sm text-white/80">
            Solicite um dimensionamento populacional ou desenho técnico de projeto piloto.
          </p>
        </div>

        <BirusButton
          size="lg"
          class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-7 h-12 border-0 font-semibold gap-2 shrink-0"
          @click="navigateToSection(router, 'para-gestao-publica', 'solicite-uma-proposta')"
        >
          Solicite uma proposta
          <ArrowRight class="w-4 h-4" />
        </BirusButton>
      </div>
    </div>
  </section>
</template>
