<script setup>
import { useRouter } from 'vue-router'
import {
  BirusAlert,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusSeparator,
  BirusTable,
  BirusText,
} from 'birus-ui'
import { ArrowRight, Brain, CheckCircle2, HeartPulse, Stethoscope } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()

const nr1Columns = [
  { key: 'pilar', label: 'Exigência NR-1 / Psicossocial' },
  { key: 'entrega', label: 'Solução CSM Saúde' },
  { key: 'garantia', label: 'Garantia Ética e Legal' },
]

const nr1Rows = [
  {
    pilar: 'Acolhimento preventivo contínuo',
    entrega: 'Programa Mente Saudável disponível via app O Bom Doutor',
    garantia: 'Adesão facultativa, sem impacto na relação de trabalho',
  },
  {
    pilar: 'Mapeamento populacional de riscos',
    entrega: 'Indicadores macro anonimizados de bem-estar, sono e estresse',
    garantia: 'Recorte mínimo de 20 participantes (art. 12 LGPD)',
  },
  {
    pilar: 'Acompanhamento de casos críticos',
    entrega: 'Direcionamento clínico integrado ao Atendimento Clínico (PAC)',
    garantia: 'Prontuário protegido sob guarda de 20 anos pela CSM Saúde',
  },
]

const employeePrograms = [
  {
    icon: Stethoscope,
    badge: 'PAC',
    title: 'Atendimento Clínico',
    description:
      'Triagem rápida em menos de 10 minutos e teleconsultas resolutivas para evitar agravamentos e deslocamentos.',
  },
  {
    icon: HeartPulse,
    badge: 'PCS',
    title: 'Corpo Saudável',
    description:
      'Apoio à redução de sinistralidade do plano de saúde com controle de peso, pressão arterial e hábitos.',
  },
  {
    icon: Brain,
    badge: 'PMS • NR-1',
    title: 'Mente Saudável',
    description:
      'Cuidado contínuo com a saúde emocional, prevenindo afastamentos por estresse, ansiedade e esgotamento.',
  },
]
</script>

<template>
  <PageShell
    section-key="para-empresas"
    badge="Empresas & RH"
    title="Para empresas"
    subtitle="Saúde do trabalhador, conformidade NR-1 em riscos psicossociais e programas de saúde integral para seus colaboradores com sigilo médico absoluto."
    cta-label="Solicite uma proposta"
    cta-to="/fale-conosco#formulario"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <!-- 1. Saúde do trabalhador -->
      <section id="saude-do-trabalhador" data-scroll-offset class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 flex flex-col items-start gap-4">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Saúde Ocupacional
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Saúde do trabalhador sem filas nem deslocamentos
          </BirusHeading>
          <BirusText class="text-[#3B4F66] text-base leading-relaxed">
            Com a CSM Saúde e o aplicativo O Bom Doutor, sua equipe tem acesso a triagem digital em menos de 10 minutos, consulta médica humanizada e emissão de receitas ou atestados digitais válidos nacionalmente.
          </BirusText>
          <ul class="space-y-2.5 pt-1">
            <li
              v-for="item in [
                'Redução do absenteísmo de curta duração',
                'Adesão voluntária sem gerar exposição trabalhista',
                'Sigilo absoluto: o RH nunca acessa prontuários individuais',
              ]"
              :key="item"
              class="flex items-start gap-2.5 text-sm font-medium text-[#0D3B66]"
            >
              <CheckCircle2 class="w-4.5 h-4.5 text-[#2484D6] shrink-0 mt-0.5" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-3xl overflow-hidden border border-[#E2EAF2] shadow-lg">
            <img src="/images/card-decisoes.webp" alt="Saúde do trabalhador" class="w-full h-80 object-cover" />
          </div>
        </div>
      </section>


      <!-- 2. Saúde mental e NR-1 -->
      <section id="saude-mental-e-nr-1" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Conformidade NR-1
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Saúde mental e NR-1
          </BirusHeading>
        </div>

        <BirusAlert
          variant="info"
          title="Conformidade NR-1 + LGPD sem risco jurídico"
          description="A empresa contratante recebe exclusivamente relatórios populacionais agregados e anonimizados (nunca segmentados com menos de 20 participantes), garantindo adesão voluntária e sigilo médico inviolável."
          class="bg-[#F6F9FC] border-[#E2EAF2] text-[#072642] rounded-2xl"
        />

        <BirusTable :columns="nr1Columns" :rows="nr1Rows" striped />
      </section>


      <!-- 3. Programas para colaboradores -->
      <section id="programas-para-colaboradores" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Benefício Integral
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Programas para colaboradores
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <BirusCard
            v-for="prog in employeePrograms"
            :key="prog.title"
            accent-top
            padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-[#F6F9FC] h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
          >
            <div class="p-6 flex flex-col gap-3 flex-1">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-white border border-[#E2EAF2] text-[#0D3B66] flex items-center justify-center">
                  <component :is="prog.icon" class="w-5 h-5" />
                </div>
                <BirusBadge variant="secondary" class="bg-white text-[#2484D6] border-[#CBD8E6] text-xs">
                  {{ prog.badge }}
                </BirusBadge>
              </div>
              <h3 class="text-lg font-bold text-[#072642]">{{ prog.title }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ prog.description }}</p>
            </div>
          </BirusCard>
        </div>
      </section>

      <!-- 4. Solicite uma proposta -->
      <section id="solicite-uma-proposta" data-scroll-offset>
        <div class="rounded-3xl bg-[#072642] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Proposta Empresarial</p>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-white">
              Solicite uma proposta para sua empresa
            </h2>
            <p class="text-sm sm:text-base text-white/80">
              Estruture saúde mental (NR-1) e acompanhamento médico contínuo sob medida para seus times.
            </p>
          </div>
          <BirusButton
            size="lg"
            class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-7 h-12 border-0 font-semibold gap-2 shrink-0"
            @click="navigateToSection(router, 'para-empresas', 'solicite-uma-proposta')"
          >
            Solicite uma proposta
            <ArrowRight class="w-4 h-4" />
          </BirusButton>
        </div>
      </section>
    </div>
  </PageShell>
</template>
