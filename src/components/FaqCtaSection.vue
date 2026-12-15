<script setup>
import { RouterLink } from 'vue-router'
import {
  BirusAccordion,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusHeading,
  BirusText,
} from 'birus-ui'
import { Mail, Smartphone, ShieldCheck, ArrowRight } from '@lucide/vue'

const faqItems = [
  {
    id: 'faq-1',
    title: 'Como funciona o AMO (Atendimento Médico Online) na CSM Saúde?',
    subtitle: 'Regulamentação CFM nº 2.314/2022 e prescrições digitais válidas em todo o Brasil',
    content:
      'O atendimento segue rigorosamente a Resolução CFM nº 2.314/2022. Você realiza uma triagem digital rápida (em menos de 10 minutos), tem seus dados clínicos organizados no Prontuário Unificado e é atendido por médicos habilitados em ambiente criptografado.',
  },
  {
    id: 'faq-2',
    title: 'Qual é o papel da Inteligência Artificial no meu atendimento?',
    subtitle: 'Apoio à triagem e organização clínica — nunca substitui o médico',
    content:
      'Utilizamos IA exclusivamente como ferramenta de apoio sob supervisão da Comissão de IA e Atendimento Médico Online (AMO) (Res. CFM nº 2.454/2026). Toda decisão de diagnóstico, prescrição e conduta é tomada exclusivamente pelo médico responsável.',
  },
  {
    id: 'faq-3',
    title: 'Empresas e gestão pública podem contratar os programas?',
    subtitle: 'Conformidade NR-1, integração ao SUS e relatórios anonimizados',
    content:
      'Sim. Possuímos modelos estruturados para secretarias de saúde (atenção primária e rede) e empresas (saúde do trabalhador e NR-1), sempre preservando o sigilo médico individual e entregando relatórios populacionais anonimizados.',
  },
  {
    id: 'faq-4',
    title: 'Meus dados médicos e prontuário estão protegidos pela LGPD?',
    subtitle: 'Criptografia, controle de privilégios e guarda legal de 20 anos',
    content:
      'Sim. Todos os registros clínicos estão sob sigilo médico permanente, criptografia em trânsito e repouso e trilha de auditoria nominal, atendendo integralmente à LGPD (Lei nº 13.709/2018).',
  },
]
</script>

<template>
  <section id="faq" class="bg-[#F6F9FC] py-16 md:py-22 border-t border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-16" data-reveal="up">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <BirusBadge variant="secondary" class="bg-white text-[#0D3B66] border border-[#CBD8E6] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Perguntas Frequentes
          </BirusBadge>

          <BirusHeading
            as="h2"
            weight="bold"
            accent-line
            class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight"
          >
            Transparência e segurança em cada detalhe
          </BirusHeading>

          <BirusText class="text-[#52657A] text-base leading-relaxed">
            Respostas objetivas sobre teleconsulta, inteligência artificial responsável, programas empresariais, SUS e proteção de dados.
          </BirusText>

          <div class="flex flex-wrap gap-3">
            <RouterLink to="/para-voce/perguntas-frequentes">
              <BirusButton variant="outline" size="sm" class="rounded-full bg-white border-[#CBD8E6] text-[#0D3B66] gap-1.5">
                Ver todas as perguntas
                <ArrowRight class="w-3.5 h-3.5" />
              </BirusButton>
            </RouterLink>
            <RouterLink to="/para-voce/suporte-ao-aplicativo">
              <BirusButton variant="ghost" size="sm" class="rounded-full text-[#2484D6] hover:bg-[#EAF2F8] gap-1.5">
                <Smartphone class="w-4 h-4" />
                Suporte O Bom Doutor
              </BirusButton>
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-7">
          <BirusAccordion
            :items="faqItems"
            variant="separated"
            default-open="faq-1"
            class="space-y-3"
          />
        </div>
      </div>

      <!-- Banner CTA Final -->
      <BirusCard
        padding="none"
        class="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#2484D6] text-white border-0 shadow-2xl"
      >
        <div class="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-3xl"></div>

        <div class="relative z-10 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="space-y-4 max-w-2xl">
            <BirusBadge dot variant="info" class="bg-white/15 text-white border-white/25 text-xs">
              Pronto para começar?
            </BirusBadge>
            <BirusHeading as="h2" weight="bold" class="text-white text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Fale com nossa equipe e escolha o caminho ideal para você ou sua instituição
            </BirusHeading>
            <BirusText class="text-white/85 text-base leading-relaxed">
              Atendimento para pacientes, soluções NR-1 para empresas e programas para a rede pública.
            </BirusText>
          </div>

          <div class="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <RouterLink to="/fale-conosco">
              <BirusButton
                size="lg"
                class="w-full bg-white hover:bg-[#F6F9FC] text-[#072642] font-bold rounded-full px-7 h-12 border-0 shadow-lg gap-2"
              >
                <Mail class="w-4.5 h-4.5 text-[#2484D6]" />
                Fale conosco
              </BirusButton>
            </RouterLink>

            <RouterLink to="/politica-de-privacidade" class="inline-flex justify-center">
              <BirusButton
                variant="ghost"
                size="sm"
                class="text-white/85 hover:text-white hover:bg-white/10 rounded-full gap-1.5"
              >
                <ShieldCheck class="w-4 h-4" />
                Governança &amp; LGPD
              </BirusButton>
            </RouterLink>
          </div>
        </div>
      </BirusCard>
    </div>
  </section>
</template>
