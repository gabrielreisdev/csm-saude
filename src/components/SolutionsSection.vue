<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusSeparator,
  BirusTabs,
  BirusText,
} from 'birus-ui'
import {
  Stethoscope,
  HeartPulse,
  Brain,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Sparkles,
} from '@lucide/vue'

const activeProgramTab = ref('clinico')

const programTabs = [
  { value: 'clinico', label: 'Atendimento Clínico', badge: 'PAC' },
  { value: 'corpo', label: 'Corpo Saudável', badge: 'PCS' },
  { value: 'mente', label: 'Mente Saudável', badge: 'PMS' },
]

const programsMap = {
  clinico: {
    key: 'clinico',
    to: '/programas/atendimento-clinico',
    tag: 'Prevenção & Diagnóstico Precoce',
    title: 'Programa de Atendimento Clínico',
    subtitle: 'Cuidado médico personalizado com foco em resolutividade e acompanhamento longitudinal.',
    image: '/images/background-pac.webp',
    alt: 'Programa de Atendimento Clínico CSM Saúde',
    icon: Stethoscope,
    description:
      'Oferece acompanhamento focado na prevenção, diagnóstico precoce e cuidado personalizado. Por meio de consultas estruturadas e monitoramento da saúde, cada paciente recebe um plano individual para elevar sua qualidade de vida.',
    deliverables: [
      'Consultas médicas por teleconsulta e suporte presencial',
      'Plano individual de cuidado preventivo e rastreamento',
      'Solicitação de exames, atestados e prescrição digital',
      'Prontuário unificado com histórico completo de evolução',
    ],
    audiences: ['Pacientes & Famílias', 'Empresas', 'Gestão Pública'],
  },
  corpo: {
    key: 'corpo',
    to: '/programas/corpo-saudavel',
    tag: 'Hábitos, Nutrição & Controle Metabólico',
    title: 'Programa Corpo Saudável',
    subtitle: 'Promoção ativa da saúde física, controle de peso e prevenção de condições crônicas.',
    image: '/images/background-pcs.webp',
    alt: 'Programa Corpo Saudável CSM Saúde',
    icon: HeartPulse,
    description:
      'Promove saúde e bem-estar por meio de cuidado personalizado e preventivo, ajudando a desenvolver hábitos sustentáveis, controlar fatores de risco cardiovasculares e metabólicos e melhorar a vitalidade no dia a dia.',
    deliverables: [
      'Monitoramento antropométrico e de composição corporal',
      'Acompanhamento de pressão arterial, glicemia e crônicos',
      'Integração opcional com balanças e wearables',
      'Metas práticas de atividade física, sono e nutrição',
    ],
    audiences: ['Longevidade & Bem-estar', 'Empresas', 'Crônicos'],
  },
  mente: {
    key: 'mente',
    to: '/programas/mente-saudavel',
    tag: 'Saúde Emocional & NR-1',
    title: 'Programa Mente Saudável',
    subtitle: 'Acolhimento individualizado para equilíbrio emocional e saúde mental sustentável.',
    image: '/images/background-pms.webp',
    alt: 'Programa Mente Saudável CSM Saúde',
    icon: Brain,
    description:
      'Promove equilíbrio emocional e bem-estar por meio de acompanhamento individualizado e sigiloso, incentivando hábitos saudáveis e estratégias práticas para lidar melhor com os desafios da rotina.',
    deliverables: [
      'Escuta qualificada e acompanhamento longitudinal contínuo',
      'Prevenção de estresse ocupacional e suporte à NR-1',
      'Ambiente digital seguro com sigilo médico absoluto',
      'Orientações práticas de rotina, sono e saúde emocional',
    ],
    audiences: ['Saúde Mental', 'Empresas & NR-1', 'Acolhimento Individual'],
  },
}

const currentProgram = computed(() => programsMap[activeProgramTab.value] || programsMap.clinico)
</script>

<template>
  <section id="solutions" class="bg-[#F6F9FC] py-16 md:py-22 border-y border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-12" data-reveal="up">
      <!-- Cabeçalho -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-4 max-w-2xl">
          <BirusBadge variant="secondary" class="bg-white text-[#0D3B66] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Programas &amp; Plataforma
          </BirusBadge>
          <BirusHeading
            as="h2"
            weight="bold"
            accent-line
            class="text-[#072642] font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight"
          >
            Seu assistente médico pessoal, ao alcance das suas mãos
          </BirusHeading>
        </div>

        <div class="flex flex-col sm:items-end gap-3">
          <BirusText class="text-sm sm:text-base text-[#52657A] lg:max-w-md lg:text-right leading-relaxed">
            Um sistema integrado com três programas assistenciais reunindo consultas, monitoramento e orientações no app <strong class="text-[#0D3B66]">O Bom Doutor</strong>.
          </BirusText>
          <RouterLink to="/programas" class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2484D6] hover:text-[#0D3B66]">
            Ver visão geral dos programas
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>
      </div>

      <!-- Showcase Principal: O Bom Doutor -->
      <BirusCard
        variant="elevated"
        padding="none"
        class="overflow-hidden rounded-3xl bg-white border border-[#E2EAF2] shadow-[0_20px_50px_-24px_rgba(7,38,66,0.16)]"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div class="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <img
              src="/images/senior-woman-using-phone.webp"
              alt="Paciente utilizando o aplicativo O Bom Doutor no celular"
              loading="lazy"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-linear-to-t from-[#072642]/88 via-[#072642]/25 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white space-y-2">
              <BirusBadge class="bg-[#2484D6] text-white border-0 text-xs font-semibold">
                Plataforma O Bom Doutor
              </BirusBadge>
              <BirusHeading as="h3" weight="bold" class="text-white text-2xl sm:text-3xl font-bold tracking-tight">
                Uma plataforma, várias jornadas!
              </BirusHeading>
            </div>
          </div>

          <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
            <div class="space-y-4">
              <img
                src="/images/logo-obd-sistema.svg"
                alt="Logo O Bom Doutor"
                class="h-11 w-auto"
              />
              <BirusHeading as="h4" class="text-[#072642] font-bold text-xl sm:text-2xl tracking-tight">
                Um sistema, três soluções integradas em saúde.
              </BirusHeading>
              <BirusText class="text-[#52657A] text-sm leading-relaxed">
                O aplicativo conecta pacientes, equipes médicas e indicadores preventivos em uma experiência acessível para todas as gerações.
              </BirusText>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-3 border-t border-[#F1F5F9]">
              <RouterLink to="/programas/plataforma-o-bom-doutor">
                <BirusButton class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-5 border-0 gap-2 text-xs sm:text-sm font-semibold">
                  <Sparkles class="w-4 h-4" />
                  Conhecer a plataforma
                </BirusButton>
              </RouterLink>

              <RouterLink to="/para-voce/baixe-o-aplicativo">
                <BirusButton
                  variant="outline"
                  class="bg-white hover:bg-[#F6F9FC] text-[#0D3B66] rounded-full px-4 border-[#CBD8E6] gap-1.5 text-xs sm:text-sm font-semibold"
                >
                  <Smartphone class="w-4 h-4" />
                  Baixar aplicativo
                </BirusButton>
              </RouterLink>
            </div>
          </div>
        </div>
      </BirusCard>

      <!-- Tabs dos 3 Programas -->
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p class="text-sm font-bold text-[#072642]">Programas Assistenciais Integrados</p>
            <p class="text-xs text-[#52657A]">Alterne entre os programas ou acesse a página dedicada de cada solução</p>
          </div>

          <BirusTabs
            v-model="activeProgramTab"
            :tabs="programTabs"
            variant="pills"
            class="bg-white p-1.5 rounded-2xl border border-[#E2EAF2] shadow-xs"
          >
            <template #icon-clinico>
              <Stethoscope class="w-4 h-4 mr-1.5" />
            </template>
            <template #icon-corpo>
              <HeartPulse class="w-4 h-4 mr-1.5" />
            </template>
            <template #icon-mente>
              <Brain class="w-4 h-4 mr-1.5" />
            </template>
          </BirusTabs>
        </div>

        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <BirusCard
            :key="currentProgram.key"
            variant="featured"
            accent-top
            padding="none"
            class="rounded-3xl bg-white border border-[#E2EAF2] shadow-md overflow-hidden"
          >
            <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div class="lg:col-span-5 relative min-h-[240px] lg:min-h-[340px] bg-[#EAF2F8]">
                <img
                  :src="currentProgram.image"
                  :alt="currentProgram.alt"
                  class="w-full h-full object-cover object-top"
                />
                <div class="absolute top-4 left-4">
                  <BirusBadge class="bg-[#072642]/90 text-white backdrop-blur-sm border-0 px-3 py-1 text-xs font-medium">
                    {{ currentProgram.tag }}
                  </BirusBadge>
                </div>
              </div>

              <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div class="space-y-4">
                  <div class="flex items-start justify-between gap-4">
                    <div class="space-y-1">
                      <BirusHeading as="h3" class="text-2xl sm:text-3xl font-bold text-[#072642] tracking-tight">
                        {{ currentProgram.title }}
                      </BirusHeading>
                      <p class="text-sm font-medium text-[#2484D6]">{{ currentProgram.subtitle }}</p>
                    </div>
                    <div class="hidden sm:flex w-11 h-11 rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] text-[#0D3B66] items-center justify-center shrink-0">
                      <component :is="currentProgram.icon" class="w-5 h-5" />
                    </div>
                  </div>

                  <BirusText class="text-[#3B4F66] text-sm sm:text-base leading-relaxed">
                    {{ currentProgram.description }}
                  </BirusText>

                  <BirusSeparator label="Principais entregas" />

                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <li
                      v-for="item in currentProgram.deliverables"
                      :key="item"
                      class="flex items-start gap-2 rounded-xl bg-[#F6F9FC] p-3 border border-[#E2EAF2]"
                    >
                      <CheckCircle2 class="w-4 h-4 text-[#2484D6] shrink-0 mt-0.5" />
                      <span class="text-xs sm:text-sm text-[#0B1F33] font-medium leading-snug">{{ item }}</span>
                    </li>
                  </ul>
                </div>

                <div class="pt-4 border-t border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <BirusBadge
                      v-for="aud in currentProgram.audiences"
                      :key="aud"
                      variant="secondary"
                      class="bg-[#F6F9FC] text-[#52657A] border-[#E2EAF2] text-xs"
                    >
                      {{ aud }}
                    </BirusBadge>
                  </div>

                  <RouterLink :to="currentProgram.to">
                    <BirusButton class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-5 border-0 gap-2 shrink-0 font-semibold text-xs sm:text-sm">
                      Ver página do programa
                      <ArrowRight class="w-4 h-4" />
                    </BirusButton>
                  </RouterLink>
                </div>
              </div>
            </div>
          </BirusCard>
        </Transition>
      </div>
    </div>
  </section>
</template>
