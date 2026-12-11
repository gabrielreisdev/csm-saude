<script setup>
import { RouterLink } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight, Building2, HeartHandshake, Landmark, Newspaper, ShieldCheck } from '@lucide/vue'
import HeroSection from '@/components/HeroSection.vue'
import ProgramasSection from '@/components/ProgramasSection.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()

const sitePages = [
  {
    icon: ShieldCheck,
    badge: 'Institucional',
    title: 'Quem somos',
    description: 'Nossa história, missão e valores, liderança, governança clínica, segurança LGPD, Grupo CSM e carreiras.',
    to: '/quem-somos',
    cta: 'Conhecer a CSM Saúde',
  },
  {
    icon: Landmark,
    badge: 'Setor Público & SUS',
    title: 'Para gestão pública',
    description: 'Atenção primária, programas para a rede, modelos de contratação, casos e pilotos municipais.',
    to: '/para-gestao-publica',
    cta: 'Explorar soluções públicas',
  },
  {
    icon: Building2,
    badge: 'Empresas & NR-1',
    title: 'Para empresas',
    description: 'Saúde do trabalhador, saúde mental e NR-1, programas para colaboradores com sigilo médico.',
    to: '/para-empresas',
    cta: 'Explorar soluções B2B',
  },
  {
    icon: HeartHandshake,
    badge: 'Paciente & Família',
    title: 'Para você',
    description: 'Como ser atendido, baixe o aplicativo O Bom Doutor, perguntas frequentes e suporte técnico.',
    to: '/para-voce',
    cta: 'Acessar área do paciente',
  },
  {
    icon: Newspaper,
    badge: 'Central Editorial',
    title: 'Conteúdos',
    description: 'Blog com artigos baseados em evidências, seis categorias temáticas e sala de imprensa.',
    to: '/conteudos',
    cta: 'Ler conteúdos e imprensa',
  },
]
</script>

<template>
  <main>
    <HeroSection />
    <ProgramasSection />

    <!-- Diretório limpo para as demais páginas do Mapa do Site -->
    <section class="py-16 md:py-22 bg-white">
      <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
        <div class="space-y-4">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Explore a CSM Saúde
          </BirusBadge>

          <div>
            <div class="">
              <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
                Uma estrutura completa para cada jornada de cuidado
              </BirusHeading>
            </div>
            <div class="mt-2">
              <BirusText class="text-base sm:text-lg text-[#52657A] leading-relaxed">
                Acesse diretamente a página dedicada ao seu perfil ou necessidade institucional.
              </BirusText>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <BirusCard
            v-for="item in sitePages"
            :key="item.to"
            accent-top
            padding="none"
            class="rounded-3xl border-[#E2EAF2] bg-[#F6F9FC] hover:bg-white hover:shadow-xl transition-all flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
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

              <RouterLink :to="item.to" class="mt-auto pt-3 border-t border-[#E2EAF2] block">
                <BirusButton variant="outline" size="sm" block class="bg-white rounded-full border-[#CBD8E6] text-[#0D3B66] justify-between">
                  <span>{{ item.cta }}</span>
                  <ArrowRight class="w-4 h-4" />
                </BirusButton>
              </RouterLink>
            </div>
          </BirusCard>

          <!-- Card 6: Fale conosco -->
          <BirusCard
            padding="none"
            class="rounded-3xl bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#13466D] text-white border-0 shadow-xl flex flex-col h-full [&>div]:flex-1 [&>div]:flex [&>div]:flex-col"
          >
            <div class="p-6 sm:p-7 flex flex-col gap-4 flex-1">
              <BirusBadge class="w-fit bg-white/15 text-[#BAE1FF] border-white/20 text-xs">
                Atendimento Direcionado
              </BirusBadge>
              <div class="space-y-2">
                <h3 class="text-xl font-bold text-white">Fale conosco</h3>
                <p class="text-sm text-white/80 leading-relaxed">
                  Escolha seu perfil, consulte nossos canais e horários, envie sua mensagem ou acione a Ouvidoria e canal LGPD.
                </p>
              </div>
              <RouterLink to="/fale-conosco" class="mt-auto pt-3 block">
                <BirusButton block class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full border-0 justify-between font-semibold">
                  <span>Ir para Fale conosco</span>
                  <ArrowRight class="w-4 h-4" />
                </BirusButton>
              </RouterLink>
            </div>
          </BirusCard>
        </div>
      </div>
    </section>
  </main>
</template>
