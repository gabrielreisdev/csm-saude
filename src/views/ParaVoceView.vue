<script setup>
import { ref } from 'vue'
import {
  BirusBadge,
  BirusCard,
  BirusHeading,
  BirusStepper,
} from 'birus-ui'
import PageShell from '@/components/PageShell.vue'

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
</script>

<template>
  <PageShell
    section-key="para-voce"
    badge="Paciente & Família"
    title="Para você"
    subtitle="Veja como ser atendido e baixe o aplicativo O Bom Doutor."
    cta-label="Fale conosco"
    cta-to="/contato"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <!-- 1. Baixe o aplicativo -->
      <section id="baixe-o-aplicativo" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            App O Bom Doutor
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Baixe o aplicativo
          </BirusHeading>
        </div>

        <BirusCard padding="none" class="rounded-3xl bg-[#F6F9FC] border-[#E2EAF2] overflow-hidden">
          <div class="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 space-y-5">
              <img src="/images/logo-obd-sistema.svg" alt="Logo O Bom Doutor" class="h-12 w-auto" />
              <h3 class="text-2xl font-extrabold text-[#072642]">
                Seu cuidado médico completo na palma da mão
              </h3>
              <p class="text-sm sm:text-base text-[#52657A] leading-relaxed">
                Leve seus atendimentos clínicos, receitas digitais assinadas, exames e acompanhamento dos programas
                Corpo Saudável e Mente Saudável sempre com você.
              </p>

              <div class="flex flex-wrap gap-3 pt-1">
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
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Baixar na</p>
                    <p class="text-sm font-bold leading-tight">App Store (iOS)</p>
                  </div>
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
                  <div>
                    <p class="text-[10px] uppercase tracking-wider text-white/70">Baixar no</p>
                    <p class="text-sm font-bold leading-tight">Google Play (Android)</p>
                  </div>
                </a>
              </div>
            </div>

            <div class="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2EAF2] shadow-md bg-[#0B436E]">
              <img
                src="/images/banner-app-bottom-sheet-2.webp"
                alt="Pronto para usar em minutos — App O Bom Doutor"
                class="w-full h-auto block object-contain"
              />
            </div>
          </div>
        </BirusCard>
      </section>

      <!-- 2. Como ser atendido -->
      <section id="como-ser-atendido" data-scroll-offset class="space-y-6">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Passo a Passo
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Como ser atendido
          </BirusHeading>
        </div>

        <div class="bg-[#F6F9FC] rounded-3xl p-6 sm:p-8 border border-[#E2EAF2] space-y-6">
          <BirusStepper v-model="currentStep" :steps="careSteps" clickable />

          <div class="rounded-2xl bg-white border border-[#E2EAF2] p-5 sm:p-6 space-y-2">
            <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">
              Passo {{ currentStep + 1 }} de {{ careSteps.length }}
            </p>
            <h3 class="text-xl font-bold text-[#072642]">{{ stepDetails[currentStep].title }}</h3>
            <p class="text-sm sm:text-base text-[#52657A] leading-relaxed">{{ stepDetails[currentStep].text }}</p>
          </div>
        </div>
      </section>
    </div>
  </PageShell>
</template>
