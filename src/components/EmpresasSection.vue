<script setup>
import { useRouter } from 'vue-router'
import { BirusAlert, BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight, Building2, Check, ShieldAlert, UsersRound } from '@lucide/vue'
import { navigateToSection } from '@/composables/useSiteNavigation'

const router = useRouter()

const corporatePillars = [
  {
    icon: Building2,
    badge: 'Saúde Ocupacional',
    title: 'Saúde do trabalhador',
    description:
      'Reduza o absenteísmo e idas desnecessárias ao pronto-socorro com triagem digital em menos de 10 minutos e emissão de receitas e atestados digitais.',
    points: ['Acesso rápido no celular', 'Menor perda de horas produtivas'],
  },
  {
    icon: ShieldAlert,
    badge: 'Conformidade NR-1',
    title: 'Saúde mental e NR-1',
    description:
      'Apoio direto à gestão de riscos psicossociais da NR-1 por meio do Programa Mente Saudável, com relatórios populacionais agregados sem expor colaboradores.',
    points: ['Adesão voluntária sem exposição', 'Recorte mínimo de 20 participantes'],
  },
  {
    icon: UsersRound,
    badge: 'Pacote Integral',
    title: 'Programas para colaboradores',
    description:
      'Combine Atendimento Clínico, Corpo Saudável e Mente Saudável em um benefício de saúde contínua que gera engajamento e reduz sinistralidade.',
    points: ['3 programas no app O Bom Doutor', 'Sigilo médico 100% garantido'],
  },
]
</script>

<template>
  <section id="para-empresas" class="py-16 md:py-22 bg-white border-b border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Para empresas
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Saúde do trabalhador, conformidade NR-1 e cuidado contínuo
            </BirusHeading>
          </div>
          <div class="lg:col-span-6">
            <BirusText class="text-base sm:text-lg text-[#52657A] leading-relaxed">
              Cuide dos seus colaboradores com atendimento médico ágil, programas preventivos e indicadores populacionais em total respeito à LGPD.
            </BirusText>
          </div>
        </div>
      </div>

      <BirusAlert
        variant="info"
        title="Sigilo médico inviolável em programas corporativos"
        description="A empresa contratante nunca tem acesso a prontuários, diagnósticos ou exames individuais — recebe exclusivamente relatórios agregados e anonimizados (mínimo de 20 participantes)."
        class="bg-[#F6F9FC] border-[#E2EAF2] text-[#072642] rounded-2xl"
      />

      <!-- 3 Cards perfeitamente alinhados -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="item in corporatePillars"
          :key="item.title"
          accent-top
          padding="none"
          class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] hover:bg-white hover:shadow-xl transition-all flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
        >
          <div class="p-6 sm:p-7 flex flex-col gap-4 flex-1">
            <div class="flex items-center justify-between gap-3">
              <div class="w-11 h-11 rounded-2xl bg-white border border-[#E2EAF2] text-[#0D3B66] flex items-center justify-center shrink-0">
                <component :is="item.icon" class="w-5 h-5" />
              </div>
              <BirusBadge variant="secondary" class="bg-white text-[#2484D6] border-[#CBD8E6] text-xs font-semibold">
                {{ item.badge }}
              </BirusBadge>
            </div>

            <div class="space-y-2">
              <h3 class="text-xl font-bold text-[#072642]">{{ item.title }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ item.description }}</p>
            </div>

            <ul class="mt-auto pt-4 border-t border-[#E2EAF2] space-y-2">
              <li
                v-for="pt in item.points"
                :key="pt"
                class="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0D3B66]"
              >
                <Check class="w-4 h-4 text-[#2484D6] shrink-0" />
                <span>{{ pt }}</span>
              </li>
            </ul>
          </div>
        </BirusCard>
      </div>

      <!-- Faixa 4º item do mapa: Solicite uma proposta -->
      <div class="rounded-3xl bg-[#072642] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-1.5 max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Empresas &amp; RH</p>
          <h3 class="text-xl sm:text-2xl font-bold text-white">
            Quer estruturar saúde mental (NR-1) e cuidado médico na sua empresa?
          </h3>
          <p class="text-sm text-white/80">
            Solicite uma proposta personalizada para o perfil da sua equipe.
          </p>
        </div>

        <!-- <BirusButton
          size="lg"
          class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-7 h-12 border-0 font-semibold gap-2 shrink-0"
          @click="navigateToSection(router, 'para-empresas', 'solicite-uma-proposta')"
        >
          Solicite uma proposta
          <ArrowRight class="w-4 h-4" />
        </BirusButton> -->
      </div>
    </div>
  </section>
</template>
