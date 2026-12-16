<script setup>
import { computed, reactive, ref } from 'vue'
import {
  BirusAccordion,
  BirusAlert,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusEmptyState,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusStepper,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import {
  Activity,
  FileCheck,
  LifeBuoy,
  Search,
  ShieldCheck,
  Smartphone,
} from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const { toast } = useToast()

const appStep = ref(0)

const appSteps = [
  {
    title: 'Baixe o aplicativo',
    description: 'Disponível gratuitamente na App Store (iOS) e Google Play (Android).',
  },
  {
    title: 'Crie ou acesse sua conta',
    description: 'Cadastro rápido e seguro com validação de identidade e proteção LGPD.',
  },
  {
    title: 'Inicie sua triagem',
    description: 'Responda poucas perguntas e conecte-se com a equipe médica em minutos.',
  },
  {
    title: 'Acompanhe sua jornada',
    description: 'Acesse receitas digitais, exames e os programas PAC, PCS e PMS no mesmo lugar.',
  },
]

const platformPillars = [
  {
    icon: Smartphone,
    title: 'Jornada unificada no celular',
    description:
      'Consultas por vídeo, triagem inteligente e histórico clínico completo integrados em uma única experiência.',
  },
  {
    icon: FileCheck,
    title: 'Receitas e documentos digitais',
    description:
      'Prescrições eletrônicas, solicitações de exames e atestados com validade nacional disponíveis na hora.',
  },
  {
    icon: Activity,
    title: 'Integração com os programas',
    description:
      'Conexão direta com Atendimento Clínico (PAC), Corpo Saudável (PCS) e Mente Saudável (PMS).',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e sigilo médico',
    description:
      'Criptografia ponta a ponta, conformidade com o CFM e proteção integral dos dados conforme a LGPD.',
  },
]

const faqSearch = ref('')
const faqItems = [
  {
    id: 'faq-1',
    title: 'Como funciona o AMO (Atendimento Médico Online) na CSM Saúde?',
    subtitle: 'Resolução CFM nº 2.314/2022',
    content:
      'Você realiza uma triagem rápida (< 10 minutos), manifesta ciência específica registrada em prontuário e realiza sua consulta por vídeo criptografado com médico habilitado.',
  },
  {
    id: 'faq-2',
    title: 'Receitas e atestados emitidos online têm validade?',
    subtitle: 'Lei nº 14.063/2020',
    content:
      'Sim. Prescrições, atestados e solicitações de exames são emitidos em meio eletrônico com assinatura digital qualificada do médico, válidos em todo o país.',
  },
  {
    id: 'faq-3',
    title: 'Qual é o papel da Inteligência Artificial no atendimento?',
    subtitle: 'Resolução CFM nº 2.454/2026',
    content:
      'A IA apoia a triagem e a organização clínica sob supervisão médica. Ela nunca emite diagnóstico ou prescrição, e você pode recusar seu uso a qualquer momento.',
  },
  {
    id: 'faq-4',
    title: 'Posso usar a plataforma em casos de urgência ou emergência?',
    subtitle: 'Orientação importante',
    content:
      'Não. A plataforma não se destina a urgências e emergências. Em situações graves, procure pronto-atendimento ou acione o SAMU pelo telefone 192.',
  },
  {
    id: 'faq-5',
    title: 'Meus dados médicos e prontuário estão protegidos pela LGPD?',
    subtitle: 'Sigilo permanente & guarda de 20 anos',
    content:
      'Sim. Os dados clínicos seguem sigilo médico permanente, criptografia em trânsito e repouso e trilha de auditoria, sob supervisão do nosso DPO (dpo@csmtec.com.br).',
  },
]

const filteredFaq = computed(() => {
  const q = faqSearch.value.trim().toLowerCase()
  if (!q) return faqItems
  return faqItems.filter(
    (f) =>
      f.title.toLowerCase().includes(q) ||
      f.subtitle.toLowerCase().includes(q) ||
      f.content.toLowerCase().includes(q)
  )
})

const supportCategories = [
  { value: 'acesso', label: 'Acesso, Login ou Cadastro' },
  { value: 'consulta', label: 'Teleconsulta & Agendamento' },
  { value: 'documentos', label: 'Receitas, Exames e Prontuário' },
  { value: 'outro', label: 'Outras dúvidas sobre o aplicativo' },
]

const supportForm = reactive({
  category: 'acesso',
  name: '',
  email: '',
  message: '',
})
const supportLoading = ref(false)

function submitSupport() {
  if (!supportForm.name.trim() || !supportForm.email.trim() || !supportForm.message.trim()) {
    toast({
      title: 'Campos obrigatórios',
      description: 'Preencha nome, e-mail e descrição para enviar ao suporte do app.',
      variant: 'destructive',
    })
    return
  }
  supportLoading.value = true
  setTimeout(() => {
    supportLoading.value = false
    toast({
      title: 'Solicitação enviada!',
      description: 'A equipe de suporte do app O Bom Doutor responderá em breve.',
      variant: 'success',
    })
    supportForm.name = ''
    supportForm.email = ''
    supportForm.message = ''
  }, 600)
}
</script>

<template>
  <PageShell
    section-key="o-bom-doutor"
    badge="Plataforma Digital • Tecnologia Própria"
    title="Plataforma O Bom Doutor"
    subtitle="Seu assistente médico pessoal em uma plataforma unificada para pacientes, profissionais de saúde e gestores."
    cta-label="Fale conosco"
    cta-to="/contato"
    dark-hero
    hide-sub-nav
    :hero-metrics="[
      { value: '98,8%', label: 'Estabilidade técnica' },
      { value: '100%', label: 'Aprovação médica' },
    ]"
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-12 md:pt-10 md:pb-16 space-y-12">
      <!-- Bloco principal: Apresentação e Download -->
      <section id="aplicativo" data-scroll-offset class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-6 space-y-6">
          <img src="/images/logo-obd-sistema.svg" alt="O Bom Doutor" class="h-12 w-auto" />
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Seu cuidado médico completo na palma da mão
          </BirusHeading>
          <BirusText class="text-base text-[#52657A] leading-relaxed">
            O aplicativo O Bom Doutor conecta você aos programas Atendimento Clínico, Corpo Saudável e Mente Saudável
            com acesso ao seu prontuário, receitas digitais e acompanhamento preventivo.
          </BirusText>

          <div class="flex flex-wrap gap-3">
            <a
              href="https://apps.apple.com/br/app/o-bom-doutor/id6747358221"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 rounded-2xl bg-[#072642] hover:bg-[#0D3B66] text-white px-5 py-3 transition-colors"
            >
              <svg class="w-5 h-5 shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"
                />
              </svg>
              <span class="text-left">
                <span class="block text-[10px] uppercase tracking-wider text-white/70">Disponível na</span>
                <span class="block text-sm font-bold leading-tight">App Store (iOS)</span>
              </span>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=br.com.csmtec.tgd&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 rounded-2xl bg-[#0D3B66] hover:bg-[#2484D6] text-white px-5 py-3 transition-colors"
            >
              <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92z"
                />
                <path
                  fill="#34A853"
                  d="M3.61 1.814L13.793 12l3.412-3.412L5.017 1.66a1.15 1.15 0 0 0-1.407.154z"
                />
                <path
                  fill="#FBBC04"
                  d="M17.205 8.588L13.793 12l3.412 3.412 3.854-2.192c.785-.446.785-1.994 0-2.44l-3.854-2.192z"
                />
                <path
                  fill="#EA4335"
                  d="M13.793 12L3.61 22.186c.414.37 1.03.427 1.407.154l12.188-6.928L13.793 12z"
                />
              </svg>
              <span class="text-left">
                <span class="block text-[10px] uppercase tracking-wider text-white/70">Disponível no</span>
                <span class="block text-sm font-bold leading-tight">Google Play (Android)</span>
              </span>
            </a>

            <a href="#suporte-ao-aplicativo">
              <BirusButton variant="outline" class="h-[54px] rounded-2xl border-[#CBD8E6] text-[#0D3B66] gap-2 px-5">
                <LifeBuoy class="w-4 h-4" />
                Suporte ao aplicativo
              </BirusButton>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-3xl overflow-hidden border border-[#E2EAF2] shadow-xl bg-[#0B436E]">
            <img
              src="/images/banner-app-bottom-sheet-2.webp"
              alt="Pronto para usar em minutos — App O Bom Doutor"
              class="w-full h-auto block object-contain"
            />
          </div>
        </div>
      </section>

      <!-- Warning: Urgências e Emergências -->
      <BirusAlert
        variant="warning"
        title="Atenção para urgências e emergências"
        description="A plataforma não se destina a urgências e emergências médicas. Em risco iminente, procure imediatamente um pronto-socorro ou ligue 192 (SAMU)."
        class="rounded-2xl"
      />

      <!-- Pilares da plataforma -->
      <section id="diferenciais" data-scroll-offset class="space-y-5">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Diferenciais
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
            Tudo o que a plataforma oferece
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <BirusCard
            v-for="item in platformPillars"
            :key="item.title"
            padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-white p-5 space-y-3"
          >
            <div class="w-10 h-10 rounded-xl bg-[#EAF2F8] text-[#0D3B66] flex items-center justify-center">
              <component :is="item.icon" class="w-5 h-5" />
            </div>
            <h3 class="text-base font-bold text-[#072642]">{{ item.title }}</h3>
            <p class="text-xs text-[#52657A] leading-relaxed">{{ item.description }}</p>
          </BirusCard>
        </div>
      </section>

      <!-- Passo a passo -->
      <section id="como-instalar" data-scroll-offset class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-8 space-y-5">
        <h3 class="text-lg font-bold text-[#072642]">Passo a passo para começar no aplicativo</h3>
        <BirusStepper v-model="appStep" :steps="appSteps" clickable />
      </section>

      <!-- Perguntas frequentes -->
      <section id="perguntas-frequentes" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Dúvidas
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Perguntas frequentes
          </BirusHeading>
        </div>

        <div class="max-w-md">
          <BirusInput v-model="faqSearch" placeholder="Pesquisar dúvida..." clearable>
            <template #left>
              <Search class="w-4 h-4 text-[#52657A]" />
            </template>
          </BirusInput>
        </div>

        <BirusAccordion
          v-if="filteredFaq.length"
          :items="filteredFaq"
          variant="separated"
          default-open="faq-1"
          class="space-y-3"
        />

        <BirusEmptyState
          v-else
          title="Nenhuma pergunta encontrada"
          description="Tente outro termo de busca."
          variant="dashed"
        />
      </section>

      <!-- Suporte ao aplicativo -->
      <section id="suporte-ao-aplicativo" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Ajuda Técnica
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Suporte ao aplicativo
          </BirusHeading>
        </div>

        <BirusCard padding="none" class="rounded-3xl bg-white border-[#E2EAF2] overflow-hidden shadow-sm">
          <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <form class="lg:col-span-7 p-6 sm:p-8 space-y-4" @submit.prevent="submitSupport">
              <div class="space-y-1.5">
                <img src="/images/logo-obd-sistema.svg" alt="O Bom Doutor" class="h-10 w-auto" />
                <h3 class="text-xl sm:text-2xl font-bold text-[#072642]">Como podemos te ajudar?</h3>
                <p class="text-sm text-[#52657A]">
                  Conte para a gente o que está acontecendo no aplicativo O Bom Doutor.
                </p>
              </div>

              <BirusSelect v-model="supportForm.category" label="Assunto" :options="supportCategories" />

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BirusInput v-model="supportForm.name" label="Nome" placeholder="Seu nome" required />
                <BirusInput
                  v-model="supportForm.email"
                  type="email"
                  label="E-mail cadastrado"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <BirusTextarea
                v-model="supportForm.message"
                label="Mensagem"
                :rows="3"
                placeholder="Descreva sua dúvida ou dificuldade técnica no app."
                required
              />

              <BirusButton
                type="submit"
                :loading="supportLoading"
                class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-7 h-11 border-0 font-semibold"
              >
                Enviar ao suporte
              </BirusButton>
            </form>

            <div class="lg:col-span-5 hidden lg:flex items-end justify-center">
              <img src="/images/banner-app-bottom-sheet.webp" alt="Médico O Bom Doutor" class="h-full" />
            </div>
          </div>
        </BirusCard>
      </section>
    </div>
  </PageShell>
</template>
