<script setup>
import { reactive, ref } from 'vue'
import {
  BirusAlert,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import PageShell from '@/components/PageShell.vue'

const { toast } = useToast()
const isLoading = ref(false)

const categoryOptions = [
  { value: 'acesso', label: 'Acesso, Login ou Cadastro', description: 'Recuperação de senha ou primeiro acesso ao app' },
  { value: 'consulta', label: 'Teleconsulta & Agendamento', description: 'Ajuda com horários, áudio/vídeo ou sala médica' },
  { value: 'documentos', label: 'Receitas, Exames e Prontuário', description: 'Download de prescrições digitais e atestados' },
  { value: 'outro', label: 'Outras solicitações', description: 'Sugestões, elogios ou suporte geral' },
]

const form = reactive({
  category: 'acesso',
  name: '',
  email: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

function clearFieldError(field) {
  if (errors[field]) errors[field] = ''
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

  if (!form.message.trim() || form.message.trim().length < 5) {
    errors.message = 'Descreva como podemos te ajudar.'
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
      title: 'Solicitação recebida!',
      description: 'Nossa equipe de suporte do app O Bom Doutor responderá em breve.',
      variant: 'success',
    })
    form.name = ''
    form.email = ''
    form.message = ''
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <PageShell
    section-key="voce"
    badge="Para Você • Suporte O Bom Doutor"
    title="Suporte ao aplicativo"
    subtitle="Conte para a gente o que está acontecendo no aplicativo O Bom Doutor. Nossa equipe técnica e assistencial cuida disso com carinho."
    dark-hero
    cta-label="Ver Perguntas Frequentes"
    cta-to="/para-voce/perguntas-frequentes"
  >
    <section class="bg-linear-to-b from-[#072642] via-[#0D3B66] to-[#13466D] overflow-hidden relative">
      <div class="max-w-7xl mx-auto px-5 py-12 md:px-10 lg:py-16 relative z-10">
        <article class="flex flex-col lg:flex-row gap-10 lg:gap-12 w-full items-start">
          <BirusCard
            variant="elevated"
            padding="none"
            class="relative z-10 bg-white rounded-3xl p-6 sm:p-8 w-full lg:w-[33rem] shrink-0 border border-white/40 shadow-2xl"
          >
            <div class="flex flex-col gap-6">
              <div class="space-y-3">
                <img
                  src="/images/logo-obd-sistema.svg"
                  alt="Logo O Bom Doutor"
                  width="162"
                  height="60"
                  class="h-12 w-auto"
                />
                <BirusHeading as="h2" weight="bold" class="font-bold text-2xl sm:text-3xl text-[#072642]">
                  Como podemos te ajudar?
                </BirusHeading>
                <BirusText class="text-sm text-[#52657A] leading-relaxed">
                  Selecione o tema do atendimento e envie os detalhes abaixo.
                </BirusText>
              </div>

              <BirusAlert
                variant="info"
                title="Atendimento de Urgência"
                description="Esta central é para suporte do aplicativo. Em emergência médica, procure pronto-socorro ou ligue 192 (SAMU)."
                class="bg-[#F6F9FC] border-[#E2EAF2] text-[#072642] text-xs"
              />

              <form novalidate class="flex flex-col gap-4" @submit.prevent="handleSubmit">
                <BirusSelect
                  v-model="form.category"
                  label="Categoria de suporte"
                  :options="categoryOptions"
                />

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
                  v-model="form.email"
                  type="email"
                  label="E-mail cadastrado"
                  placeholder="Seu melhor e-mail, para te respondermos"
                  :maxlength="150"
                  clearable
                  required
                  :error-message="errors.email"
                  @update:model-value="clearFieldError('email')"
                />

                <BirusTextarea
                  v-model="form.message"
                  label="Mensagem"
                  :rows="4"
                  :maxlength="500"
                  auto-resize
                  required
                  placeholder="Descreva aqui o que você precisa. Estamos prontos para ajudar."
                  :error-message="errors.message"
                  @update:model-value="clearFieldError('message')"
                />

                <BirusButton
                  type="submit"
                  block
                  size="lg"
                  :loading="isLoading"
                  class="bg-[#2484D6] hover:bg-[#196BB5] text-white h-12 rounded-full font-semibold border-0 mt-1"
                >
                  {{ isLoading ? 'Enviando...' : 'Enviar solicitação' }}
                </BirusButton>
              </form>
            </div>
          </BirusCard>

          <div class="hidden lg:block flex-1">
            <img
              src="/images/medico-obd-tela-login.webp"
              alt="Médico O Bom Doutor"
              loading="lazy"
              width="1980"
              height="4096"
              class="absolute right-0 top-10 h-[108%] w-auto max-w-none object-contain object-top pointer-events-none select-none"
            />
          </div>
        </article>
      </div>
    </section>
  </PageShell>
</template>
