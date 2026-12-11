<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  BirusAlert,
  BirusAreaChart,
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusFileUpload,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusStatCard,
  BirusStepper,
  BirusTable,
  BirusText,
  BirusTimeline,
  useToast,
} from 'birus-ui'
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Brain,
  CheckCircle2,
  Clock3,
  Cpu,
  Download,
  FileCheck,
  FolderHeart,
  HeartHandshake,
  HeartPulse,
  Layers,
  LifeBuoy,
  MapPin,
  Network,
  QrCode,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { PAGES_CONTENT } from '@/data/pagesContent'

const route = useRoute()
const { toast } = useToast()

const pageKey = computed(() => {
  const path = route.path.replace(/^\/+|\/+$/g, '')
  return path
})

const page = computed(() => PAGES_CONTENT[pageKey.value] || PAGES_CONTENT['quem-somos/nossa-historia'])

const iconMap = {
  Activity,
  Award,
  BarChart3,
  Brain,
  Clock3,
  Cpu,
  FileCheck,
  FolderHeart,
  HeartHandshake,
  HeartPulse,
  Layers,
  Network,
  QrCode,
  ShieldCheck,
  Stethoscope,
}

// Dados para gráficos da página de Resultados e Evidências
const radialItems = [
  { label: 'Aprovação médica completa', value: 100, max: 100, color: '#072642' },
  { label: 'Resolutividade no 1º contato', value: 99.2, max: 100, color: '#0D3B66' },
  { label: 'Estabilidade técnica', value: 98.8, max: 100, color: '#2484D6' },
  { label: 'Nota máxima recomendação', value: 75, max: 100, color: '#5BB4F5' },
]

const trendData = [
  { ciclo: 'Mês 1', resolutividade: 94, adesao: 78 },
  { ciclo: 'Mês 2', resolutividade: 96, adesao: 84 },
  { ciclo: 'Mês 3', resolutividade: 97, adesao: 89 },
  { ciclo: 'Mês 4', resolutividade: 98, adesao: 93 },
  { ciclo: 'Mês 5', resolutividade: 99, adesao: 96 },
  { ciclo: 'Mês 6', resolutividade: 99.2, adesao: 98 },
]

const trendSeries = [
  { key: 'resolutividade', label: 'Resolutividade Clínica (%)', color: '#0D3B66' },
  { key: 'adesao', label: 'Adesão Preventiva (%)', color: '#2484D6' },
]

// Estado do Stepper do App O Bom Doutor
const appStep = ref(0)
const appSteps = [
  { title: 'Instalar', description: 'iOS ou Android' },
  { title: 'Cadastrar', description: 'Dados seguros LGPD' },
  { title: 'Triagem', description: 'Menos de 10 min' },
  { title: 'Consultar', description: 'Médico & Receita' },
]

// Estado de candidatura na página Trabalhe Conosco
const selectedJobArea = ref('medicina')
const careerFiles = ref([])
const careerForm = reactive({
  name: '',
  email: '',
  area: 'medicina',
  linkedin: '',
})
const careerSubmitting = ref(false)

const careerAreaOptions = [
  { value: 'medicina', label: 'Corpo Clínico & Telemedicina' },
  { value: 'saude-mental', label: 'Programa Mente Saudável (Psicologia / Psiquiatria)' },
  { value: 'tecnologia', label: 'Engenharia, Produto & IA Clínica' },
  { value: 'operacoes', label: 'Operações, Qualidade & Sucesso do Cliente' },
]

function submitCareerForm() {
  if (!careerForm.name.trim() || !careerForm.email.trim()) {
    toast({
      title: 'Campos obrigatórios',
      description: 'Informe seu nome e e-mail para registrar seu perfil no banco de talentos.',
      variant: 'destructive',
    })
    return
  }
  careerSubmitting.value = true
  setTimeout(() => {
    careerSubmitting.value = false
    toast({
      title: 'Candidatura registrada!',
      description: 'Obrigado pelo interesse na CSM Saúde. Nossa equipe de Pessoas analisará seu perfil.',
      variant: 'success',
    })
    careerForm.name = ''
    careerForm.email = ''
    careerForm.linkedin = ''
    careerFiles.value = []
  }, 600)
}
</script>

<template>
  <PageShell
    :section-key="page.sectionKey"
    :badge="page.badge"
    :title="page.title"
    :subtitle="page.subtitle"
    :hero-metrics="page.heroMetrics || []"
    :cta-label="page.ctaLabel"
    :cta-to="page.ctaTo"
    :dark-hero="Boolean(page.darkHero)"
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-8 pb-12 md:pt-6 md:pb-16 space-y-12">
      <template v-for="(block, idx) in page.blocks" :key="idx">
        <!-- Bloco: Alerta -->
        <BirusAlert
          v-if="block.type === 'alert'"
          :variant="block.variant || 'info'"
          :title="block.title"
          :description="block.description"
          class="rounded-2xl"
        />

        <!-- Bloco: Split Image + Texto -->
        <section
          v-else-if="block.type === 'split-image'"
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div class="lg:col-span-6 flex flex-col items-start gap-5">
            <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs font-semibold">
              {{ block.eyebrow }}
            </BirusBadge>
            <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642] leading-tight">
              {{ block.title }}
            </BirusHeading>
            <div class="space-y-3">
              <BirusText
                v-for="p in block.paragraphs"
                :key="p"
                class="text-[#3B4F66] text-base leading-relaxed"
              >
                {{ p }}
              </BirusText>
            </div>
            <ul v-if="block.bullets?.length" class="space-y-2.5 pt-2">
              <li
                v-for="b in block.bullets"
                :key="b"
                class="flex items-start gap-2.5 text-sm font-medium text-[#0D3B66]"
              >
                <CheckCircle2 class="w-4.5 h-4.5 text-[#2484D6] shrink-0 mt-0.5" />
                <span>{{ b }}</span>
              </li>
            </ul>
          </div>

          <div class="lg:col-span-6">
            <div class="rounded-3xl overflow-hidden border border-[#E2EAF2] shadow-[0_20px_50px_-20px_rgba(7,38,66,0.18)]">
              <img
                :src="block.image"
                :alt="block.imageAlt"
                class="w-full h-[300px] sm:h-[300px] object-fit"
              />
            </div>
          </div>
        </section>

        <!-- Bloco: Feature Grid -->
        <section v-else-if="block.type === 'feature-grid'" class="space-y-6">
          <BirusHeading v-if="block.title" as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            {{ block.title }}
          </BirusHeading>

          <div
            :class="[
              'grid grid-cols-1 gap-6',
              block.columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3',
            ]"
          >
            <BirusCard
              v-for="item in block.items"
              :key="item.title"
              accent-top
              padding="none"
              class="rounded-2xl border-[#E2EAF2] bg-white hover:shadow-lg transition-all h-full"
            >
              <div class="p-6 flex flex-col justify-between gap-4 h-full">
                <div class="space-y-3">
                  <div class="flex items-center justify-between gap-3">
                    <div class="w-11 h-11 rounded-2xl bg-[#EAF2F8] text-[#0D3B66] flex items-center justify-center">
                      <component :is="iconMap[item.icon] || Activity" class="w-5 h-5" />
                    </div>
                    <BirusBadge variant="secondary" class="bg-[#F6F9FC] text-[#2484D6] border-[#E2EAF2] text-xs">
                      {{ item.badge }}
                    </BirusBadge>
                  </div>

                  <BirusHeading as="h3" class="text-lg font-bold text-[#072642]">
                    {{ item.title }}
                  </BirusHeading>
                  <BirusText class="text-sm text-[#52657A] leading-relaxed">
                    {{ item.description }}
                  </BirusText>
                </div>

                <div v-if="item.tags?.length" class="flex flex-wrap gap-1.5 pt-3 border-t border-[#F1F5F9]">
                  <BirusBadge
                    v-for="t in item.tags"
                    :key="t"
                    variant="secondary"
                    class="bg-[#F6F9FC] text-[#52657A] border-0 text-[11px]"
                  >
                    {{ t }}
                  </BirusBadge>
                </div>
              </div>
            </BirusCard>
          </div>
        </section>

        <!-- Bloco: Timeline -->
        <section v-else-if="block.type === 'timeline'" class="space-y-6">
          <div class="space-y-1.5">
            <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
              {{ block.title }}
            </BirusHeading>
            <BirusText v-if="block.subtitle" class="text-[#52657A] text-sm sm:text-base">
              {{ block.subtitle }}
            </BirusText>
          </div>

          <div class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-8">
            <BirusTimeline :items="block.items" />
          </div>
        </section>

        <!-- Bloco: Tabela -->
        <section v-else-if="block.type === 'table'" class="space-y-5">
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            {{ block.title }}
          </BirusHeading>
          <BirusTable :columns="block.columns" :rows="block.rows" striped />
        </section>

        <!-- Bloco: Stat Cards -->
        <section v-else-if="block.type === 'stats'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <BirusStatCard
            v-for="kpi in block.items"
            :key="kpi.label"
            :label="kpi.label"
            :value="kpi.value"
            :trend="kpi.trend"
            :trend-direction="kpi.trendDirection"
            :progress="kpi.progress"
            :caption="kpi.caption"
            class="rounded-2xl border-[#E2EAF2] bg-[#F6F9FC]"
          />
        </section>

        <!-- Bloco: Gráfico SVG -->
        <section v-else-if="block.type === 'charts'">
          <BirusAreaChart
            title="Evolução do Cuidado Contínuo"
            description="Adesão preventiva e resolutividade clínica ao longo dos ciclos de acompanhamento."
            :data="trendData"
            index-key="ciclo"
            :series="trendSeries"
            curve="smooth"
            :height="260"
            value-suffix="%"
            show-grid
            show-legend
            class="w-full rounded-3xl border-[#E2EAF2] bg-white"
          />
        </section>

        <!-- Bloco: Liderança -->
        <section v-else-if="block.type === 'leadership'" class="space-y-6">
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            {{ block.title }}
          </BirusHeading>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BirusCard
              v-for="m in block.members"
              :key="m.name"
              accent-top
              padding="none"
              class="rounded-3xl border-[#E2EAF2] bg-white shadow-xs"
            >
              <div class="p-6 space-y-4">
                <div class="flex items-center gap-3.5">
                  <BirusAvatar :name="m.name" size="lg" class="bg-[#0D3B66] text-white font-bold" />
                  <div>
                    <h3 class="font-bold text-lg text-[#072642] leading-snug">{{ m.name }}</h3>
                    <p class="text-xs font-semibold text-[#2484D6]">{{ m.role }}</p>
                    <p class="text-[11px] text-[#52657A] mt-0.5">{{ m.credential }}</p>
                  </div>
                </div>
                <BirusText class="text-sm text-[#3B4F66] leading-relaxed">{{ m.bio }}</BirusText>
                <div class="flex flex-wrap gap-1.5 pt-2 border-t border-[#F1F5F9]">
                  <BirusBadge
                    v-for="t in m.tags"
                    :key="t"
                    variant="secondary"
                    class="bg-[#F6F9FC] text-[#0D3B66] border-0 text-[11px]"
                  >
                    {{ t }}
                  </BirusBadge>
                </div>
              </div>
            </BirusCard>
          </div>
        </section>

        <!-- Bloco: Visão Geral de Programas -->
        <section v-else-if="block.type === 'program-overview'" class="space-y-10">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <RouterLink
              v-for="prog in [
                {
                  title: 'Atendimento Clínico',
                  badge: 'PAC',
                  image: '/images/background-pac.webp',
                  to: '/programas/atendimento-clinico',
                  desc: 'Prevenção, diagnóstico precoce e consultas com plano individual de saúde.',
                },
                {
                  title: 'Corpo Saudável',
                  badge: 'PCS',
                  image: '/images/background-pcs.webp',
                  to: '/programas/corpo-saudavel',
                  desc: 'Hábitos sustentáveis, controle metabólico e prevenção de doenças crônicas.',
                },
                {
                  title: 'Mente Saudável',
                  badge: 'PMS',
                  image: '/images/background-pms.webp',
                  to: '/programas/mente-saudavel',
                  desc: 'Equilíbrio emocional com acompanhamento individualizado e sigiloso.',
                },
              ]"
              :key="prog.badge"
              :to="prog.to"
              class="group block h-full"
            >
              <BirusCard
                variant="interactive"
                padding="none"
                class="rounded-3xl overflow-hidden border-[#E2EAF2] bg-white group-hover:shadow-xl group-hover:-translate-y-0.5 transition-all flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
              >
                <template #media>
                  <div class="relative h-48 overflow-hidden">
                    <img :src="prog.image" :alt="prog.title" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    <BirusBadge class="absolute top-3 right-3 bg-[#072642] text-white border-0 text-xs">
                      {{ prog.badge }}
                    </BirusBadge>
                  </div>
                </template>
                <div class="p-6 flex flex-col justify-between gap-4 flex-1">
                  <div class="space-y-2">
                    <BirusHeading as="h3" class="text-xl font-bold text-[#072642] group-hover:text-[#2484D6] transition-colors">{{ prog.title }}</BirusHeading>
                    <BirusText class="text-sm text-[#52657A]">{{ prog.desc }}</BirusText>
                  </div>
                  <span class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#2484D6] group-hover:text-[#0D3B66]">
                    Explorar programa
                    <ArrowRight class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </BirusCard>
            </RouterLink>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BirusCard padding="none" class="rounded-3xl bg-[#072642] text-white border-0">
              <div class="p-7 flex flex-col justify-between gap-5 h-full">
                <div class="space-y-2.5">
                  <BirusBadge class="bg-white/15 text-[#BAE1FF] border-0 text-xs">Plataforma Digital</BirusBadge>
                  <h3 class="text-2xl font-bold text-white">Plataforma O Bom Doutor</h3>
                  <p class="text-sm text-white/80 leading-relaxed">
                    Interface unificada para consultas online, prontuário eletrônico e acompanhamento contínuo dos três programas.
                  </p>
                </div>
                <RouterLink to="/programas/plataforma-o-bom-doutor">
                  <BirusButton class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full border-0 gap-2">
                    Conhecer a plataforma
                    <ArrowRight class="w-4 h-4" />
                  </BirusButton>
                </RouterLink>
              </div>
            </BirusCard>

            <BirusCard padding="none" class="rounded-3xl bg-[#F6F9FC] border-[#E2EAF2]">
              <div class="p-7 flex flex-col justify-between gap-5 h-full">
                <div class="space-y-2.5">
                  <BirusBadge class="bg-white text-[#0D3B66] border-[#CBD8E6] text-xs">Evidências Auditadas</BirusBadge>
                  <h3 class="text-2xl font-bold text-[#072642]">Resultados e evidências</h3>
                  <p class="text-sm text-[#52657A] leading-relaxed">
                    Veja nossos indicadores de 99,2% de resolutividade, 100% de aprovação médica e 98,8% de estabilidade técnica.
                  </p>
                </div>
                <RouterLink to="/programas/resultados-e-evidencias">
                  <BirusButton variant="outline" class="bg-white border-[#CBD8E6] text-[#0D3B66] rounded-full gap-2">
                    Ver painel de indicadores
                    <ArrowRight class="w-4 h-4" />
                  </BirusButton>
                </RouterLink>
              </div>
            </BirusCard>
          </div>
        </section>

        <!-- Bloco: App Download / O Bom Doutor -->
        <section v-else-if="block.type === 'app-download'" class="space-y-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 space-y-6">
              <img src="/images/logo-obd-sistema.svg" alt="O Bom Doutor" class="h-12 w-auto" />
              <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
                Seu cuidado médico completo na palma da mão
              </BirusHeading>
              <BirusText class="text-base text-[#52657A] leading-relaxed">
                O aplicativo O Bom Doutor conecta você aos programas Atendimento Clínico, Corpo Saudável e Mente Saudável com acesso ao seu prontuário, receitas digitais e acompanhamento preventivo.
              </BirusText>

              <div class="flex flex-wrap gap-3">
                <a
                  href="#como-instalar"
                  class="inline-flex items-center gap-3 rounded-2xl bg-[#072642] hover:bg-[#0D3B66] text-white px-5 py-3 transition-colors"
                >
                  <Download class="w-5 h-5 text-[#7CC8FF]" />
                  <div class="text-left">
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Disponível na</p>
                    <p class="text-sm font-bold leading-tight">App Store (iOS)</p>
                  </div>
                </a>

                <a
                  href="#como-instalar"
                  class="inline-flex items-center gap-3 rounded-2xl bg-[#0D3B66] hover:bg-[#2484D6] text-white px-5 py-3 transition-colors"
                >
                  <Smartphone class="w-5 h-5 text-[#7CC8FF]" />
                  <div class="text-left">
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Disponível no</p>
                    <p class="text-sm font-bold leading-tight">Google Play (Android)</p>
                  </div>
                </a>

                <RouterLink to="/para-voce/suporte-ao-aplicativo">
                  <BirusButton variant="outline" class="h-[54px] rounded-2xl border-[#CBD8E6] text-[#0D3B66] gap-2 px-5">
                    <LifeBuoy class="w-4 h-4" />
                    Suporte ao aplicativo
                  </BirusButton>
                </RouterLink>
              </div>
            </div>

            <div class="lg:col-span-6">
              <div class="relative rounded-3xl overflow-hidden bg-linear-to-br from-[#072642] to-[#13466D] p-8 text-white flex flex-col sm:flex-row items-center gap-6 shadow-xl">
                <img
                  src="/images/medico-obd-tela-login.webp"
                  alt="App O Bom Doutor"
                  class="h-64 w-auto object-contain rounded-2xl bg-white/5 px-3 pt-3"
                />
                <div class="space-y-3">
                  <div class="w-14 h-14 rounded-2xl bg-white text-[#072642] flex items-center justify-center">
                    <QrCode class="w-8 h-8" />
                  </div>
                  <h3 class="text-xl font-bold text-white">Acesso em menos de 10 minutos</h3>
                  <p class="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Receba orientações médicas, consulte seu histórico clínico e baixe prescrições assinadas digitalmente com total segurança.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="como-instalar" class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-8 space-y-5">
            <h3 class="text-lg font-bold text-[#072642]">Passo a passo para começar no aplicativo</h3>
            <BirusStepper v-model="appStep" :steps="appSteps" clickable />
          </div>
        </section>

        <!-- Bloco: Carreiras (Trabalhe Conosco) -->
        <section v-else-if="block.type === 'careers'" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 space-y-4">
            <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
              Áreas de atuação abertas
            </BirusHeading>
            <div class="space-y-4">
              <BirusCard
                v-for="area in block.areas"
                :key="area.id"
                variant="interactive"
                padding="none"
                :class="[
                  'rounded-2xl border transition-all cursor-pointer',
                  selectedJobArea === area.id ? 'border-[#2484D6] bg-[#F6F9FC]' : 'border-[#E2EAF2] bg-white',
                ]"
                @click="
                  selectedJobArea = area.id;
                  careerForm.area = area.id
                "
              >
                <div class="p-5 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="font-bold text-base text-[#072642]">{{ area.title }}</h3>
                    <BirusBadge variant="secondary" class="bg-white border-[#CBD8E6] text-[#0D3B66] text-[11px]">
                      {{ area.location }}
                    </BirusBadge>
                  </div>
                  <p class="text-xs font-semibold text-[#2484D6]">{{ area.roleType }}</p>
                  <p class="text-sm text-[#52657A] leading-relaxed">{{ area.description }}</p>
                </div>
              </BirusCard>
            </div>
          </div>

          <BirusCard padding="none" class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-white shadow-md">
            <form class="p-6 sm:p-8 space-y-4" @submit.prevent="submitCareerForm">
              <div class="space-y-1">
                <h3 class="text-xl font-bold text-[#072642]">Envie seu currículo</h3>
                <p class="text-xs text-[#52657A] flex items-center gap-1.5">
                  <MapPin class="w-3.5 h-3.5 text-[#2484D6]" />
                  Banco de talentos — Salvador/BA e trabalho remoto
                </p>
              </div>

              <BirusSeparator />

              <BirusSelect
                v-model="careerForm.area"
                label="Área de interesse"
                :options="careerAreaOptions"
              />

              <BirusInput
                v-model="careerForm.name"
                label="Nome completo"
                placeholder="Seu nome"
                required
              />

              <BirusInput
                v-model="careerForm.email"
                type="email"
                label="E-mail"
                placeholder="seuemail@exemplo.com"
                required
              />

              <BirusInput
                v-model="careerForm.linkedin"
                label="LinkedIn ou Lattes (opcional)"
                placeholder="https://linkedin.com/in/..."
              />

              <BirusFileUpload
                v-model="careerFiles"
                accept=".pdf,.doc,.docx"
                :multiple="false"
                :max-size-mb="5"
                label="Anexe seu currículo (PDF até 5MB)"
                hint="Arraste ou clique para selecionar seu arquivo"
              />

              <BirusButton
                type="submit"
                block
                size="lg"
                :loading="careerSubmitting"
                class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-xl border-0 mt-2"
              >
                Enviar candidatura
              </BirusButton>
            </form>
          </BirusCard>
        </section>
      </template>
    </div>
  </PageShell>
</template>
