<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCheckbox,
  BirusCopyButton,
  BirusFileUpload,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusTabs,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Smartphone,
  UserCheck,
} from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { activeTabs } from '@/composables/useSiteNavigation'

const route = useRoute()
const router = useRouter()
const { toast } = useToast()

const contactTabs = [
  { value: 'fale-conosco', label: 'Fale conosco' },
  { value: 'trabalhe-conosco', label: 'Trabalhe conosco' },
]

const activeContactTab = ref(
  route.query.tab === 'trabalhe-conosco' ? 'trabalhe-conosco' : 'fale-conosco'
)

watch(
  () => route.query.tab,
  (tab) => {
    activeContactTab.value = tab === 'trabalhe-conosco' ? 'trabalhe-conosco' : 'fale-conosco'
  }
)

function handleTabChange(tab) {
  activeContactTab.value = tab
  const nextQuery = tab === 'trabalhe-conosco' ? { tab: 'trabalhe-conosco' } : {}
  router.replace({ path: '/contato', query: nextQuery })
}

const shellSubtitle = computed(() =>
  activeContactTab.value === 'trabalhe-conosco'
    ? 'Construa o futuro da saúde digital ao lado de médicos, psicólogos, cientistas de dados e engenheiros comprometidos com impacto humano.'
    : 'Conheça nossos canais e horários e envie sua mensagem diretamente para a equipe da CSM Saúde.'
)

// =============================================================================
// Aba 1: Fale conosco (principal)
// =============================================================================
const isLoading = ref(false)

const currentSubjects = [
  { value: 'atendimento', label: 'Atendimento médico / Para você' },
  { value: 'app', label: 'Suporte ao aplicativo O Bom Doutor' },
  { value: 'programas', label: 'Programas PAC, Corpo ou Mente Saudável' },
  { value: 'proposta-b2b', label: 'Empresas: Saúde do trabalhador e NR-1' },
  { value: 'aps', label: 'Gestão Pública: Atenção primária e rede SUS' },
  { value: 'imprensa', label: 'Imprensa, parcerias ou outros assuntos' },
]

const initialSubject =
  activeTabs['fale-conosco-perfil'] === 'empresas'
    ? 'proposta-b2b'
    : activeTabs['fale-conosco-perfil'] === 'gestao-publica'
      ? 'aps'
      : 'atendimento'

const form = reactive({
  subject: initialSubject,
  name: '',
  email: '',
  phone: '',
  message: '',
  consent: true,
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})

function formatBrazilianPhone(value) {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 11)
  if (!digits.length) return ''
  if (digits.length <= 2) return `(${digits})`
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`
}

function handlePhoneUpdate(val) {
  form.phone = formatBrazilianPhone(val)
  if (errors.phone) errors.phone = ''
}

function clearFieldError(field) {
  if (errors[field]) errors[field] = ''
}

function validateForm() {
  let valid = true
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.'
    valid = false
  }
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}(\.[a-z]{2,})?$/i
  if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
    valid = false
  }
  if (form.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Informe um telefone com DDD.'
    valid = false
  }
  if (!form.message.trim() || form.message.trim().length < 5) {
    errors.message = 'Descreva brevemente sua solicitação.'
    valid = false
  }
  return valid
}

async function handleSubmit() {
  if (!validateForm()) return
  isLoading.value = true
  try {
    await new Promise((r) => setTimeout(r, 650))
    toast({
      title: 'Mensagem recebida!',
      description: 'Sua solicitação foi direcionada à equipe correta da CSM Saúde.',
      variant: 'success',
    })
    form.name = ''
    form.email = ''
    form.phone = ''
    form.message = ''
  } finally {
    isLoading.value = false
  }
}

// =============================================================================
// Aba 2: Trabalhe conosco
// =============================================================================
const careerAreas = [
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
  <PageShell section-key="contato" badge="Contato & Carreiras" title="Contato" :subtitle="shellSubtitle"
    cta-label="Ver Perguntas Frequentes" cta-to="/o-bom-doutor#perguntas-frequentes" hide-sub-nav>
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-10 md:pt-8 md:pb-14 space-y-8">
      <!-- Seletor de Abas -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <!-- <div>
          <p class="text-sm font-bold text-[#072642]">Como você deseja se conectar?</p>
          <p class="text-xs text-[#52657A]">
            Alterne entre atendimento direto e oportunidades de carreira na CSM Saúde.
          </p>
        </div> -->

        <BirusTabs :model-value="activeContactTab" :tabs="contactTabs" variant="pills"
          class="bg-[#F6F9FC] p-1.5 rounded-2xl border border-[#E2EAF2] shadow-xs self-start sm:self-auto"
          @update:model-value="handleTabChange">
          <template #icon-fale-conosco>
            <MessageSquare class="w-4 h-4 mr-1.5" />
          </template>
          <template #icon-trabalhe-conosco>
            <Briefcase class="w-4 h-4 mr-1.5" />
          </template>
        </BirusTabs>
      </div>

      <!-- Conteúdo das Abas -->
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2" enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2">
        <!-- ABA 1: Fale conosco (principal) -->
        <section v-if="activeContactTab === 'fale-conosco'" id="formulario" key="fale-conosco" data-scroll-offset
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Canais e horários -->
          <div id="canais" class="lg:col-span-5 space-y-5">
            <div class="flex flex-col items-start gap-2">
              <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
                Canais e horários
              </BirusHeading>
            </div>

            <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-[#F6F9FC]">
              <div class="p-6 space-y-5">
                <div class="space-y-2">
                  <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">E-mail Institucional</p>
                  <div
                    class="flex items-center justify-between gap-2 rounded-xl bg-white border border-[#E2EAF2] px-3.5 py-2.5">
                    <span class="text-sm font-semibold text-[#072642] flex items-center gap-2 truncate">
                      <Mail class="w-4 h-4 text-[#2484D6] shrink-0" />
                      contato@csmsaude.med.br
                    </span>
                    <BirusCopyButton value="contato@csmsaude.med.br" label="Copiar" copied-label="Copiado"
                      variant="button"
                      class="h-7 px-3 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-lg shrink-0" />
                  </div>
                </div>

                <div class="space-y-1.5">
                  <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">
                    Horário de Atendimento Administrativo
                  </p>
                  <p class="text-sm text-[#3B4F66] flex items-center gap-2">
                    <Clock3 class="w-4 h-4 text-[#0D3B66] shrink-0" />
                    Segunda a sexta-feira, das 08h às 18h (horário de Brasília)
                  </p>
                </div>

                <div class="space-y-1.5">
                  <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">
                    Sede CSM Saúde e Tecnologia S/A
                  </p>
                  <p class="text-sm text-[#3B4F66] flex items-start gap-2">
                    <Building2 class="w-4 h-4 text-[#0D3B66] shrink-0 mt-0.5" />
                    <span>Edifício Empresarial Alto do Parque — Salvador/BA</span>
                  </p>
                  <a href="https://maps.app.goo.gl/3C3x2fahH1vGvBHw8" target="_blank" rel="noopener noreferrer"
                    class="text-xs text-[#2484D6] hover:underline flex items-start gap-2 pt-1">
                    <MapPin class="w-4 h-4 shrink-0 mt-0.5" />
                    Rua Professor Leopoldo Amaral 366, Pavimento 1001, Salas 09 e 10, Pituba, CEP 41.830-494
                  </a>
                </div>

                <BirusSeparator />

                <div class="flex flex-col gap-2">
                  <RouterLink to="/o-bom-doutor#suporte-ao-aplicativo"
                    class="inline-flex items-center justify-between rounded-xl bg-white border border-[#E2EAF2] px-4 py-3 text-sm font-semibold text-[#0D3B66] hover:border-[#2484D6] transition-colors">
                    <span class="flex items-center gap-2">
                      <Smartphone class="w-4 h-4 text-[#2484D6]" />
                      Suporte ao App O Bom Doutor
                    </span>
                    <ArrowRight class="w-4 h-4" />
                  </RouterLink>

                  <RouterLink to="/para-empresas#solicite-uma-proposta"
                    class="inline-flex items-center justify-between rounded-xl bg-white border border-[#E2EAF2] px-4 py-3 text-sm font-semibold text-[#0D3B66] hover:border-[#2484D6] transition-colors">
                    <span class="flex items-center gap-2">
                      <UserCheck class="w-4 h-4 text-[#2484D6]" />
                      Proposta para Empresas ou Gestão Pública
                    </span>
                    <ArrowRight class="w-4 h-4" />
                  </RouterLink>
                </div>
              </div>
            </BirusCard>
          </div>

          <!-- Formulário curto -->
          <div class="lg:col-span-7 space-y-5">
            <div class="flex flex-col items-start gap-2">
              <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
                Formulário curto
              </BirusHeading>
            </div>

            <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white shadow-md">
              <form novalidate class="p-6 sm:p-8 space-y-4" @submit.prevent="handleSubmit">
                <BirusSelect v-model="form.subject" label="Assunto direcionado" :options="currentSubjects" />

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <BirusInput v-model="form.name" label="Nome" placeholder="Como você gosta de ser chamado(a)?"
                    clearable required :error-message="errors.name" @update:model-value="clearFieldError('name')" />

                  <BirusInput :model-value="form.phone" type="tel" label="Telefone / WhatsApp"
                    placeholder="(71) 99999-9999" :maxlength="15" required :error-message="errors.phone"
                    @update:model-value="handlePhoneUpdate" />
                </div>

                <BirusInput v-model="form.email" type="email" label="E-mail" placeholder="seuemail@exemplo.com"
                  clearable required :error-message="errors.email" @update:model-value="clearFieldError('email')" />

                <BirusTextarea v-model="form.message" label="Mensagem" :rows="4" :maxlength="600" auto-resize required
                  placeholder="Conte brevemente como podemos ajudar." :error-message="errors.message"
                  @update:model-value="clearFieldError('message')" />

                <BirusCheckbox v-model="form.consent" size="sm"
                  label="Estou ciente do tratamento dos meus dados de contato conforme a Política de Privacidade da CSM Saúde." />

                <BirusButton type="submit" block size="lg" :loading="isLoading" :disabled="!form.consent"
                  class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full h-12 font-semibold border-0">
                  {{ isLoading ? 'Enviando...' : 'Enviar mensagem' }}
                </BirusButton>
              </form>
            </BirusCard>
          </div>
        </section>

        <!-- ABA 2: Trabalhe conosco -->
        <section v-else id="areas" key="trabalhe-conosco" data-scroll-offset class="space-y-8">
          <div class="flex flex-col items-start gap-2">
            <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
              Oportunidades
            </BirusBadge>
            <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
              Áreas de atuação
            </BirusHeading>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-6 space-y-4">
              <div v-for="area in careerAreas" :key="area.id" :class="[
                'rounded-2xl p-5 border transition-all cursor-pointer',
                careerForm.area === area.id ? 'border-[#2484D6] bg-[#F6F9FC]' : 'border-[#E2EAF2] bg-white',
              ]" @click="careerForm.area = area.id">
                <h3 class="font-bold text-base text-[#072642]">{{ area.title }}</h3>
                <p class="text-xs font-semibold text-[#2484D6] mt-0.5">{{ area.sub }}</p>
                <p class="text-sm text-[#52657A] mt-2 leading-relaxed">{{ area.desc }}</p>
              </div>
            </div>

            <BirusCard id="formulario-carreiras" padding="none"
              class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-white shadow-sm">
              <form class="p-6 space-y-4" @submit.prevent="submitCareerForm">
                <div class="space-y-1">
                  <h3 class="text-lg font-bold text-[#072642]">Envie seu currículo</h3>
                  <p class="text-xs text-[#52657A] flex items-center gap-1.5">
                    <MapPin class="w-3.5 h-3.5 text-[#2484D6]" />
                    Salvador/BA e oportunidades remotas
                  </p>
                </div>
                <BirusSelect v-model="careerForm.area" label="Área de interesse" :options="careerAreaOptions" />
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <BirusInput v-model="careerForm.name" label="Nome completo" placeholder="Seu nome" required />
                  <BirusInput v-model="careerForm.email" type="email" label="E-mail" placeholder="email@exemplo.com"
                    required />
                </div>
                <BirusInput v-model="careerForm.linkedin" label="LinkedIn ou Lattes"
                  placeholder="https://linkedin.com/in/..." />
                <BirusFileUpload v-model="careerFiles" accept=".pdf,.doc,.docx" :multiple="false" :max-size-mb="5"
                  label="Currículo (PDF até 5MB)" hint="Arraste ou clique para anexar" />
                <BirusButton type="submit" block :loading="careerSubmitting"
                  class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full border-0">
                  Enviar candidatura
                </BirusButton>
              </form>
            </BirusCard>
          </div>
        </section>
      </Transition>
    </div>
  </PageShell>
</template>
