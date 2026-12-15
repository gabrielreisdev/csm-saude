<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCheckbox,
  BirusCopyButton,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import {
  Building2,
  Clock3,
  Mail,
  MapPin,
  Smartphone,
  UserCheck,
  ArrowRight,
} from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { activeTabs } from '@/composables/useSiteNavigation'

const { toast } = useToast()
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
</script>

<template>
  <PageShell
    badge="Contato • Atendimento Direcionado"
    title="Fale conosco"
    subtitle="Conheça nossos canais e horários e envie sua mensagem diretamente para a equipe da CSM Saúde."
    cta-label="Ver Perguntas Frequentes"
    cta-to="/para-voce#perguntas-frequentes"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-10 md:pt-8 md:pb-12 space-y-8">
      <!-- Canais e horários + Formulário curto (seção unificada) -->
      <section id="formulario" data-scroll-offset class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
                <div class="flex items-center justify-between gap-2 rounded-xl bg-white border border-[#E2EAF2] px-3.5 py-2.5">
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
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Horário de Atendimento Administrativo</p>
                <p class="text-sm text-[#3B4F66] flex items-center gap-2">
                  <Clock3 class="w-4 h-4 text-[#0D3B66] shrink-0" />
                  Segunda a sexta-feira, das 08h às 18h (horário de Brasília)
                </p>
              </div>

              <div class="space-y-1.5">
                <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Sede CSM Saúde e Tecnologia S/A</p>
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

              <BirusSeparator />

              <div class="flex flex-col gap-2">
                <RouterLink
                  to="/para-voce/suporte-ao-aplicativo"
                  class="inline-flex items-center justify-between rounded-xl bg-white border border-[#E2EAF2] px-4 py-3 text-sm font-semibold text-[#0D3B66] hover:border-[#2484D6] transition-colors"
                >
                  <span class="flex items-center gap-2">
                    <Smartphone class="w-4 h-4 text-[#2484D6]" />
                    Suporte ao App O Bom Doutor
                  </span>
                  <ArrowRight class="w-4 h-4" />
                </RouterLink>

                <RouterLink
                  to="/para-empresas/solicite-uma-proposta"
                  class="inline-flex items-center justify-between rounded-xl bg-white border border-[#E2EAF2] px-4 py-3 text-sm font-semibold text-[#0D3B66] hover:border-[#2484D6] transition-colors"
                >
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
              <BirusSelect
                v-model="form.subject"
                label="Assunto direcionado"
                :options="currentSubjects"
              />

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
                  label="Telefone / WhatsApp"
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
                :rows="4"
                :maxlength="600"
                auto-resize
                required
                placeholder="Conte brevemente como podemos ajudar."
                :error-message="errors.message"
                @update:model-value="clearFieldError('message')"
              />

              <BirusCheckbox
                v-model="form.consent"
                size="sm"
                label="Estou ciente do tratamento dos meus dados de contato conforme a Política de Privacidade da CSM Saúde."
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
      </section>
    </div>
  </PageShell>
</template>
