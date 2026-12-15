<script setup>
import { reactive, ref } from 'vue'
import {
  BirusAlert,
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusFileUpload,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusTable,
  BirusTabs,
  BirusText,
  BirusTimeline,
  useToast,
} from 'birus-ui'
import {
  Activity,
  Award,
  BarChart3,
  CheckCircle2,
  Clock3,
  Cpu,
  FileCheck,
  HeartHandshake,
  Layers,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from '@lucide/vue'
import { activeTabs } from '@/composables/useSiteNavigation'

const { toast } = useToast()

const tabs = [
  { value: 'nossa-historia', label: 'Nossa história' },
  { value: 'missao-e-valores', label: 'Missão e valores' },
  { value: 'lideranca', label: 'Liderança' },
  { value: 'estrutura-e-governanca-clinica', label: 'Estrutura e governança clínica' },
  { value: 'qualidade-seguranca-e-privacidade', label: 'Qualidade, segurança e privacidade' },
  { value: 'grupo-csm', label: 'Grupo CSM' },
  { value: 'trabalhe-conosco', label: 'Trabalhe conosco' },
]

const historyTimeline = [
  {
    id: 'h1',
    title: 'Fundação da CSM Tecnologia e Base Digital',
    badge: 'Infraestrutura',
    time: 'Fase 1 • Engenharia de Saúde',
    description:
      'Desenvolvimento do núcleo tecnológico próprio para prontuário eletrônico unificado, criptografia e AMO (Atendimento Médico Online).',
    status: 'info',
  },
  {
    id: 'h2',
    title: 'Constituição da CSM Saúde e Tecnologia S/A',
    badge: 'CREMEB 18.366',
    time: 'Fase 2 • Operação Assistencial',
    description:
      'Habilitação formal como prestadora de serviços médicos ambulatoriais sob Direção Técnica Médica dedicada.',
    status: 'primary',
  },
  {
    id: 'h3',
    title: 'Lançamento dos Programas PAC, PCS e PMS',
    badge: 'O Bom Doutor',
    time: 'Fase 3 • Saúde 360°',
    description:
      'Integração do Atendimento Clínico, Corpo Saudável e Mente Saudável em uma única jornada digital.',
    status: 'success',
  },
  {
    id: 'h4',
    title: 'Comissão de IA & Atendimento Médico Online (AMO) (Res. CFM 2.454/2026)',
    badge: 'Governança',
    time: 'Fase 4 • IA Supervisionada',
    description:
      'Consolidação da triagem inteligente auditada por médicos e expansão para redes públicas e empresas NR-1.',
    status: 'primary',
  },
]

const values = [
  {
    icon: HeartHandshake,
    badge: 'Valor 01',
    title: 'Acolhimento real',
    description: 'Escuta qualificada, linguagem acessível e atenção integral em todas as fases do cuidado.',
  },
  {
    icon: ShieldCheck,
    badge: 'Valor 02',
    title: 'Ética e sigilo médico',
    description: 'Sigilo profissional permanente, rastreabilidade e respeito absoluto à autonomia do paciente.',
  },
  {
    icon: BarChart3,
    badge: 'Valor 03',
    title: 'Decisões por evidências',
    description: 'Protocolos clínicos atualizados e monitoramento preventivo orientado por dados confiáveis.',
  },
  {
    icon: Clock3,
    badge: 'Valor 04',
    title: 'Praticidade e agilidade',
    description: 'Triagem em menos de 10 minutos para o cuidado chegar antes que o risco se agrave.',
  },
  {
    icon: Cpu,
    badge: 'Valor 05',
    title: 'Inovação responsável',
    description: 'Inteligência artificial sempre subordinada à supervisão médica e transparente ao cidadão.',
  },
  {
    icon: Award,
    badge: 'Valor 06',
    title: 'Resolutividade mensurável',
    description: 'Compromisso com desfechos reais: 99,2% de resolução logo no primeiro contato clínico.',
  },
]

const leadership = [
  {
    name: 'Dr. Elias Fernando Miziara',
    role: 'Diretor Técnico Médico',
    credential: 'CRM/BA nº 48.159 • CREMEB nº 18.366',
    bio: 'Responsável técnico pela operação assistencial da CSM Saúde, coordenação dos protocolos clínicos e supervisão da Comissão de IA e Atendimento Médico Online (AMO).',
    tags: ['Direção Médica', 'Governança CFM'],
  },
  {
    name: 'Lucas Souza de Azevedo',
    role: 'Encarregado de Proteção de Dados (DPO)',
    credential: 'dpo@csmtec.com.br • LGPD Art. 41',
    bio: 'Lidera a governança de privacidade, auditorias de segurança da informação, atendimento aos direitos dos titulares e interlocução com a ANPD.',
    tags: ['LGPD', 'Segurança & Sigilo'],
  },
  {
    name: 'Comissão de IA e Atendimento Médico Online (AMO)',
    role: 'Colegiado Multidisciplinar Médico',
    credential: 'Resolução CFM nº 2.454/2026',
    bio: 'Comitê subordinado à Direção Técnica Médica responsável por validar fluxos de apoio à triagem, mitigar vieses e assegurar transparência clínica.',
    tags: ['IA Supervisionada', 'Auditoria Clínica'],
  },
]

const governanceCards = [
  {
    icon: Stethoscope,
    badge: 'Autonomia Médica',
    title: 'Decisão clínica 100% humana',
    description:
      'A IA atua apenas na organização prévia e apoio informativo. Diagnósticos, prescrições e atestados são exclusivos do médico.',
  },
  {
    icon: FileCheck,
    badge: 'Assinatura Digital',
    title: 'Documentos com validade nacional',
    description:
      'Prescrições, pedidos de exames e atestados eletrônicos emitidos com assinatura digital qualificada (Lei nº 14.063/2020).',
  },
  {
    icon: ShieldCheck,
    badge: 'Teleconsulta Segura',
    title: 'Ciência e limite de urgência',
    description:
      'Áudio e vídeo criptografados sem gravação por padrão, com possibilidade de encaminhamento presencial a critério médico.',
  },
  {
    icon: Activity,
    badge: 'Comissão Técnica',
    title: 'Direito à recusa de apoio por IA',
    description:
      'O paciente é informado sempre que a IA apoiar o cuidado e pode optar pelo atendimento exclusivamente humano sem prejuízo.',
  },
]

const securityColumns = [
  { key: 'camada', label: 'Camada de Proteção' },
  { key: 'padrao', label: 'Controle Aplicado na CSM Saúde' },
  { key: 'norma', label: 'Base Normativa' },
]

const securityRows = [
  {
    camada: 'Dados em trânsito e repouso',
    padrao: 'Criptografia ponta a ponta em teleconsultas e bancos de prontuário',
    norma: 'LGPD art. 46 • CFM 2.314/22',
  },
  {
    camada: 'Controle de acesso',
    padrao: 'Perfis por menor privilégio e autenticação em dois fatores (2FA)',
    norma: 'Sigilo Médico • Art. 154 CP',
  },
  {
    camada: 'Auditoria de prontuário',
    padrao: 'Registro nominal e log auditável de visualização e edição clínica',
    norma: 'Lei nº 13.787/2018 • CFM 1.821/07',
  },
  {
    camada: 'Resposta a incidentes',
    padrao: 'Comunicação à ANPD e titulares em até 3 dias úteis',
    norma: 'Res. CD/ANPD nº 15/2024',
  },
]

const careerFiles = ref([])
const careerForm = reactive({
  area: 'medicina',
  name: '',
  email: '',
  linkedin: '',
})
const careerSubmitting = ref(false)
const careerAreaOptions = [
  { value: 'medicina', label: 'Corpo Clínico & AMO (Atendimento Médico Online)' },
  { value: 'saude-mental', label: 'Programa Mente Saudável (Psicologia / Psiquiatria)' },
  { value: 'tecnologia', label: 'Engenharia, Produto & IA Clínica' },
  { value: 'operacoes', label: 'Operações, Qualidade & Sucesso do Cliente' },
]

function submitCareerForm() {
  if (!careerForm.name.trim() || !careerForm.email.trim()) {
    toast({
      title: 'Campos obrigatórios',
      description: 'Informe seu nome e e-mail para enviar sua candidatura.',
      variant: 'destructive',
    })
    return
  }
  careerSubmitting.value = true
  setTimeout(() => {
    careerSubmitting.value = false
    toast({
      title: 'Candidatura registrada!',
      description: 'Obrigado pelo interesse na CSM Saúde. Nossa equipe analisará seu perfil.',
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
  <section id="quem-somos" class="py-16 md:py-22 bg-white border-t border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado pelo topo -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Quem somos
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-2 lg:items-start">
          <div class="lg:col-span-12">
            <BirusHeading
              as="h2"
              weight="bold"
              class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
            >
              Tecnologia, governança médica e acolhimento humano
            </BirusHeading>
          </div>

          <div class="lg:col-span-12">
            <p class="text-lg sm:text-base text-[#52657A] leading-relaxed">
              Na <strong class="text-[#072642]">CSM Saúde</strong>, integramos assistência médica ambulatorial, ciência de dados e responsabilidade ética. Explore os 7 pilares institucionais abaixo.
            </p>
          </div>
        </div>
      </div>

      <!-- Abas dos 7 itens exatos de Quem somos -->
      <div class="overflow-x-auto pb-1">
        <BirusTabs v-model="activeTabs['quem-somos']" :tabs="tabs" variant="pills" />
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
        <!-- 1. Nossa história -->
        <div
          v-if="activeTabs['quem-somos'] === 'nossa-historia'"
          key="nossa-historia"
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div class="lg:col-span-6 space-y-5">
            <div class="rounded-3xl overflow-hidden border border-[#E2EAF2]">
              <img
                src="/images/card-acolhimento.webp"
                alt="Acolhimento CSM Saúde"
                class="w-full h-64 object-cover"
              />
            </div>
            <div class="space-y-3">
              <h3 class="text-2xl font-bold text-[#072642]">Da fragmentação ao cuidado integrado</h3>
              <p class="text-sm sm:text-base text-[#3B4F66] leading-relaxed">
                A CSM Saúde e Tecnologia S/A nasceu com sede em Salvador/BA para eliminar barreiras entre o surgimento do sintoma, a consulta médica, os exames e o acompanhamento preventivo contínuo.
              </p>
              <ul class="space-y-2 pt-1">
                <li class="flex items-center gap-2 text-sm font-medium text-[#0D3B66]">
                  <CheckCircle2 class="w-4 h-4 text-[#2484D6] shrink-0" />
                  Registro CREMEB nº 18.366 e atuação digital em todo o Brasil
                </li>
                <li class="flex items-center gap-2 text-sm font-medium text-[#0D3B66]">
                  <CheckCircle2 class="w-4 h-4 text-[#2484D6] shrink-0" />
                  Atendimento a pacientes, empresas e gestão pública (SUS)
                </li>
              </ul>
            </div>
          </div>

          <div class="lg:col-span-6 rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-8">
            <BirusTimeline :items="historyTimeline" />
          </div>
        </div>

        <!-- 2. Missão e valores -->
        <div v-else-if="activeTabs['quem-somos'] === 'missao-e-valores'" key="missao-e-valores" class="space-y-6">
          <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] border-l-4 border-l-[#2484D6] px-6 py-6 sm:px-8 sm:py-7">
            <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6] mb-2">
              Nossa Missão
            </p>
            <p class="text-lg sm:text-xl font-semibold text-[#072642] leading-relaxed max-w-4xl">
              Revolucionar a experiência em saúde unindo diagnósticos precisos, acompanhamento contínuo e uma jornada digital integrada que coloca o paciente sempre em primeiro lugar.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            <BirusCard
              v-for="val in values"
              :key="val.title"
              accent-top
              padding="none"
              class="rounded-2xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
            >
              <div class="p-6 flex flex-col gap-3 flex-1">
                <div class="flex items-center justify-between">
                  <div class="w-10 h-10 rounded-xl bg-[#EAF2F8] text-[#0D3B66] flex items-center justify-center">
                    <component :is="val.icon" class="w-5 h-5" />
                  </div>
                  <BirusBadge variant="secondary" class="bg-[#F6F9FC] text-[#2484D6] border-[#E2EAF2] text-xs">
                    {{ val.badge }}
                  </BirusBadge>
                </div>
                <h3 class="text-lg font-bold text-[#072642]">{{ val.title }}</h3>
                <p class="text-sm text-[#52657A] leading-relaxed">{{ val.description }}</p>
              </div>
            </BirusCard>
          </div>
        </div>

        <!-- 3. Liderança -->
        <div
          v-else-if="activeTabs['quem-somos'] === 'lideranca'"
          key="lideranca"
          class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          <BirusCard
            v-for="m in leadership"
            :key="m.name"
            accent-top
            padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
          >
            <div class="p-6 flex flex-col justify-between gap-4 flex-1">
              <div class="space-y-4">
                <div class="flex items-center gap-3.5">
                  <BirusAvatar :name="m.name" size="lg" class="bg-[#0D3B66] text-white font-bold" />
                  <div>
                    <h3 class="font-bold text-base sm:text-lg text-[#072642] leading-snug">{{ m.name }}</h3>
                    <p class="text-xs font-semibold text-[#2484D6]">{{ m.role }}</p>
                    <p class="text-[11px] text-[#52657A] mt-0.5">{{ m.credential }}</p>
                  </div>
                </div>
                <p class="text-sm text-[#3B4F66] leading-relaxed">{{ m.bio }}</p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-[#F1F5F9] mt-auto">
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

        <!-- 4. Estrutura e governança clínica -->
        <div
          v-else-if="activeTabs['quem-somos'] === 'estrutura-e-governanca-clinica'"
          key="estrutura-e-governanca-clinica"
          class="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
        >
          <BirusCard
            v-for="g in governanceCards"
            :key="g.title"
            accent-top
            padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-[#F6F9FC] h-full"
          >
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between gap-3">
                <div class="w-10 h-10 rounded-xl bg-white border border-[#E2EAF2] text-[#0D3B66] flex items-center justify-center">
                  <component :is="g.icon" class="w-5 h-5" />
                </div>
                <BirusBadge variant="secondary" class="bg-white text-[#2484D6] border-[#CBD8E6] text-xs">
                  {{ g.badge }}
                </BirusBadge>
              </div>
              <h3 class="text-lg font-bold text-[#072642]">{{ g.title }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ g.description }}</p>
            </div>
          </BirusCard>
        </div>

        <!-- 5. Qualidade, segurança e privacidade -->
        <div
          v-else-if="activeTabs['quem-somos'] === 'qualidade-seguranca-e-privacidade'"
          key="qualidade-seguranca-e-privacidade"
          class="space-y-5"
        >
          <BirusTable :columns="securityColumns" :rows="securityRows" striped />
        </div>

        <!-- 6. Grupo CSM -->
        <div
          v-else-if="activeTabs['quem-somos'] === 'grupo-csm'"
          key="grupo-csm"
          class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          <BirusCard accent-top padding="none" class="rounded-3xl border-[#E2EAF2] bg-white h-full">
            <div class="p-7 space-y-3">
              <BirusBadge class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Controladora Assistencial</BirusBadge>
              <h3 class="text-xl font-bold text-[#072642]">CSM Saúde e Tecnologia S/A</h3>
              <p class="text-xs font-semibold text-[#2484D6]">CNPJ 59.209.792/0001-51 • CREMEB nº 18.366</p>
              <p class="text-sm text-[#52657A] leading-relaxed">
                Responsável pela prestação dos serviços médicos ambulatoriais a distância, coordenação dos programas de saúde e guarda legal de 20 anos dos prontuários.
              </p>
            </div>
          </BirusCard>

          <BirusCard accent-top padding="none" class="rounded-3xl border-[#E2EAF2] bg-[#F6F9FC] h-full">
            <div class="p-7 space-y-3">
              <BirusBadge class="bg-white text-[#0D3B66] border-[#CBD8E6] text-xs">Operadora Tecnológica</BirusBadge>
              <h3 class="text-xl font-bold text-[#072642]">CSM Tecnologia e Gestão S/A</h3>
              <p class="text-xs font-semibold text-[#2484D6]">CNPJ 55.196.025/0001-02</p>
              <p class="text-sm text-[#52657A] leading-relaxed">
                Responsável pelo desenvolvimento, hospedagem e manutenção segura do aplicativo O Bom Doutor e da Plataforma de Atendimento (arts. 5º, VII, 39 e 42 da LGPD).
              </p>
            </div>
          </BirusCard>
        </div>

        <!-- 7. Trabalhe conosco -->
        <div
          v-else-if="activeTabs['quem-somos'] === 'trabalhe-conosco'"
          key="trabalhe-conosco"
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div class="lg:col-span-6 space-y-4">
            <div
              v-for="area in [
                {
                  id: 'medicina',
                  title: 'Corpo Clínico & AMO (Atendimento Médico Online)',
                  sub: 'Médicos Generalistas e Especialistas • Remoto / Salvador-BA',
                  desc: 'Atuação em triagem avançada, Atendimento Clínico, Corpo Saudável e acompanhamento longitudinal.',
                },
                {
                  id: 'saude-mental',
                  title: 'Programa Mente Saudável',
                  sub: 'Psicólogos e Psiquiatras • Remoto / Híbrido',
                  desc: 'Acolhimento emocional em programas individuais e corporativos alinhados à NR-1.',
                },
                {
                  id: 'tecnologia',
                  title: 'Engenharia, Produto & IA Clínica',
                  sub: 'Vue 3, Backend, Dados & QA • Híbrido / Salvador-BA',
                  desc: 'Evolução da plataforma O Bom Doutor e interoperabilidade em saúde (CNS/SUS).',
                },
              ]"
              :key="area.id"
              :class="[
                'rounded-2xl p-5 border transition-all cursor-pointer',
                careerForm.area === area.id ? 'border-[#2484D6] bg-[#F6F9FC]' : 'border-[#E2EAF2] bg-white',
              ]"
              @click="careerForm.area = area.id"
            >
              <h3 class="font-bold text-base text-[#072642]">{{ area.title }}</h3>
              <p class="text-xs font-semibold text-[#2484D6] mt-0.5">{{ area.sub }}</p>
              <p class="text-sm text-[#52657A] mt-2 leading-relaxed">{{ area.desc }}</p>
            </div>
          </div>

          <BirusCard padding="none" class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-white shadow-sm">
            <form class="p-6 space-y-4" @submit.prevent="submitCareerForm">
              <div class="space-y-1">
                <h3 class="text-lg font-bold text-[#072642]">Envie seu currículo</h3>
                <p class="text-xs text-[#52657A] flex items-center gap-1.5">
                  <MapPin class="w-3.5 h-3.5 text-[#2484D6]" />
                  Salvador/BA e oportunidades remotas
                </p>
              </div>
              <BirusSeparator />
              <BirusSelect v-model="careerForm.area" label="Área de interesse" :options="careerAreaOptions" />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <BirusInput v-model="careerForm.name" label="Nome completo" placeholder="Seu nome" required />
                <BirusInput v-model="careerForm.email" type="email" label="E-mail" placeholder="email@exemplo.com" required />
              </div>
              <BirusInput v-model="careerForm.linkedin" label="LinkedIn ou Lattes" placeholder="https://linkedin.com/in/..." />
              <BirusFileUpload
                v-model="careerFiles"
                accept=".pdf,.doc,.docx"
                :multiple="false"
                :max-size-mb="5"
                label="Currículo (PDF até 5MB)"
                hint="Arraste ou clique para anexar"
              />
              <BirusButton
                type="submit"
                block
                :loading="careerSubmitting"
                class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full border-0"
              >
                Enviar candidatura
              </BirusButton>
            </form>
          </BirusCard>
        </div>
      </Transition>
    </div>
  </section>
</template>
