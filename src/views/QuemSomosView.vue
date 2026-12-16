<script setup>
import {
  BirusAvatar,
  BirusBadge,
  BirusCard,
  BirusHeading,
  BirusSeparator,
  BirusTable,
  BirusText,
  BirusTimeline,
} from 'birus-ui'
import {
  Activity,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Clock3,
  Cpu,
  FileCheck,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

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
    name: 'Caio Mattos',
    role: 'Liderança CSM Saúde',
    credential: '',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/images/caio.jpg',
    imageClass: '[&_img]:object-[50%_20%]',
  },
  {
    name: 'Cristiano Vasconcelos',
    role: 'Liderança CSM Saúde',
    credential: '',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    image: '/images/Cristiano%202.jpg',
  },
  {
    name: 'Dr. Elias Fernando Miziara',
    role: 'Diretor Técnico Médico',
    credential: 'CRM/BA nº 48.159 • CREMEB nº 18.366',
    bio: 'Responsável técnico pela operação assistencial da CSM Saúde, coordenação dos protocolos clínicos e supervisão da Comissão de IA e Atendimento Médico Online (AMO).',
    image: '/images/elias.jpg',
    imageClass: '[&_img]:object-[50%_20%]',
  },
  {
    name: 'Ivan Paiva',
    role: 'Liderança CSM Saúde',
    credential: '',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    image: '/images/ivan.jpg',
  },
  {
    name: 'Gabriel Ribeiro',
    role: 'Liderança CSM Saúde',
    credential: '',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    image: '/images/gabriel.jpeg',
    imageClass: '[&_img]:object-[50%_20%]',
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
</script>

<template>
  <PageShell section-key="quem-somos" badge="Institucional" title="Quem somos"
    subtitle="Conheça nossa história, missão e valores, liderança técnica, estrutura de governança clínica, segurança de dados e Grupo CSM."
    cta-label="Fale conosco" cta-to="/fale-conosco" hide-sub-nav>
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <!-- 1. Nossa história -->
      <section id="nossa-historia" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Origem</BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Nossa história
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 space-y-5">
            <div class="rounded-3xl overflow-hidden border border-[#E2EAF2]">
              <img src="/images/card-acolhimento.webp" alt="Acolhimento CSM Saúde" class="w-full h-64 object-cover" />
            </div>
            <div class="space-y-3">
              <h3 class="text-2xl font-bold text-[#072642]">Da fragmentação ao cuidado integrado</h3>
              <p class="text-sm sm:text-base text-[#3B4F66] leading-relaxed">
                A CSM Saúde e Tecnologia S/A nasceu com sede em Salvador/BA para eliminar barreiras entre o surgimento
                do sintoma, a consulta médica, os exames e o acompanhamento preventivo contínuo.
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
      </section>


      <!-- 2. Missão e valores -->
      <section id="missao-e-valores" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Propósito</BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Missão e valores
          </BirusHeading>
        </div>

        <div
          class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] border-l-4 border-l-[#2484D6] px-6 py-6 sm:px-8 sm:py-7">
          <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6] mb-2">Nossa Missão</p>
          <p class="text-lg sm:text-xl font-semibold text-[#072642] leading-relaxed max-w-4xl">
            Revolucionar a experiência em saúde unindo diagnósticos precisos, acompanhamento contínuo e uma jornada
            digital integrada que coloca o paciente sempre em primeiro lugar.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          <BirusCard v-for="val in values" :key="val.title" accent-top padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col">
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
      </section>


      <!-- 3. Liderança -->
      <section id="lideranca" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Direção</BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Liderança
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <BirusCard v-for="m in leadership" :key="m.name" accent-top padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col">
            <div class="p-6 flex flex-col justify-between gap-4 flex-1">
              <div class="space-y-4">
                <div class="flex items-center gap-3.5">
                  <BirusAvatar :src="m.image" :alt="m.name" :name="m.name" size="lg"
                    :class="['bg-[#0D3B66] text-white font-bold shrink-0', m.imageClass]" />
                  <div>
                    <h3 class="font-bold text-base sm:text-lg text-[#072642] leading-snug">{{ m.name }}</h3>
                    <p v-if="m.role" class="text-xs font-semibold text-[#2484D6]">{{ m.role }}</p>
                    <p v-if="m.credential" class="text-[11px] text-[#52657A] mt-0.5">{{ m.credential }}</p>
                  </div>
                </div>
                <p v-if="m.bio" class="text-sm text-[#3B4F66] leading-relaxed">{{ m.bio }}</p>
              </div>
            </div>
          </BirusCard>
        </div>
      </section>


      <!-- 4. Estrutura e governança clínica -->
      <section id="estrutura-e-governanca-clinica" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">CFM &amp; Protocolos
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Estrutura e governança clínica
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          <BirusCard v-for="g in governanceCards" :key="g.title" accent-top padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-[#F6F9FC] h-full">
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between gap-3">
                <div
                  class="w-10 h-10 rounded-xl bg-white border border-[#E2EAF2] text-[#0D3B66] flex items-center justify-center">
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
      </section>


      <!-- 5. Qualidade, segurança e privacidade -->
      <section id="qualidade-seguranca-e-privacidade" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Segurança &amp; LGPD
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Qualidade, segurança e privacidade
          </BirusHeading>
        </div>

        <BirusTable :columns="securityColumns" :rows="securityRows" striped />
      </section>


      <!-- 6. Grupo CSM -->
      <section id="grupo-csm" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Ecossistema</BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Grupo CSM
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <BirusCard accent-top padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col">
            <div class="p-7 flex flex-col gap-4 flex-1">
              <div class="h-14 flex items-center">
                <img src="/images/logo-csm-saude-grupo.png" alt="Logo CSM Saúde"
                  class="max-h-10 w-auto object-contain" />
              </div>
              <!-- <BirusBadge class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Controladora Assistencial</BirusBadge> -->
              <h3 class="text-xl font-bold text-[#072642]">CSM Saúde e Tecnologia S/A</h3>
              <!-- <p class="text-xs font-semibold text-[#2484D6]">CNPJ 59.209.792/0001-51 • CREMEB nº 18.366</p> -->
              <p class="text-sm text-[#52657A] leading-relaxed">
                Responsável pela prestação dos serviços médicos ambulatoriais a distância, coordenação dos programas de
                saúde e guarda legal de 20 anos dos prontuários.
              </p>
              <a href="https://csmsaude.med.br/" target="_blank" rel="noopener noreferrer"
                class="mt-auto pt-3 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#2484D6] hover:text-[#0D3B66] transition-colors">
                Acessar site
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </div>
          </BirusCard>

          <BirusCard accent-top padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-[#FFF] h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col">
            <div class="p-7 flex flex-col gap-4 flex-1">
              <div class="h-14 flex items-center">
                <img src="/images/logo-csm-tecnologia.png" alt="Logo CSM Tecnologia"
                  class="max-h-10 w-auto object-contain" />
              </div>
              <!-- <BirusBadge class="bg-white text-[#0D3B66] border-[#CBD8E6] text-xs">Operadora Tecnológica</BirusBadge> -->
              <h3 class="text-xl font-bold text-[#072642]">CSM Tecnologia e Gestão S/A</h3>
              <!-- <p class="text-xs font-semibold text-[#2484D6]">CNPJ 55.196.025/0001-02</p> -->
              <p class="text-sm text-[#52657A] leading-relaxed">
                Responsável pelo desenvolvimento, hospedagem e manutenção segura do aplicativo O Bom Doutor e da
                Plataforma de Atendimento (arts. 5º, VII, 39 e 42 da LGPD).
              </p>
              <a href="https://csmtec.com.br/" target="_blank" rel="noopener noreferrer"
                class="mt-auto pt-3 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#2484D6] hover:text-[#0D3B66] transition-colors">
                Acessar site
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </div>
          </BirusCard>

          <BirusCard accent-top padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-white h-full flex flex-col [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col">
            <div class="p-7 flex flex-col gap-4 flex-1">
              <div class="h-14 flex items-center">
                <img src="/images/logo-faculdade-csm.png" alt="Logo Faculdade CSM"
                  class="max-h-12 w-auto object-contain" />
              </div>
              <!-- <BirusBadge class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">Educação &amp; Pesquisa</BirusBadge> -->
              <h3 class="text-xl font-bold text-[#072642]">Faculdade CSM</h3>
              <!-- <p class="text-xs font-semibold text-[#2484D6]">Ensino Superior • Educação Continuada</p> -->
              <p class="text-sm text-[#52657A] leading-relaxed">
                Braço educacional do Grupo CSM dedicado à formação, capacitação e pesquisa aplicada em saúde, gestão e
                tecnologia para profissionais e instituições.
              </p>
              <a href="https://faculdadecsm.edu.br/" target="_blank" rel="noopener noreferrer"
                class="mt-auto pt-3 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#2484D6] hover:text-[#0D3B66] transition-colors">
                Acessar site
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </div>
          </BirusCard>
        </div>
      </section>
    </div>
  </PageShell>
</template>
