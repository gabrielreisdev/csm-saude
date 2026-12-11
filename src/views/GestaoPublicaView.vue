<script setup>
import { useRouter } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusSeparator,
  BirusTable,
  BirusText,
  BirusTimeline,
} from 'birus-ui'
import { ArrowRight, Award, CheckCircle2, FileCheck, Network, ShieldCheck } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()

const networkColumns = [
  { key: 'programa', label: 'Programa CSM' },
  { key: 'foco', label: 'Foco na Rede Pública' },
  { key: 'impacto', label: 'Benefício para a Gestão' },
]

const networkRows = [
  {
    programa: 'Atendimento Clínico (PAC)',
    foco: 'Demanda espontânea ambulatorial e triagem rápida',
    impacto: 'Redução de filas presenciais e 99,2% de resolutividade inicial',
  },
  {
    programa: 'Corpo Saudável (PCS)',
    foco: 'Linha de cuidado de hipertensos, diabéticos e obesidade',
    impacto: 'Prevenção de internações por condições sensíveis à APS',
  },
  {
    programa: 'Mente Saudável (PMS)',
    foco: 'Acolhimento psicossocial e apoio à rede RAPS',
    impacto: 'Acesso rápido e redução de agravamentos evitáveis',
  },
  {
    programa: 'Plataforma O Bom Doutor',
    foco: 'Prontuário unificado, CNS e vigilância epidemiológica',
    impacto: 'Painéis populacionais anonimizados para planejamento sanitário',
  },
]

const contractModels = [
  {
    icon: FileCheck,
    badge: 'Lei nº 14.133/2021',
    title: 'Licitação e Pregão Eletrônico',
    description:
      'Fornecimento de especificação técnica completa, matriz de SLAs (98,8% de disponibilidade) e métricas auditáveis de atendimento.',
  },
  {
    icon: Network,
    badge: 'Escala Regional',
    title: 'Consórcios Intermunicipais de Saúde',
    description:
      'Implantação compartilhada para múltiplos municípios com rateio proporcional por população coberta ou volume de teleconsultas.',
  },
  {
    icon: Award,
    badge: 'Validação Rápida',
    title: 'Projetos Piloto e Provas de Conceito',
    description:
      'Estruturação de piloto territorial controlado por 60 a 90 dias com mensuração de fila, satisfação e resolutividade.',
  },
  {
    icon: ShieldCheck,
    badge: 'Conformidade Total',
    title: 'Adesão LGPD e Segurança SUS',
    description:
      'Armazenamento preferencial em território nacional, proteção do CNS e relatórios de produção compatíveis com o gestor público.',
  },
]

const pilotTimeline = [
  {
    id: 'p1',
    title: 'Diagnóstico da demanda e parametrização territorial',
    badge: 'Semana 1',
    time: 'Dias 1 a 7',
    description:
      'Mapeamento das unidades básicas prioritárias, perfil epidemiológico e integração de fluxos com a Secretaria de Saúde.',
    status: 'info',
  },
  {
    id: 'p2',
    title: 'Configuração do ambiente e capacitação da rede',
    badge: 'Semana 2',
    time: 'Dias 8 a 15',
    description:
      'Habilitação do aplicativo O Bom Doutor, materiais de orientação aos cidadãos e treinamento das equipes locais.',
    status: 'primary',
  },
  {
    id: 'p3',
    title: 'Operação assistida com triagem < 10 min',
    badge: 'Semana 3–4',
    time: 'Dias 16 a 30',
    description:
      'Início dos atendimentos com acompanhamento diário de estabilidade técnica (98,8%) e resolutividade clínica.',
    status: 'success',
  },
  {
    id: 'p4',
    title: 'Entrega do relatório executivo de impacto',
    badge: 'Conclusão',
    time: 'Pós-30 dias',
    description:
      'Apresentação dos indicadores agregados de acesso, economia de encaminhamentos e satisfação da população.',
    status: 'primary',
  },
]
</script>

<template>
  <PageShell
    section-key="para-gestao-publica"
    badge="Setor Público & SUS"
    title="Para gestão pública"
    subtitle="Amplie a resolutividade da atenção primária, reduza filas na rede municipal e integre dados ao Cartão Nacional de Saúde (CNS) com segurança jurídica."
    dark-hero
    cta-label="Solicite uma proposta"
    cta-to="/fale-conosco#formulario"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <!-- 1. Atenção primária -->
      <section id="atencao-primaria" data-scroll-offset class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 flex flex-col items-start gap-4">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Atenção Primária
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Desafogue UBSs e prontos-atendimentos com triagem digital
          </BirusHeading>
          <BirusText class="text-[#3B4F66] text-base leading-relaxed">
            A CSM Saúde apoia secretarias municipais e estaduais na ampliação da capacidade resolutiva da Atenção Primária à Saúde (APS), com registro obrigatório do Cartão Nacional de Saúde (CNS) e suporte à notificação compulsória de agravos.
          </BirusText>
          <ul class="space-y-2.5 pt-1">
            <li
              v-for="item in [
                'Registro completo vinculado ao CNS do cidadão',
                'Prescrições eletrônicas e solicitações de exames padronizadas',
                'Encaminhamento coordenado para a rede presencial quando indicado',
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
            <img src="/images/senior-woman-using-phone.webp" alt="Atenção primária conectada" class="w-full h-80 object-cover" />
          </div>
        </div>
      </section>


      <!-- 2. Programas para a rede -->
      <section id="programas-para-a-rede" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Rede Assistencial
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Programas para a rede
          </BirusHeading>
        </div>

        <BirusTable :columns="networkColumns" :rows="networkRows" striped />
      </section>


      <!-- 3. Modelos de contratação -->
      <section id="modelos-de-contratacao" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Contratação Pública
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Modelos de contratação
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <BirusCard
            v-for="m in contractModels"
            :key="m.title"
            accent-top
            padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-[#F6F9FC] h-full"
          >
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between gap-3">
                <div class="w-10 h-10 rounded-xl bg-white border border-[#E2EAF2] text-[#0D3B66] flex items-center justify-center">
                  <component :is="m.icon" class="w-5 h-5" />
                </div>
                <BirusBadge variant="secondary" class="bg-white text-[#2484D6] border-[#CBD8E6] text-xs">
                  {{ m.badge }}
                </BirusBadge>
              </div>
              <h3 class="text-lg font-bold text-[#072642]">{{ m.title }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ m.description }}</p>
            </div>
          </BirusCard>
        </div>
      </section>


      <!-- 4. Casos e pilotos -->
      <section id="casos-e-pilotos" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Implantação Ágil
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Casos e pilotos
          </BirusHeading>
        </div>

        <div class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-8">
          <BirusTimeline :items="pilotTimeline" />
        </div>
      </section>

      <!-- 5. Solicite uma proposta -->
      <section id="solicite-uma-proposta" data-scroll-offset>
        <div class="rounded-3xl bg-[#072642] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Proposta Técnica</p>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-white">
              Solicite uma proposta para seu município ou consórcio
            </h2>
            <p class="text-sm sm:text-base text-white/80">
              Nossa equipe prepara o dimensionamento populacional e o desenho técnico sob medida para sua rede.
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
      </section>
    </div>
  </PageShell>
</template>
