<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusAlert,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCheckbox,
  BirusCopyButton,
  BirusHeading,
  BirusInput,
  BirusRadioGroup,
  BirusSelect,
  BirusSeparator,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import { ArrowRight, Building2, Clock3, Mail, MapPin, ShieldCheck } from '@lucide/vue'
import { activeTabs } from '@/composables/useSiteNavigation'

const { toast } = useToast()

const profileOptions = [
  {
    value: 'paciente',
    label: 'Para você / Paciente',
    badge: 'O Bom Doutor',
    description: 'Atendimento médico, dúvidas ou suporte ao aplicativo',
  },
  {
    value: 'empresas',
    label: 'Para empresas',
    badge: 'RH & NR-1',
    description: 'Saúde do trabalhador, saúde mental NR-1 e proposta B2B',
  },
  {
    value: 'gestao-publica',
    label: 'Para gestão pública',
    badge: 'SUS & Municípios',
    description: 'Atenção primária, programas para a rede e proposta pública',
  },
  {
    value: 'imprensa',
    label: 'Imprensa & Dados Pessoais',
    badge: 'Mídia & DPO',
    description: 'Pautas jornalísticas, parcerias ou solicitações LGPD',
  },
]

const subjectMap = {
  paciente: [
    { value: 'atendimento', label: 'Quero saber como ser atendido' },
    { value: 'app', label: 'Suporte ao aplicativo O Bom Doutor' },
    { value: 'programas', label: 'Informações sobre PAC, Corpo ou Mente Saudável' },
  ],
  empresas: [
    { value: 'proposta-empresas', label: 'Solicitar proposta empresarial' },
    { value: 'nr1', label: 'Programa Saúde Mental e NR-1' },
    { value: 'colaboradores', label: 'Programas para colaboradores' },
  ],
  'gestao-publica': [
    { value: 'proposta-publica', label: 'Solicitar proposta para gestão pública' },
    { value: 'aps', label: 'Atenção primária e redução de filas' },
    { value: 'piloto', label: 'Casos, pilotos e modelos de contratação' },
  ],
  imprensa: [
    { value: 'imprensa', label: 'Assessoria de imprensa e entrevistas' },
    { value: 'dpo', label: 'Ouvidoria e dados pessoais (LGPD)' },
  ],
}

const currentSubjects = computed(
  () => subjectMap[activeTabs['fale-conosco-perfil']] || subjectMap.paciente
)

const form = reactive({
  subject: 'atendimento',
  name: '',
  email: '',
  phone: '',
  message: '',
  consent: true,
})

watch(
  () => activeTabs['fale-conosco-perfil'],
  (profile) => {
    const first = subjectMap[profile]?.[0]?.value
    if (first) form.subject = first
  },
  { immediate: true }
)

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})
const isLoading = ref(false)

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
      title: 'Mensagem enviada!',
      description: 'Sua solicitação foi direcionada para nossa equipe. Retornaremos em breve.',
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

const dpoEmail = ref('')
const dpoMessage = ref('')
const dpoSent = ref(false)

function submitDpo() {
  if (!dpoEmail.value.trim() || !dpoMessage.value.trim()) {
    toast({
      title: 'Dados obrigatórios',
      description: 'Informe seu e-mail e o pedido para o Encarregado de Dados (DPO).',
      variant: 'destructive',
    })
    return
  }
  dpoSent.value = true
  toast({
    title: 'Solicitação registrada',
    description: 'Prazo legal de resposta: até 15 dias úteis (art. 19 LGPD).',
    variant: 'success',
  })
  dpoEmail.value = ''
  dpoMessage.value = ''
}
</script>

<template>
  <section id="fale-conosco" class="py-16 md:py-22 bg-[#F6F9FC]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-12" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-white text-[#2484D6] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Fale conosco
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Atendimento direcionado para você ou sua instituição
            </BirusHeading>
          </div>
          <div class="lg:col-span-6">
            <BirusText class="text-base sm:text-lg text-[#52657A] leading-relaxed">
              Escolha seu perfil, consulte nossos canais e horários, envie uma mensagem pelo formulário curto ou acesse a Ouvidoria e canal de dados pessoais.
            </BirusText>
          </div>
        </div>
      </div>

      <!-- 1. Escolha do perfil -->
      <div id="fale-conosco-perfil" class="space-y-3">
        <p class="text-xs font-bold uppercase tracking-wider text-[#0D3B66]">1. Escolha do perfil</p>
        <BirusRadioGroup
          v-model="activeTabs['fale-conosco-perfil']"
          variant="cards"
          orientation="horizontal"
          :options="profileOptions"
        />
      </div>

      <!-- 2. Canais e horários + 3. Formulário curto -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div id="fale-conosco-canais" class="lg:col-span-5 space-y-4">
          <p class="text-xs font-bold uppercase tracking-wider text-[#0D3B66]">2. Canais e horários</p>

          <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white">
            <div class="p-6 space-y-5">
              <div class="space-y-2">
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">E-mail institucional</p>
                <div class="flex items-center justify-between gap-2 rounded-xl bg-[#F6F9FC] border border-[#E2EAF2] px-3.5 py-2.5">
                  <span class="text-sm font-semibold text-[#072642] flex items-center gap-2 truncate">
                    <Mail class="w-4 h-4 text-[#2484D6] shrink-0" />
                    contato@csmsaude.com.br
                  </span>
                  <BirusCopyButton
                    value="contato@csmsaude.com.br"
                    label="Copiar"
                    copied-label="Copiado"
                    variant="button"
                    class="h-7 px-3 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-lg shrink-0"
                  />
                </div>
              </div>

              <div class="space-y-1.5">
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Horários de atendimento</p>
                <p class="text-sm text-[#3B4F66] flex items-center gap-2">
                  <Clock3 class="w-4 h-4 text-[#0D3B66] shrink-0" />
                  Segunda a sexta-feira, das 08h às 18h
                </p>
              </div>

              <div class="space-y-1.5">
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Endereço</p>
                <p class="text-sm text-[#3B4F66] flex items-start gap-2">
                  <Building2 class="w-4 h-4 text-[#0D3B66] shrink-0 mt-0.5" />
                  <span>Edifício Empresarial Alto do Parque — Salvador/BA</span>
                </p>
                <a
                  href="https://maps.app.goo.gl/3C3x2fahH1vGvBHw8"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs text-[#2484D6] hover:underline flex items-start gap-2 pt-1"
                >
                  <MapPin class="w-4 h-4 shrink-0 mt-0.5" />
                  Rua Professor Leopoldo Amaral 366, Pavimento 1001, Salas 09 e 10, Pituba, CEP 41.830-494
                </a>
              </div>
            </div>
          </BirusCard>
        </div>

        <div id="fale-conosco-formulario" class="lg:col-span-7 space-y-4">
          <p class="text-xs font-bold uppercase tracking-wider text-[#0D3B66]">3. Formulário curto</p>

          <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white shadow-sm">
            <form novalidate class="p-6 sm:p-8 space-y-4" @submit.prevent="handleSubmit">
              <BirusSelect v-model="form.subject" label="Assunto" :options="currentSubjects" />

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BirusInput
                  v-model="form.name"
                  label="Nome"
                  placeholder="Como você gosta de ser chamado(a)?"
                  clearable
                  required
                  :error-message="errors.name"
                  @update:model-value="clearFieldError('name')"
                />
                <BirusInput
                  :model-value="form.phone"
                  type="tel"
                  label="Telefone"
                  placeholder="(71) 99999-9999"
                  :maxlength="15"
                  required
                  :error-message="errors.phone"
                  @update:model-value="handlePhoneUpdate"
                />
              </div>

              <BirusInput
                v-model="form.email"
                type="email"
                label="E-mail"
                placeholder="seuemail@exemplo.com"
                clearable
                required
                :error-message="errors.email"
                @update:model-value="clearFieldError('email')"
              />

              <BirusTextarea
                v-model="form.message"
                label="Mensagem"
                :rows="3"
                :maxlength="600"
                auto-resize
                required
                placeholder="Escreva aqui o que você precisa."
                :error-message="errors.message"
                @update:model-value="clearFieldError('message')"
              />

              <BirusCheckbox
                v-model="form.consent"
                size="sm"
                label="Estou ciente do tratamento dos meus dados de contato conforme a Política de Privacidade."
              />

              <BirusButton
                type="submit"
                block
                size="lg"
                :loading="isLoading"
                :disabled="!form.consent"
                class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full h-12 font-semibold border-0"
              >
                {{ isLoading ? 'Enviando...' : 'Enviar mensagem' }}
              </BirusButton>
            </form>
          </BirusCard>
        </div>
      </div>

      <BirusSeparator />

      <!-- 4. Ouvidoria e dados pessoais -->
      <div id="fale-conosco-ouvidoria" class="space-y-4">
        <p class="text-xs font-bold uppercase tracking-wider text-[#0D3B66]">4. Ouvidoria e dados pessoais</p>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BirusCard padding="none" class="lg:col-span-6 rounded-3xl bg-[#072642] text-white border-0">
            <div class="p-7 space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[#7CC8FF]">
                  <ShieldCheck class="w-5 h-5" />
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wider text-[#7CC8FF] font-bold">Encarregado de Dados (DPO)</p>
                  <p class="text-lg font-bold text-white">Lucas Souza de Azevedo</p>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2.5">
                <span class="text-sm font-medium">dpo@csmtec.com.br</span>
                <BirusCopyButton
                  value="dpo@csmtec.com.br"
                  label="Copiar"
                  copied-label="Copiado"
                  variant="button"
                  class="h-7 px-3 text-xs bg-white/15 hover:bg-white/25 text-white border border-white/20 rounded-lg shrink-0"
                />
              </div>

              <p class="text-xs text-white/80 leading-relaxed">
                Atendimento aos direitos dos titulares previstos nos arts. 17 a 22 da LGPD em até 15 dias.
              </p>

              <RouterLink to="/politica-de-privacidade" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7CC8FF] hover:text-white">
                Ler Política de Privacidade
                <ArrowRight class="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </BirusCard>

          <BirusCard padding="none" class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-white">
            <form class="p-7 space-y-4" @submit.prevent="submitDpo">
              <h3 class="text-lg font-bold text-[#072642]">Canal direto de Ouvidoria &amp; LGPD</h3>
              <BirusAlert
                v-if="dpoSent"
                variant="success"
                title="Protocolo registrado"
                description="Retornaremos no e-mail informado dentro do prazo legal."
              />
              <BirusInput v-model="dpoEmail" type="email" label="E-mail de retorno" placeholder="titular@exemplo.com" required />
              <BirusTextarea
                v-model="dpoMessage"
                label="Solicitação ao DPO / Ouvidoria"
                :rows="2"
                placeholder="Ex: Acesso ao prontuário, correção ou dúvida sobre dados pessoais."
                required
              />
              <BirusButton type="submit" class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-6 border-0">
                Enviar à Ouvidoria / DPO
              </BirusButton>
            </form>
          </BirusCard>
        </div>
      </div>
    </div>
  </section>
</template>
