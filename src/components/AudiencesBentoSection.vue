<script setup>
import { RouterLink } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight, Building2, HeartHandshake, Landmark, Check } from '@lucide/vue'

const verticals = [
  {
    key: 'publica',
    dark: true,
    icon: Landmark,
    badge: 'Setor Público & SUS',
    title: 'Para gestão pública',
    description:
      'Amplie a resolutividade da atenção primária, reduza filas de espera e integre dados ao Cartão Nacional de Saúde (CNS) com transparência e segurança.',
    links: [
      { label: 'Atenção primária', to: '/para-gestao-publica/atencao-primaria' },
      { label: 'Programas para a rede', to: '/para-gestao-publica/programas-para-a-rede' },
      { label: 'Modelos de contratação', to: '/para-gestao-publica/modelos-de-contratacao' },
      { label: 'Casos e pilotos', to: '/para-gestao-publica/casos-e-pilotos' },
    ],
    ctaLabel: 'Solicite uma proposta',
    ctaTo: '/para-gestao-publica/solicite-uma-proposta',
  },
  {
    key: 'empresas',
    dark: false,
    icon: Building2,
    badge: 'Empresas, RH & NR-1',
    title: 'Para empresas',
    description:
      'Cuidado preventivo para colaboradores, gestão de riscos psicossociais alinhada à NR-1 e relatórios populacionais 100% anonimizados.',
    links: [
      { label: 'Saúde do trabalhador', to: '/para-empresas/saude-do-trabalhador' },
      { label: 'Saúde mental e NR-1', to: '/para-empresas/saude-mental-e-nr-1' },
      { label: 'Programas para colaboradores', to: '/para-empresas/programas-para-colaboradores' },
    ],
    ctaLabel: 'Solicite uma proposta',
    ctaTo: '/para-empresas/solicite-uma-proposta',
  },
  {
    key: 'voce',
    dark: false,
    icon: HeartHandshake,
    badge: 'Paciente & Família',
    title: 'Para você',
    description:
      'Atendimento médico ágil, receitas digitais com assinatura eletrônica e acompanhamento contínuo na palma da mão com o app O Bom Doutor.',
    links: [
      { label: 'Como ser atendido', to: '/para-voce/como-ser-atendido' },
      { label: 'Baixe o aplicativo', to: '/para-voce/baixe-o-aplicativo' },
      { label: 'Perguntas frequentes', to: '/para-voce/perguntas-frequentes' },
      { label: 'Suporte ao aplicativo', to: '/para-voce/suporte-ao-aplicativo' },
    ],
    ctaLabel: 'Como ser atendido',
    ctaTo: '/para-voce/como-ser-atendido',
  },
]
</script>

<template>
  <section class="py-16 md:py-20 bg-white border-y border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-3 max-w-2xl">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs font-semibold uppercase tracking-wider">
            Ecossistema Multissetorial
          </BirusBadge>
          <BirusHeading as="h2" weight="bold" class="text-3xl sm:text-4xl font-extrabold text-[#072642] tracking-tight">
            Soluções desenhadas para cada realidade de cuidado
          </BirusHeading>
        </div>
        <BirusText class="text-sm sm:text-base text-[#52657A] max-w-md">
          Navegue diretamente pela vertical ideal para a sua secretaria, empresa ou jornada pessoal de saúde.
        </BirusText>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="card in verticals"
          :key="card.key"
          padding="none"
          :class="[
            'rounded-3xl border transition-all duration-300 flex flex-col h-full overflow-hidden [&>div]:flex-1 [&>div]:flex [&>div]:flex-col',
            card.dark
              ? 'bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#13466D] text-white border-[#072642] shadow-[0_24px_50px_-15px_rgba(7,38,66,0.35)]'
              : 'bg-[#F6F9FC] hover:bg-white text-[#072642] border-[#E2EAF2] hover:shadow-xl',
          ]"
        >
          <div class="p-7 flex flex-col justify-between gap-7 h-full">
            <div class="space-y-5">
              <div class="flex items-center justify-between gap-3">
                <div
                  :class="[
                    'w-12 h-12 rounded-2xl flex items-center justify-center',
                    card.dark ? 'bg-white/15 text-[#7CC8FF]' : 'bg-white text-[#0D3B66] border border-[#E2EAF2] shadow-xs',
                  ]"
                >
                  <component :is="card.icon" class="w-6 h-6" />
                </div>

                <BirusBadge
                  :class="
                    card.dark
                      ? 'bg-white/12 text-[#BAE1FF] border-white/20 text-xs'
                      : 'bg-white text-[#0D3B66] border-[#CBD8E6] text-xs'
                  "
                >
                  {{ card.badge }}
                </BirusBadge>
              </div>

              <div class="space-y-2.5">
                <BirusHeading
                  as="h3"
                  class="text-2xl font-bold tracking-tight"
                  :class="card.dark ? 'text-white' : 'text-[#072642]'"
                >
                  {{ card.title }}
                </BirusHeading>
                <BirusText
                  class="text-sm leading-relaxed"
                  :class="card.dark ? 'text-white/80' : 'text-[#52657A]'"
                >
                  {{ card.description }}
                </BirusText>
              </div>

              <ul class="space-y-2 pt-2">
                <li v-for="link in card.links" :key="link.to">
                  <RouterLink
                    :to="link.to"
                    :class="[
                      'group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      card.dark
                        ? 'bg-white/8 hover:bg-white/16 text-white'
                        : 'bg-white hover:bg-[#EAF2F8] text-[#0B1F33] border border-[#E2EAF2]/80',
                    ]"
                  >
                    <span class="flex items-center gap-2">
                      <Check
                        class="w-3.5 h-3.5 shrink-0"
                        :class="card.dark ? 'text-[#7CC8FF]' : 'text-[#2484D6]'"
                      />
                      {{ link.label }}
                    </span>
                    <ArrowRight class="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all" />
                  </RouterLink>
                </li>
              </ul>
            </div>

            <RouterLink :to="card.ctaTo" class="mt-auto pt-2 block">
              <BirusButton
                block
                :class="
                  card.dark
                    ? 'bg-[#2484D6] hover:bg-[#196BB5] text-white border-0 rounded-xl h-11 font-semibold gap-2'
                    : 'bg-[#0D3B66] hover:bg-[#072642] text-white border-0 rounded-xl h-11 font-semibold gap-2'
                "
              >
                {{ card.ctaLabel }}
                <ArrowRight class="w-4 h-4" />
              </BirusButton>
            </RouterLink>
          </div>
        </BirusCard>
      </div>
    </div>
  </section>
</template>
