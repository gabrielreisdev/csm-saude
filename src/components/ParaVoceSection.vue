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
  BirusTabs,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import { Download, QrCode, Search, Smartphone } from '@lucide/vue'
import { activeTabs } from '@/composables/useSiteNavigation'

const { toast } = useToast()

const tabs = [
  { value: 'como-ser-atendido', label: 'Como ser atendido' },
  { value: 'baixe-o-aplicativo', label: 'Baixe o aplicativo' },
  { value: 'perguntas-frequentes', label: 'Perguntas frequentes' },
  { value: 'suporte-ao-aplicativo', label: 'Suporte ao aplicativo' },
]

// 1. Como ser atendido (Stepper)
const currentStep = ref(0)
const careSteps = [
  { title: '1. Acesso ao app', description: 'Entre no O Bom Doutor' },
  { title: '2. Triagem digital', description: 'Menos de 10 minutos' },
  { title: '3. Teleconsulta', description: 'Médico preparado' },
  { title: '4. Cuidado contínuo', description: 'Receitas & histórico' },
]

const stepDetails = [
  {
    title: 'Entre pelo aplicativo O Bom Doutor ou portal indicado',
    text: 'Acesse com seu cadastro particular, convênio, benefício empresarial ou programa municipal de saúde.',
  },
  {
    title: 'Responda à triagem digital em menos de 10 minutos',
    text: 'Organizamos seus sintomas e histórico clínico previamente. Você também pode recusar o apoio por IA e optar pelo atendimento exclusivamente humano.',
  },
  {
    title: 'Converse com o médico em ambiente criptografado',
    text: 'Áudio e vídeo criptografados (sem gravação por padrão), com foco na escuta ativa e 99,2% de resolutividade no primeiro contato.',
  },
  {
    title: 'Receba receitas digitais e acompanhamento longitudinal',
    text: 'Suas prescrições assinadas eletronicamente, pedidos de exames e orientações permanecem salvos no seu prontuário unificado.',
  },
]

// 3. Perguntas frequentes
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

// 4. Suporte ao aplicativo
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
  <section id="para-voce" class="py-16 md:py-22 bg-[#F6F9FC] border-b border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-white text-[#0D3B66] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Para você
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Cuidado simples e próximo no seu dia a dia
            </BirusHeading>
          </div>
          <div class="lg:col-span-6">
            <BirusText class="text-base sm:text-lg text-[#52657A] leading-relaxed">
              Veja como ser atendido, baixe o aplicativo O Bom Doutor, consulte perguntas frequentes ou acione o suporte técnico.
            </BirusText>
          </div>
        </div>
      </div>

      <!-- Abas dos 4 itens de Para você -->
      <div class="overflow-x-auto pb-1">
        <BirusTabs v-model="activeTabs['para-voce']" :tabs="tabs" variant="pills" />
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
        <!-- 1. Como ser atendido -->
        <div v-if="activeTabs['para-voce'] === 'como-ser-atendido'" key="como-ser-atendido" class="space-y-6">
          <div class="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2EAF2] space-y-6">
            <BirusStepper v-model="currentStep" :steps="careSteps" clickable />

            <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-5 sm:p-6 space-y-2">
              <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">
                Passo {{ currentStep + 1 }} de {{ careSteps.length }}
              </p>
              <h3 class="text-xl font-bold text-[#072642]">{{ stepDetails[currentStep].title }}</h3>
              <p class="text-sm sm:text-base text-[#52657A] leading-relaxed">{{ stepDetails[currentStep].text }}</p>
            </div>
          </div>

          <BirusAlert
            variant="warning"
            title="Atenção para urgências e emergências"
            description="A plataforma não se destina a urgências e emergências médicas. Em risco iminente, procure imediatamente um pronto-socorro ou ligue 192 (SAMU)."
            class="rounded-2xl"
          />
        </div>

        <!-- 2. Baixe o aplicativo -->
        <BirusCard
          v-else-if="activeTabs['para-voce'] === 'baixe-o-aplicativo'"
          key="baixe-o-aplicativo"
          padding="none"
          class="rounded-3xl bg-white border-[#E2EAF2] overflow-hidden shadow-sm"
        >
          <div class="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 space-y-5">
              <img src="/images/logo-obd-sistema.svg" alt="Logo O Bom Doutor" class="h-12 w-auto" />
              <h3 class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
                Baixe o aplicativo O Bom Doutor
              </h3>
              <p class="text-sm sm:text-base text-[#52657A] leading-relaxed">
                Leve seus atendimentos clínicos, receitas digitais assinadas, exames e acompanhamento dos programas Corpo Saudável e Mente Saudável sempre com você.
              </p>

              <div class="flex flex-wrap gap-3 pt-1">
                <a
                  href="#fale-conosco"
                  class="inline-flex items-center gap-3 rounded-2xl bg-[#072642] hover:bg-[#0D3B66] text-white px-5 py-3 transition-colors"
                >
                  <svg class="w-5 h-5 shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
                  </svg>
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Baixar na</p>
                    <p class="text-sm font-bold leading-tight">App Store (iOS)</p>
                  </div>
                </a>

                <a
                  href="#fale-conosco"
                  class="inline-flex items-center gap-3 rounded-2xl bg-[#0D3B66] hover:bg-[#2484D6] text-white px-5 py-3 transition-colors"
                >
                  <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92z" />
                    <path fill="#34A853" d="M3.61 1.814L13.793 12l3.412-3.412L5.017 1.66a1.15 1.15 0 0 0-1.407.154z" />
                    <path fill="#FBBC04" d="M17.205 8.588L13.793 12l3.412 3.412 3.854-2.192c.785-.446.785-1.994 0-2.44l-3.854-2.192z" />
                    <path fill="#EA4335" d="M13.793 12L3.61 22.186c.414.37 1.03.427 1.407.154l12.188-6.928L13.793 12z" />
                  </svg>
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Baixar no</p>
                    <p class="text-sm font-bold leading-tight">Google Play (Android)</p>
                  </div>
                </a>
              </div>
            </div>

            <div class="lg:col-span-6 rounded-3xl bg-linear-to-br from-[#072642] to-[#13466D] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center gap-6">
              <img
                src="/images/medico-obd-tela-login.webp"
                alt="Tela do app O Bom Doutor"
                class="h-56 w-auto object-contain rounded-2xl bg-white/5 px-3 pt-3"
              />
              <div class="space-y-3">
                <div class="w-12 h-12 rounded-2xl bg-white text-[#072642] flex items-center justify-center">
                  <QrCode class="w-7 h-7" />
                </div>
                <h4 class="text-lg font-bold text-white">Pronto para usar em minutos</h4>
                <p class="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Precisa de apoio para entrar na sua conta? Clique na aba <strong>Suporte ao aplicativo</strong> ao lado.
                </p>
              </div>
            </div>
          </div>
        </BirusCard>

        <!-- 3. Perguntas frequentes -->
        <div v-else-if="activeTabs['para-voce'] === 'perguntas-frequentes'" key="perguntas-frequentes" class="space-y-5">
          <div class="max-w-md">
            <BirusInput v-model="faqSearch" placeholder="Filtrar perguntas frequentes..." clearable>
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
        </div>

        <!-- 4. Suporte ao aplicativo -->
        <BirusCard
          v-else-if="activeTabs['para-voce'] === 'suporte-ao-aplicativo'"
          key="suporte-ao-aplicativo"
          padding="none"
          class="rounded-3xl bg-white border-[#E2EAF2] overflow-hidden shadow-sm"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <form class="lg:col-span-7 p-6 sm:p-8 space-y-4" @submit.prevent="submitSupport">
              <div class="space-y-1.5">
                <img src="/images/logo-obd-sistema.svg" alt="O Bom Doutor" class="h-10 w-auto" />
                <h3 class="text-2xl font-bold text-[#072642]">Suporte ao aplicativo O Bom Doutor</h3>
                <p class="text-sm text-[#52657A]">
                  Conte para a gente o que está acontecendo. Nossa equipe cuida disso com carinho.
                </p>
              </div>

              <BirusSelect v-model="supportForm.category" label="Assunto" :options="supportCategories" />

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BirusInput v-model="supportForm.name" label="Nome" placeholder="Seu nome" required />
                <BirusInput v-model="supportForm.email" type="email" label="E-mail cadastrado" placeholder="seu@email.com" required />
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

            <div class="lg:col-span-5 bg-linear-to-br from-[#072642] to-[#13466D] p-8 hidden lg:flex items-end justify-center relative overflow-hidden">
              <img
                src="/images/medico-obd-tela-login.webp"
                alt="Médico O Bom Doutor"
                class="h-80 w-auto object-contain"
              />
            </div>
          </div>
        </BirusCard>
      </Transition>
    </div>
  </section>
</template>
