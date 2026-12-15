<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusAlert,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCopyButton,
  BirusHeading,
  BirusInput,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import { ArrowRight, ShieldCheck } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const { toast } = useToast()

const dpoSubmitted = ref(false)
const dpoEmail = ref('')
const dpoRequest = ref('')

function submitOuvidoria() {
  if (!dpoEmail.value.trim() || !dpoRequest.value.trim()) {
    toast({
      title: 'Preencha seu e-mail e pedido',
      description: 'Informe o e-mail de retorno e o direito LGPD que deseja exercer.',
      variant: 'destructive',
    })
    return
  }
  dpoSubmitted.value = true
  toast({
    title: 'Protocolo LGPD registrado',
    description: 'Responderemos em até 15 dias úteis conforme o art. 19 da LGPD.',
    variant: 'success',
  })
  dpoEmail.value = ''
  dpoRequest.value = ''
}
</script>

<template>
  <PageShell
    badge="LGPD Art. 17 a 22"
    title="Ouvidoria e dados pessoais"
    subtitle="Canal oficial para exercício de direitos do titular de dados (acesso ao prontuário, correção, portabilidade, revogação de consentimento ou revisão de decisões) junto ao Encarregado de Proteção de Dados (DPO)."
    cta-label="Fale conosco"
    cta-to="/fale-conosco"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-10 md:pt-10 md:pb-14 space-y-6">
      <div class="flex flex-col items-start gap-2 max-w-2xl">
        <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
          Canal LGPD &amp; DPO
        </BirusBadge>
        <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
          Atendimento ao titular de dados
        </BirusHeading>
        <BirusText class="text-sm sm:text-base text-[#52657A] leading-relaxed">
          Envie sua manifestação ou solicitação diretamente ao Encarregado de Proteção de Dados (DPO) da CSM Saúde.
        </BirusText>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <BirusCard
          padding="none"
          class="lg:col-span-6 rounded-3xl bg-[#072642] text-white border-0 h-full flex flex-col [&>div]:flex-1 [&>div]:flex [&>div]:flex-col"
        >
          <div class="p-7 flex flex-col gap-5 flex-1">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-white/12 flex items-center justify-center text-[#7CC8FF]">
                <ShieldCheck class="w-6 h-6" />
              </div>
              <div>
                <p class="text-xs uppercase tracking-wider text-[#7CC8FF] font-bold">Encarregado (DPO)</p>
                <p class="text-lg font-bold text-white">Lucas Souza de Azevedo</p>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3">
              <span class="text-sm font-medium text-white">dpo@csmtec.com.br</span>
              <BirusCopyButton
                value="dpo@csmtec.com.br"
                label="Copiar e-mail"
                copied-label="Copiado"
                variant="button"
                class="h-7 px-3 text-xs bg-white/15 hover:bg-white/25 text-white border border-white/20 rounded-lg shrink-0"
              />
            </div>

            <p class="text-xs text-white/80 leading-relaxed">
              Prazo de resposta legal: até 15 (quinze) dias contados do requerimento (art. 19, II, da LGPD). Prontuários médicos são conservados por 20 anos por obrigação legal.
            </p>

            <RouterLink
              to="/politica-de-privacidade"
              class="mt-auto pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7CC8FF] hover:text-white"
            >
              Ler Política de Privacidade completa
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        </BirusCard>

        <BirusCard
          padding="none"
          class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-[#F6F9FC] h-full flex flex-col [&>div]:flex-1 [&>div]:flex [&>div]:flex-col"
        >
          <form class="p-7 flex flex-col gap-4 flex-1" @submit.prevent="submitOuvidoria">
            <h3 class="text-lg font-bold text-[#072642]">Solicitação direta ao DPO / Ouvidoria</h3>
            <BirusAlert
              v-if="dpoSubmitted"
              variant="success"
              title="Solicitação registrada"
              description="Você receberá a confirmação no e-mail informado em instantes."
            />
            <BirusInput
              v-model="dpoEmail"
              type="email"
              label="Seu e-mail para resposta"
              placeholder="titular@exemplo.com"
              required
            />
            <BirusTextarea
              v-model="dpoRequest"
              label="Descreva sua solicitação de dados ou ouvidoria"
              :rows="3"
              placeholder="Ex: Solicito cópia do meu prontuário ou esclarecimento sobre tratamento de dados."
              required
            />
            <BirusButton type="submit" class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-6 border-0">
              Registrar pedido LGPD
            </BirusButton>
          </form>
        </BirusCard>
      </div>
    </div>
  </PageShell>
</template>
