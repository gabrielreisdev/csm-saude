<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { BirusAlert, BirusBadge, BirusButton, BirusCard, BirusSeparator } from 'birus-ui'
import { Download, ExternalLink, FileText, ShieldCheck } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const route = useRoute()

const isConsentPage = computed(() => route.path === '/termo-de-consentimento')
</script>

<template>
  <PageShell
    :badge="isConsentPage ? 'Documentação Legal • Telemedicina' : 'Documentação Legal • Plataforma'"
    :title="isConsentPage ? 'Termo de consentimento' : 'Termos de uso'"
    :subtitle="
      isConsentPage
        ? 'Termo de ciência e consentimento específico para atendimento médico por telemedicina e tratamento assistencial.'
        : 'Regras e condições gerais de utilização do site, do aplicativo O Bom Doutor e da Plataforma de Atendimento da CSM Saúde.'
    "
    cta-label="Ouvidoria e Dados Pessoais (DPO)"
    cta-to="/#fale-conosco-ouvidoria"
    hide-sub-nav
  >
    <div class="max-w-5xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-10">
      <!-- Card do PDF Oficial -->
      <BirusCard padding="none" class="rounded-3xl bg-[#F6F9FC] border-[#E2EAF2]">
        <div class="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl bg-[#0D3B66] text-white flex items-center justify-center shrink-0">
              <FileText class="w-6 h-6" />
            </div>
            <div class="space-y-1">
              <BirusBadge variant="secondary" class="bg-white border-[#CBD8E6] text-[#0D3B66] text-xs">
                Documento Oficial (PDF)
              </BirusBadge>
              <h2 class="text-lg sm:text-xl font-bold text-[#072642]">
                CSM Saúde — Termo de Consentimento e Condições de Uso
              </h2>
              <p class="text-sm text-[#52657A]">
                Versão oficial registrada pela CSM Saúde e Tecnologia S/A (CNPJ 59.209.792/0001-51).
              </p>
            </div>
          </div>

          <div class="flex flex-wrap gap-2.5 shrink-0">
            <a
              href="/docs/CSMSaude-TermodeConsentimento_VFS.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BirusButton class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full px-5 border-0 gap-2">
                <ExternalLink class="w-4 h-4" />
                Abrir PDF
              </BirusButton>
            </a>
            <a
              href="/docs/CSMSaude-TermodeConsentimento_VFS.pdf"
              download="CSMSaude-TermodeConsentimento.pdf"
            >
              <BirusButton variant="outline" class="bg-white border-[#CBD8E6] text-[#0D3B66] rounded-full px-5 gap-2">
                <Download class="w-4 h-4" />
                Baixar
              </BirusButton>
            </a>
          </div>
        </div>
      </BirusCard>

      <div v-if="isConsentPage" class="csm-prose">
        <h2>1. Objeto do Termo de Consentimento Livre e Esclarecido</h2>
        <p>
          Este documento estabelece a ciência e autorização específica do paciente ou responsável legal para realização de consultas médicas a distância (telemedicina), em estrita observância à Lei nº 14.510/2022 e à Resolução CFM nº 2.314/2022.
        </p>

        <h2>2. Limitações inerentes à teleconsulta</h2>
        <p>
          Na modalidade a distância, o médico realiza a avaliação clínica sem exame físico presencial imediato. Caso o profissional avalie que a condição exige avaliação presencial complementar, poderá interromper a teleconsulta e encaminhar o paciente para atendimento presencial.
        </p>

        <h2>3. Não gravação e sigilo médico</h2>
        <p>
          Como regra, o áudio e o vídeo das teleconsultas não são gravados. A transmissão é criptografada e o conteúdo clínico anotado em prontuário eletrônico permanece protegido pelo sigilo médico permanente e conservado por 20 anos.
        </p>

        <h2>4. Inteligência Artificial como apoio (Res. CFM nº 2.454/2026)</h2>
        <p>
          O paciente é informado sempre que ferramentas de inteligência artificial apoiarem a triagem ou organização de dados, podendo recusar esse apoio e solicitar atendimento exclusivamente humano sem qualquer prejuízo.
        </p>
      </div>

      <div v-else class="csm-prose">
        <h2>1. Aceitação e Responsabilidade Institucional</h2>
        <p>
          Os presentes Termos de Uso regulam o acesso ao site institucional da <strong>CSM Saúde e Tecnologia S/A</strong> (CNPJ nº 59.209.792/0001-51, registro CREMEB nº 18.366) e à Plataforma de Atendimento e aplicativo <strong>O Bom Doutor</strong>, desenvolvidos e mantidos pela operadora <strong>CSM Tecnologia e Gestão S/A</strong> (CNPJ nº 55.196.025/0001-02).
        </p>

        <h2>2. Finalidade Assistencial e Limite de Urgências</h2>
        <p>
          Os serviços destinam-se ao acompanhamento ambulatorial eletivo e preventivo por meio dos programas Atendimento Clínico, Corpo Saudável e Mente Saudável. A plataforma <strong>não se destina a urgências e emergências</strong>; em risco iminente, procure serviço de pronto atendimento ou ligue 192 (SAMU).
        </p>

        <h2>3. Cadastro, Veracidade e Responsáveis Legais</h2>
        <p>
          O usuário compromete-se a fornecer dados verdadeiros e manter suas credenciais de acesso pessoais e intransferíveis. O cadastro de menores de 18 anos ou pessoas incapazes deve ser efetuado pelo responsável legal.
        </p>

        <h2>4. Propriedade Intelectual e Privacidade</h2>
        <p>
          Marcas, logotipos, interfaces e conteúdos editoriais pertencem ao Grupo CSM. O tratamento de dados pessoais e sensíveis segue integralmente nossa Política de Privacidade e a LGPD.
        </p>
      </div>

      <BirusSeparator />

      <BirusAlert
        variant="info"
        title="Consulte também os demais documentos legais"
        description="Acesse a Política de Privacidade completa ou entre em contato com o DPO (dpo@csmtec.com.br) para esclarecimentos."
      />

      <div class="flex flex-wrap gap-3">
        <RouterLink to="/politica-de-privacidade">
          <BirusButton variant="outline" class="rounded-full border-[#CBD8E6] text-[#0D3B66] gap-2">
            <ShieldCheck class="w-4 h-4" />
            Política de Privacidade
          </BirusButton>
        </RouterLink>
        <RouterLink :to="isConsentPage ? '/termos-de-uso' : '/termo-de-consentimento'">
          <BirusButton variant="ghost" class="rounded-full text-[#2484D6]">
            {{ isConsentPage ? 'Ler Termos de uso' : 'Ler Termo de consentimento' }}
          </BirusButton>
        </RouterLink>
      </div>
    </div>
  </PageShell>
</template>
