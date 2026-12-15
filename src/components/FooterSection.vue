<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { BirusBadge, BirusCopyButton, BirusHeading, BirusSeparator, BirusText } from 'birus-ui'
import { Mail, Building, MapPin, ShieldCheck, ArrowUpRight } from '@lucide/vue'
import { NAV_SECTIONS } from '@/data/navigation'
import { navigateToSection } from '@/composables/useSiteNavigation'
import { useCookiesModal } from '@/composables/useCookiesModal'

const router = useRouter()
const { openCookiePreferences } = useCookiesModal()

const colQuemSomos = NAV_SECTIONS.find((s) => s.key === 'quem-somos')?.items || []
const colProgramas = NAV_SECTIONS.find((s) => s.key === 'programas')?.items || []
const colGestao = NAV_SECTIONS.find((s) => s.key === 'para-gestao-publica')?.items || []
const colEmpresas = NAV_SECTIONS.find((s) => s.key === 'para-empresas')?.items || []
const colVoce = NAV_SECTIONS.find((s) => s.key === 'para-voce')?.items || []
const colConteudos = NAV_SECTIONS.find((s) => s.key === 'conteudos')?.items || []
</script>

<template>
  <footer id="footer" class="bg-[#072642] text-white relative z-20 border-t border-white/10">
    <div class="max-w-7xl mx-auto px-5 py-14 md:px-10 lg:py-16">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8">
        <!-- Marca & Dados Legais -->
        <article class="lg:col-span-4 flex flex-col justify-between gap-6">
          <div class="space-y-4">
            <button type="button" class="inline-block cursor-pointer" @click="navigateToSection(router, 'inicio')">
              <img
                src="/images/logo-csm-saude-branco.svg"
                alt="CSM Saúde"
                width="126"
                height="40"
                class="h-9 w-auto"
              />
            </button>

            <BirusText class="max-w-sm text-white/80 text-sm leading-relaxed">
              Saúde inteligente, humanizada e contínua. Conectando medicina, inteligência de dados e acolhimento para pacientes, empresas e gestão pública.
            </BirusText>

            <div class="flex flex-wrap gap-2">
              <BirusBadge class="bg-white/10 text-white/90 border-white/15 text-[11px] font-normal">
                CREMEB nº 18.366
              </BirusBadge>
              <BirusBadge class="bg-white/10 text-white/90 border-white/15 text-[11px] font-normal">
                CNPJ 59.209.792/0001-51
              </BirusBadge>
            </div>
          </div>

          <div class="space-y-3 text-xs text-white/80">
            <div class="flex items-center justify-between gap-2 rounded-xl bg-white/6 border border-white/10 px-3 py-2 max-w-sm">
              <a href="mailto:contato@csmsaude.com.br" class="flex items-center gap-2 hover:text-white truncate">
                <Mail class="w-4 h-4 text-[#7CC8FF] shrink-0" />
                <span class="truncate">contato@csmsaude.com.br</span>
              </a>
              <BirusCopyButton
                value="contato@csmsaude.com.br"
                label="Copiar"
                copied-label="Copiado"
                variant="button"
                class="h-7 px-2.5 text-[11px] bg-white/12 hover:bg-white/22 text-white border border-white/20 rounded-lg shrink-0"
              />
            </div>

            <p class="flex items-start gap-2">
              <Building class="w-4 h-4 text-[#7CC8FF] shrink-0 mt-0.5" />
              <span>CSM Saúde e Tecnologia S/A — Edifício Empresarial Alto do Parque</span>
            </p>

            <a
              class="flex items-start gap-2 text-white/70 hover:text-white transition-colors leading-relaxed"
              href="https://maps.app.goo.gl/3C3x2fahH1vGvBHw8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin class="w-4 h-4 text-[#7CC8FF] shrink-0 mt-0.5" />
              <span>
                Rua Professor Leopoldo Amaral 366, Pavimento 1001, Salas 09 e 10, Pituba, Salvador-BA, CEP 41.830-494
              </span>
            </a>
          </div>
        </article>

        <!-- Quem Somos -->
        <article class="lg:col-span-2 space-y-3.5">
          <BirusHeading as="h3" class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">
            Quem somos
          </BirusHeading>
          <ul class="flex flex-col gap-2 text-xs">
            <li v-for="item in colQuemSomos" :key="item.slug">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'quem-somos', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
          </ul>
        </article>

        <!-- Programas -->
        <article class="lg:col-span-2 space-y-3.5">
          <BirusHeading as="h3" class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">
            Programas
          </BirusHeading>
          <ul class="flex flex-col gap-2 text-xs">
            <li v-for="item in colProgramas" :key="item.slug">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'programas', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
          </ul>
        </article>

        <!-- Públicos (Gestão Pública + Empresas + Para Você) -->
        <article class="lg:col-span-2 space-y-3.5">
          <BirusHeading as="h3" class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">
            Públicos
          </BirusHeading>
          <ul class="flex flex-col gap-2 text-xs">
            <li v-for="item in colGestao.slice(0, 2)" :key="`gp-${item.slug}`">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'para-gestao-publica', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
            <li v-for="item in colEmpresas.slice(0, 2)" :key="`emp-${item.slug}`">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'para-empresas', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
            <li v-for="item in colVoce.slice(0, 3)" :key="`vc-${item.slug}`">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'para-voce', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
          </ul>
        </article>

        <!-- Conteúdos & Fale Conosco -->
        <article class="lg:col-span-2 space-y-3.5">
          <BirusHeading as="h3" class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">
            Conteúdos &amp; Contato
          </BirusHeading>
          <ul class="flex flex-col gap-2 text-xs">
            <li v-for="item in colConteudos" :key="item.slug">
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'conteudos', item.slug)"
              >
                {{ item.label }}
              </button>
            </li>
            <li class="pt-1">
              <button
                type="button"
                class="inline-flex items-center gap-1 text-[#7CC8FF] hover:text-white font-semibold transition-colors cursor-pointer"
                @click="navigateToSection(router, 'fale-conosco')"
              >
                Fale conosco
                <ArrowUpRight class="w-3.5 h-3.5" />
              </button>
            </li>
            <li>
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'trabalhe-conosco')"
              >
                Trabalhe conosco
              </button>
            </li>
            <li>
              <button
                type="button"
                class="text-left text-white/75 hover:text-white transition-colors cursor-pointer"
                @click="navigateToSection(router, 'ouvidoria')"
              >
                Ouvidoria e dados pessoais
              </button>
            </li>
          </ul>
        </article>
      </div>

      <div class="mt-12">
        <BirusSeparator class="bg-white/10" />
      </div>

      <!-- Dados Legais & 4 Links Obrigatórios do Mapa -->
      <div class="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-white/70">
        <div class="space-y-1">
          <p>© 2025–2026 CSM Saúde e Tecnologia S/A. Todos os direitos reservados.</p>
          <p class="flex items-center gap-1.5 text-white/60">
            <ShieldCheck class="w-3.5 h-3.5 text-[#7CC8FF] shrink-0" />
            Direção Técnica Médica: Dr. Elias Fernando Miziara — CRM/BA nº 48.159 | DPO: Lucas Souza de Azevedo (dpo@csmtec.com.br)
          </p>
        </div>

        <nav aria-label="Links legais obrigatórios" class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <RouterLink
            to="/politica-de-privacidade"
            class="text-white/85 hover:text-white underline underline-offset-4 transition-colors"
          >
            Política de Privacidade
          </RouterLink>
          <RouterLink
            to="/termos-de-uso"
            class="text-white/85 hover:text-white underline underline-offset-4 transition-colors"
          >
            Termos de uso
          </RouterLink>
          <RouterLink
            to="/termo-de-consentimento"
            class="text-white/85 hover:text-white underline underline-offset-4 transition-colors"
          >
            Termo de consentimento
          </RouterLink>
          <button
            type="button"
            class="text-white/85 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            @click="openCookiePreferences"
          >
            Cookies
          </button>
        </nav>
      </div>
    </div>
  </footer>
</template>
