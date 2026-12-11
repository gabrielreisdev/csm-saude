<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusProgress,
  BirusStepper,
  BirusText,
} from 'birus-ui'
import {
  ClipboardList,
  Cpu,
  UserCheck,
  HeartHandshake,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from '@lucide/vue'

const currentStepIndex = ref(0)

const journeySteps = [
  {
    number: '01',
    title: 'Triagem digital',
    description: 'Coleta rápida e intuitiva do seu momento atual.',
    fullDescription:
      'Você responde a perguntas rápidas e intuitivas pelo aplicativo ou navegador para entendermos seus sintomas, histórico e prioridades sem filas de espera.',
    icon: ClipboardList,
    duration: 'Menos de 10 minutos',
    deliverable: 'Resumo clínico pré-consulta estruturado',
    highlights: [
      'Interface acessível para todas as faixas etárias',
      'Identificação imediata de sinais de prioridade',
      'Disponível onde você estiver',
    ],
  },
  {
    number: '02',
    title: 'Avaliação precisa',
    description: 'Protocolos clínicos modernos e direcionamento.',
    fullDescription:
      'Cruzamos suas informações com protocolos clínicos baseados em evidências para organizar o contexto médico e direcionar o atendimento mais adequado.',
    icon: Cpu,
    duration: 'Processamento instantâneo',
    deliverable: 'Classificação assistencial sob supervisão médica',
    highlights: [
      'Apoio inteligente à decisão clínica',
      'Integração automática ao seu prontuário unificado',
      'Zero repetição desnecessária de perguntas',
    ],
  },
  {
    number: '03',
    title: 'Consulta humanizada',
    description: 'Especialistas preparados focados na saúde integral.',
    fullDescription:
      'Você conversa com médicos preparados que já conhecem seu histórico previamente, dedicando o tempo da consulta à escuta ativa, diagnóstico e acolhimento.',
    icon: UserCheck,
    duration: 'Tempo dedicado à escuta real',
    deliverable: 'Diagnóstico, conduta e prescrição digital assinada',
    highlights: [
      '99,2% de resolutividade já no primeiro contato',
      'Transmissão criptografada com sigilo médico',
      'Emissão digital de receitas, exames e atestados',
    ],
  },
  {
    number: '04',
    title: 'Cuidado contínuo',
    description: 'Acompanhamento próximo após a consulta.',
    fullDescription:
      'A jornada não termina ao fim da chamada: você recebe orientações claras no celular, lembretes preventivos e acompanhamento longitudinal da sua evolução.',
    icon: HeartHandshake,
    duration: 'Acompanhamento longitudinal 360°',
    deliverable: 'Plano de cuidado ativo no app O Bom Doutor',
    highlights: [
      'Histórico sempre acessível na palma da mão',
      'Monitoramento preventivo de indicadores de saúde',
      'Equipe conectada à sua evolução clínica',
    ],
  },
]

const activeStep = computed(() => journeySteps[currentStepIndex.value] || journeySteps[0])
const journeyProgress = computed(() => ((currentStepIndex.value + 1) / journeySteps.length) * 100)

function prevStep() {
  if (currentStepIndex.value > 0) currentStepIndex.value--
}

function nextStep() {
  if (currentStepIndex.value < journeySteps.length - 1) currentStepIndex.value++
}
</script>

<template>
  <section id="csm-experience" class="bg-white py-16 md:py-22">
    <div class="max-w-7xl mx-auto px-5 md:px-10 flex flex-col gap-10" data-reveal="up">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="space-y-4 max-w-xl">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Experiência CSM
          </BirusBadge>
          <BirusHeading
            as="h2"
            weight="bold"
            accent-line
            class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
          >
            Prático, rápido e pensado para o seu dia a dia
          </BirusHeading>
        </div>

        <RouterLink to="/para-voce/como-ser-atendido">
          <BirusButton variant="outline" size="sm" class="rounded-full border-[#CBD8E6] text-[#0D3B66] gap-1.5">
            Ver guia completo de atendimento
            <ArrowRight class="w-3.5 h-3.5" />
          </BirusButton>
        </RouterLink>
      </div>

      <div class="bg-[#F6F9FC] rounded-2xl p-5 sm:p-6 border border-[#E2EAF2]">
        <BirusStepper
          v-model="currentStepIndex"
          :steps="journeySteps"
          clickable
        />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <BirusCard
          variant="elevated"
          padding="none"
          class="lg:col-span-7 rounded-3xl bg-white border border-[#E2EAF2] shadow-[0_18px_45px_-24px_rgba(7,38,66,0.14)] flex flex-col justify-between overflow-hidden"
        >
          <div class="p-6 sm:p-8 space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#072642] text-white font-extrabold text-lg">
                  {{ activeStep.number }}
                </span>
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-[#2484D6]">
                    Etapa {{ currentStepIndex + 1 }} de {{ journeySteps.length }}
                  </p>
                  <BirusHeading as="h3" class="text-2xl font-bold text-[#072642] tracking-tight">
                    {{ activeStep.title }}
                  </BirusHeading>
                </div>
              </div>

              <BirusBadge variant="info" class="bg-[#EAF2F8] text-[#0D3B66] border-[#CBD8E6] text-xs font-semibold">
                {{ activeStep.duration }}
              </BirusBadge>
            </div>

            <BirusText class="text-[#3B4F66] text-base leading-relaxed">
              {{ activeStep.fullDescription }}
            </BirusText>

            <div class="rounded-2xl bg-[#F6F9FC] p-4 border border-[#E2EAF2] space-y-2.5">
              <p class="text-xs font-bold uppercase tracking-wider text-[#0D3B66]">
                Entrega desta etapa: {{ activeStep.deliverable }}
              </p>
              <ul class="space-y-2">
                <li
                  v-for="point in activeStep.highlights"
                  :key="point"
                  class="flex items-center gap-2.5 text-sm text-[#3B4F66]"
                >
                  <CheckCircle2 class="w-4 h-4 text-[#2484D6] shrink-0" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="px-6 sm:px-8 py-4 bg-[#F6F9FC] border-t border-[#E2EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex-1 max-w-xs space-y-1">
              <div class="flex justify-between text-[11px] font-medium text-[#52657A]">
                <span>Progresso da jornada</span>
                <span>{{ Math.round(journeyProgress) }}%</span>
              </div>
              <BirusProgress :value="journeyProgress" size="sm" />
            </div>

            <div class="flex items-center gap-2 self-end sm:self-auto">
              <BirusButton
                variant="outline"
                size="sm"
                :disabled="currentStepIndex === 0"
                class="rounded-full border-[#CBD8E6] text-[#0D3B66]"
                @click="prevStep"
              >
                <ArrowLeft class="w-4 h-4 mr-1" />
                Anterior
              </BirusButton>

              <BirusButton
                v-if="currentStepIndex < journeySteps.length - 1"
                size="sm"
                class="rounded-full bg-[#0D3B66] hover:bg-[#072642] text-white border-0 px-4"
                @click="nextStep"
              >
                Próxima etapa
                <ArrowRight class="w-4 h-4 ml-1" />
              </BirusButton>

              <RouterLink v-else to="/fale-conosco">
                <BirusButton
                  size="sm"
                  class="rounded-full bg-[#2484D6] hover:bg-[#196BB5] text-white border-0 px-4"
                >
                  Fale conosco
                  <ArrowRight class="w-4 h-4 ml-1" />
                </BirusButton>
              </RouterLink>
            </div>
          </div>
        </BirusCard>

        <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            v-for="(step, idx) in journeySteps"
            :key="step.number"
            type="button"
            :class="[
              'text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer',
              currentStepIndex === idx
                ? 'bg-[#072642] text-white border-[#072642] shadow-lg -translate-y-0.5'
                : 'bg-[#F6F9FC] text-[#0B1F33] border-[#E2EAF2] hover:bg-white hover:border-[#2484D6]',
            ]"
            @click="currentStepIndex = idx"
          >
            <div class="flex items-center justify-between">
              <span
                :class="[
                  'font-extrabold text-3xl leading-none',
                  currentStepIndex === idx ? 'text-[#7CC8FF]' : 'text-[#0D3B66]',
                ]"
              >
                {{ step.number }}
              </span>
              <component
                :is="step.icon"
                :class="[
                  'w-5 h-5',
                  currentStepIndex === idx ? 'text-[#BAE1FF]' : 'text-[#2484D6]',
                ]"
              />
            </div>

            <div class="space-y-1">
              <p class="font-bold text-base leading-snug">{{ step.title }}</p>
              <p
                :class="[
                  'text-xs leading-relaxed',
                  currentStepIndex === idx ? 'text-white/80' : 'text-[#52657A]',
                ]"
              >
                {{ step.description }}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
