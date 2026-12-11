<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BirusButton,
  BirusCard,
  BirusDialog,
  BirusHeading,
  BirusSeparator,
  BirusSwitch,
  BirusText,
} from 'birus-ui'
import { Cookie, ShieldCheck, X } from '@lucide/vue'
import { useCookiesModal } from '@/composables/useCookiesModal'

const {
  showCookieBanner,
  isCookieDialogOpen,
  cookiePrefs,
  initCookieBanner,
  openCookiePreferences,
  acceptAllCookies,
  rejectOptionalCookies,
  saveCookiePreferences,
} = useCookiesModal()

onMounted(() => {
  initCookieBanner()
})
</script>

<template>
  <!-- Banner discreto de primeira visita -->
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="showCookieBanner"
      class="fixed bottom-4 left-4 right-4 lg:max-w-5xl lg:mx-auto z-[65]"
    >
      <BirusCard
        padding="none"
        class="bg-white/98 backdrop-blur-xl border border-[#CBD8E6] rounded-2xl shadow-[0_20px_50px_-12px_rgba(7,38,66,0.25)]"
      >
        <div class="p-5 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
              <Cookie class="w-4.5 h-4.5 text-[#2484D6]" />
              <BirusHeading as="h2" class="text-[#072642] font-bold text-sm sm:text-base">
                Privacidade e Política de Cookies
              </BirusHeading>
            </div>
            <button
              type="button"
              aria-label="Fechar aviso de cookies"
              class="text-[#52657A] hover:text-[#072642] cursor-pointer"
              @click="rejectOptionalCookies"
            >
              <X class="w-4.5 h-4.5" />
            </button>
          </div>

          <div class="flex flex-col md:flex-row md:items-center gap-4">
            <BirusText class="text-xs sm:text-sm text-[#52657A] flex-1 leading-relaxed">
              Utilizamos cookies essenciais e analíticos para garantir segurança, melhorar sua navegação e respeitar a LGPD. Consulte nossos
              <RouterLink to="/termos-de-uso" class="text-[#2484D6] hover:underline font-medium">
                Termos de uso
              </RouterLink>,
              <RouterLink to="/termo-de-consentimento" class="text-[#2484D6] hover:underline font-medium">
                Termo de consentimento
              </RouterLink>
              e
              <RouterLink to="/politica-de-privacidade" class="text-[#2484D6] hover:underline font-medium">
                Política de Privacidade
              </RouterLink>.
            </BirusText>

            <div class="flex flex-wrap justify-end items-center gap-2 shrink-0">
              <BirusButton
                variant="outline"
                size="sm"
                class="rounded-xl border-[#CBD8E6] text-[#0D3B66]"
                @click="openCookiePreferences"
              >
                Personalizar
              </BirusButton>
              <BirusButton
                variant="secondary"
                size="sm"
                class="bg-[#F6F9FC] hover:bg-[#EAF2F8] rounded-xl text-[#52657A] border-0"
                @click="rejectOptionalCookies"
              >
                Rejeitar opcionais
              </BirusButton>
              <BirusButton
                size="sm"
                class="bg-[#0D3B66] hover:bg-[#072642] rounded-xl text-white border-0 px-4"
                @click="acceptAllCookies"
              >
                Aceitar todos
              </BirusButton>
            </div>
          </div>
        </div>
      </BirusCard>
    </div>
  </Transition>

  <!-- Modal de Preferências de Cookies (acionado pelo banner ou pelo link Cookies do rodapé) -->
  <BirusDialog
    v-model="isCookieDialogOpen"
    title="Preferências de Cookies"
    description="Gerencie como a CSM Saúde utiliza cookies e tecnologias semelhantes durante sua navegação."
    size="md"
    class="bg-white text-[#0B1F33] rounded-3xl border-[#E2EAF2]"
  >
    <div class="space-y-4 pt-1">
      <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-4 flex items-center gap-3">
        <ShieldCheck class="w-5 h-5 text-[#2484D6] shrink-0" />
        <p class="text-xs text-[#52657A] leading-relaxed">
          Seus dados de saúde e prontuário nunca são utilizados para fins publicitários. Apenas preferências de navegação são registradas aqui.
        </p>
      </div>

      <div class="space-y-3">
        <div class="rounded-2xl border border-[#E2EAF2] p-4">
          <BirusSwitch
            :model-value="true"
            disabled
            label="Cookies estritamente necessários"
            description="Indispensáveis para segurança da sessão, roteamento e acessibilidade."
          />
        </div>

        <div class="rounded-2xl border border-[#E2EAF2] p-4">
          <BirusSwitch
            v-model="cookiePrefs.analytics"
            label="Cookies de desempenho e métricas"
            description="Ajudam a medir estabilidade técnica (98,8%) e melhorar fluxos assistenciais."
          />
        </div>

        <div class="rounded-2xl border border-[#E2EAF2] p-4">
          <BirusSwitch
            v-model="cookiePrefs.personalization"
            label="Cookies de personalização"
            description="Lembram seu perfil preferido (Paciente, Empresa ou Gestão Pública)."
          />
        </div>
      </div>

      <BirusSeparator />

      <div class="flex flex-wrap items-center justify-end gap-2.5">
        <BirusButton
          variant="ghost"
          size="sm"
          class="text-[#52657A] rounded-xl"
          @click="rejectOptionalCookies"
        >
          Apenas essenciais
        </BirusButton>
        <BirusButton
          variant="outline"
          size="sm"
          class="border-[#CBD8E6] text-[#0D3B66] rounded-xl"
          @click="saveCookiePreferences"
        >
          Salvar escolhas
        </BirusButton>
        <BirusButton
          size="sm"
          class="bg-[#2484D6] hover:bg-[#196BB5] text-white border-0 rounded-xl"
          @click="acceptAllCookies"
        >
          Aceitar todos
        </BirusButton>
      </div>
    </div>
  </BirusDialog>
</template>
