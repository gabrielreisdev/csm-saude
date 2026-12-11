<script setup>
import { reactive, ref, watch } from 'vue'
import {
  BirusButton,
  BirusCheckbox,
  BirusDialog,
  BirusInput,
  BirusRadioGroup,
  BirusSelect,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import { useContactModal } from '@/composables/useContactModal'

const { isContactOpen, preselectedTopic, closeContactModal } = useContactModal()
const { toast } = useToast()

const isLoading = ref(false)

const profileOptions = [
  {
    value: 'paciente',
    label: 'Para Mim / Família',
    badge: 'Paciente',
    description: 'Quero atendimento médico ou participar dos programas',
  },
  {
    value: 'corporativo',
    label: 'Empresa / Instituição',
    badge: 'B2B & SUS',
    description: 'Quero levar a CSM Saúde para colaboradores ou beneficiários',
  },
]

const subjectOptions = [
  { value: 'clinico', label: 'Programa de Atendimento Clínico (PAC)', description: 'Prevenção, consultas e acompanhamento longitudinal' },
  { value: 'corpo', label: 'Programa Corpo Saudável (PCS)', description: 'Hábitos saudáveis, nutrição e controle metabólico' },
  { value: 'mente', label: 'Programa Mente Saudável (PMS)', description: 'Equilíbrio emocional e saúde mental' },
  { value: 'corporativo', label: 'Parceria Corporativa / Operadoras / SUS', description: 'Implantação institucional da plataforma CSM Saúde' },
  { value: 'outros', label: 'Outras informações ou dúvidas gerais', description: 'Falar diretamente com o atendimento CSM Saúde' },
]

const form = reactive({
  profile: 'paciente',
  subject: 'clinico',
  name: '',
  email: '',
  phone: '',
  message: '',
  consent: true,
})

watch(
  preselectedTopic,
  (topic) => {
    if (!topic) return
    if (topic === 'corporativo') {
      form.profile = 'corporativo'
      form.subject = 'corporativo'
    } else if (subjectOptions.some((o) => o.value === topic)) {
      form.subject = topic
    }
  },
  { immediate: true }
)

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

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.message = ''
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })
}

function validateForm() {
  let valid = true
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Por favor, informe seu nome.'
    valid = false
  }

  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}(\.[a-z]{2,})?$/i
  if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
    errors.email = 'Por favor, informe um e-mail válido.'
    valid = false
  }

  const phoneDigits = form.phone.replace(/\D/g, '')
  if (phoneDigits.length < 10) {
    errors.phone = 'Informe um telefone válido com DDD.'
    valid = false
  }

  if (!form.message.trim() || form.message.trim().length < 5) {
    errors.message = 'Escreva uma breve mensagem para nossa equipe.'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validateForm()) return

  isLoading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 650))
    toast({
      title: 'Contato enviado com sucesso!',
      description: 'Recebemos sua mensagem. Nossa equipe retornará em breve.',
      variant: 'success',
    })
    resetForm()
    closeContactModal()
  } catch {
    toast({
      title: 'Falha no envio',
      description: 'Não foi possível enviar agora. Tente novamente em instantes.',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <BirusDialog
    v-model="isContactOpen"
    title="Fale com nossa equipe"
    description="Escolha seu perfil e conte como a CSM Saúde pode cuidar de você ou da sua instituição."
    size="lg"
    class="bg-white text-[#1C1C1C] rounded-3xl border border-[#D5E2EC] shadow-2xl"
  >
    <form novalidate class="flex flex-col gap-4 pt-1" @submit.prevent="handleSubmit">
      <!-- Seleção de Perfil em Cards (BirusRadioGroup) -->
      <BirusRadioGroup
        v-model="form.profile"
        label="Perfil de atendimento"
        variant="cards"
        orientation="horizontal"
        :options="profileOptions"
      />

      <!-- Assunto / Programa com Busca (BirusSelect) -->
      <BirusSelect
        v-model="form.subject"
        label="Programa ou assunto de interesse"
        :options="subjectOptions"
        searchable
        search-placeholder="Filtrar programa..."
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <BirusInput
          v-model="form.name"
          label="Nome completo"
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
        placeholder="Seu melhor e-mail para retorno"
        :maxlength="150"
        clearable
        required
        :error-message="errors.email"
        @update:model-value="clearFieldError('email')"
      />

      <BirusTextarea
        v-model="form.message"
        label="Mensagem"
        :rows="3"
        :maxlength="500"
        auto-resize
        required
        placeholder="Escreva aqui o que você precisa. Estamos prontos para ajudar."
        :error-message="errors.message"
        @update:model-value="clearFieldError('message')"
      />

      <BirusCheckbox
        v-model="form.consent"
        size="sm"
        label="Concordo com o tratamento dos meus dados de contato conforme a Política de Privacidade (LGPD)."
      />

      <div class="pt-2 flex items-center justify-end gap-3">
        <BirusButton
          type="button"
          variant="ghost"
          class="rounded-xl text-[#555555]"
          @click="closeContactModal"
        >
          Cancelar
        </BirusButton>

        <BirusButton
          type="submit"
          :loading="isLoading"
          :disabled="!form.consent"
          class="bg-[#023155] hover:bg-[#13466D] text-white h-11 px-7 rounded-xl cursor-pointer active:scale-95 duration-200 transition-all text-sm font-semibold border-0"
        >
          {{ isLoading ? 'Enviando...' : 'Enviar mensagem' }}
        </BirusButton>
      </div>
    </form>
  </BirusDialog>
</template>
