<script setup>
import { BirusAvatar, BirusBadge, BirusButton, BirusCard, BirusCopyButton, BirusHeading, BirusText } from 'birus-ui'
import { Download, Mail, Megaphone } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const releases = [
  {
    date: 'Novembro 2026',
    badge: 'Governança de IA',
    title: 'CSM Saúde consolida Comissão de IA e Atendimento Médico Online (AMO) alinhada à Resolução CFM nº 2.454/2026',
    summary:
      'Estrutura médica dedicada garante supervisão humana integral em fluxos de triagem digital e transparência para pacientes e gestores públicos.',
  },
  {
    date: 'Outubro 2026',
    badge: 'Indicadores',
    title: 'Plataforma O Bom Doutor registra 99,2% de resolutividade no primeiro contato e 98,8% de estabilidade técnica',
    summary:
      'Monitoramento contínuo da jornada assistencial confirma alta adesão nos programas Atendimento Clínico, Corpo Saudável e Mente Saudável.',
  },
  {
    date: 'Setembro 2026',
    badge: 'Saúde Corporativa',
    title: 'Empresas adotam Programa Mente Saudável para adequação ética à NR-1 com sigilo médico absoluto',
    summary:
      'Modelo entrega relatórios populacionais agregados sem exposição de dados clínicos individuais dos colaboradores.',
  },
]
</script>

<template>
  <PageShell section-key="conteudos" badge="Conteúdos • Sala de Imprensa" title="Imprensa"
    subtitle="Notas oficiais, kit de marca, dados institucionais e contato direto para jornalistas e veículos de comunicação."
    cta-label="Enviar pauta para a assessoria" cta-to="/fale-conosco">
    <div class="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-12">
      <!-- Contato & Press Kit -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <BirusCard padding="none" class="lg:col-span-6 rounded-3xl bg-[#072642] text-white border-0">
          <div class="p-7 space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center text-[#7CC8FF]">
                <Megaphone class="w-5 h-5" />
              </div>
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Assessoria de Imprensa</p>
                <h2 class="text-xl font-bold text-white">Atendimento à mídia e pautas</h2>
              </div>
            </div>

            <div
              class="flex items-center justify-between gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3">
              <span class="text-sm font-medium flex items-center gap-2">
                <Mail class="w-4 h-4 text-[#7CC8FF]" />
                contato@csmsaude.med.br
              </span>
              <BirusCopyButton value="contato@csmsaude.med.br" label="Copiar" copied-label="Copiado" variant="button"
                class="h-7 px-3 text-xs bg-white/15 hover:bg-white/25 text-white border border-white/20 rounded-lg shrink-0" />
            </div>

            <div class="flex items-center gap-3 pt-2">
              <BirusAvatar name="Elias Fernando Miziara" size="md" class="bg-[#2484D6] text-white" />
              <div>
                <p class="text-sm font-bold text-white">Dr. Elias Fernando Miziara</p>
                <p class="text-xs text-white/75">Porta-voz Técnico Médico — CRM/BA 48.159</p>
              </div>
            </div>
          </div>
        </BirusCard>

        <BirusCard padding="none" class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-[#F6F9FC]">
          <div class="p-7 space-y-5">
            <div>
              <BirusBadge variant="secondary" class="bg-white border-[#CBD8E6] text-[#0D3B66] text-xs">
                Kit de Identidade Visual
              </BirusBadge>
              <h2 class="text-xl font-bold text-[#072642] mt-2">Logotipos oficiais CSM Saúde</h2>
              <p class="text-sm text-[#52657A] mt-1">
                Arquivos vetoriais em SVG para uso editorial e jornalístico.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="rounded-2xl bg-white border border-[#E2EAF2] p-4 flex flex-col justify-between gap-4">
                <img src="/images/logo-csm-saude.svg" alt="Logo CSM Saúde"
                  class="h-9 w-auto object-contain object-left" />
                <a href="/images/logo-csm-saude.svg" download="logo-csm-saude.svg">
                  <BirusButton variant="outline" size="sm" block
                    class="rounded-xl border-[#CBD8E6] text-[#0D3B66] gap-1.5">
                    <Download class="w-3.5 h-3.5" />
                    Versão principal (SVG)
                  </BirusButton>
                </a>
              </div>

              <div class="rounded-2xl bg-[#072642] border border-[#072642] p-4 flex flex-col justify-between gap-4">
                <img src="/images/logo-csm-saude-branco.svg" alt="Logo CSM Saúde Branco"
                  class="h-9 w-auto object-contain object-left" />
                <a href="/images/logo-csm-saude-branco.svg" download="logo-csm-saude-branco.svg">
                  <BirusButton size="sm" block
                    class="rounded-xl bg-[#2484D6] hover:bg-[#196BB5] text-white border-0 gap-1.5">
                    <Download class="w-3.5 h-3.5" />
                    Versão branca (SVG)
                  </BirusButton>
                </a>
              </div>
            </div>
          </div>
        </BirusCard>
      </div>

      <!-- Comunicados -->
      <section class="space-y-5">
        <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
          Comunicados e notas institucionais
        </BirusHeading>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BirusCard v-for="rel in releases" :key="rel.title" accent-top padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-white">
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-medium text-[#52657A]">{{ rel.date }}</span>
                <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-[11px]">
                  {{ rel.badge }}
                </BirusBadge>
              </div>
              <h3 class="font-bold text-base text-[#072642] leading-snug">{{ rel.title }}</h3>
              <BirusText class="text-sm text-[#52657A] leading-relaxed">{{ rel.summary }}</BirusText>
            </div>
          </BirusCard>
        </div>
      </section>
    </div>
  </PageShell>
</template>
