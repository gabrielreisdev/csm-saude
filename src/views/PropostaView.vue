<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCheckbox,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusSlider,
  BirusText,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import { CheckCircle2, Send } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const route = useRoute()
const { toast } = useToast()

const isPublicMode = computed(() => route.path.includes('para-gestao-publica'))
const sectionKey = computed(() => (isPublicMode.value ? 'gestao-publica' : 'empresas'))

const vidas = ref(isPublicMode.value ? 10000 : 500)
const isSubmitting = ref(false)

const selectedPrograms = reactive({
  pac: true,
  pcs: true,
  pms: true,
  obd: true,
})

const form = reactive({
  organization: '',
  contactName: '',
  role: '',
  email: '',
  phone: '',
  model: isPublicMode.value ? 'licitacao' : 'corporativo',
  notes: '',
})

const modelOptions = computed(() =>
  isPublicMode.value
    ? [
        { value: 'licitacao', label: 'Licitação / Pregão Eletrônico (Lei 14.133)' },
        { value: 'piloto', label: 'Projeto Piloto Municipal (30–90 dias)' },
        { value: 'consorcio', label: 'Consórcio Intermunicipal de Saúde' },
      ]
    : [
        { value: 'corporativo', label: 'Benefício Corporativo Integrado (PAC + PCS + PMS)' },
        { value: 'nr1', label: 'Programa Saúde Mental & Conformidade NR-1' },
        { value: 'piloto-b2b', label: 'Piloto para Unidade ou Filial' },
      ]
)

const activeProgramsList = computed(() => {
  const list = []
  if (selectedPrograms.pac) list.push('Atendimento Clínico (PAC)')
  if (selectedPrograms.pcs) list.push('Corpo Saudável (PCS)')
  if (selectedPrograms.pms) list.push('Mente Saudável (PMS)')
  if (selectedPrograms.obd) list.push('Plataforma O Bom Doutor')
  return list
})

function submitProposal() {
  if (!form.organization.trim() || !form.contactName.trim() || !form.email.trim()) {
    toast({
      title: 'Preencha os campos obrigatórios',
      description: 'Informe a instituição/empresa, responsável e e-mail corporativo.',
      variant: 'destructive',
    })
    return
  }

  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    toast({
      title: 'Proposta solicitada com sucesso!',
      description: 'Nossa equipe técnica enviará o dimensionamento personalizado em até 1 dia útil.',
      variant: 'success',
    })
    form.organization = ''
    form.contactName = ''
    form.role = ''
    form.email = ''
    form.phone = ''
    form.notes = ''
  }, 700)
}
</script>

<template>
  <PageShell
    :section-key="sectionKey"
    :badge="isPublicMode ? 'Para Gestão Pública • Proposta Técnica' : 'Para Empresas • Proposta B2B'"
    title="Solicite uma proposta"
    :subtitle="
      isPublicMode
        ? 'Dimensione a implantação da CSM Saúde e da plataforma O Bom Doutor para a população do seu município ou consórcio.'
        : 'Monte um desenho sob medida de saúde do trabalhador, saúde mental (NR-1) e programas preventivos para seus colaboradores.'
    "
    :dark-hero="isPublicMode"
    cta-label="Falar diretamente no Fale Conosco"
    cta-to="/fale-conosco"
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Formulário Consultivo -->
        <BirusCard padding="none" class="lg:col-span-8 rounded-3xl border-[#E2EAF2] bg-white shadow-md">
          <form class="p-6 sm:p-8 space-y-6" @submit.prevent="submitProposal">
            <div class="space-y-1">
              <BirusHeading as="h2" class="text-2xl font-extrabold text-[#072642]">
                Configuração do escopo estimado
              </BirusHeading>
              <BirusText class="text-sm text-[#52657A]">
                Ajuste o volume de pessoas cobertas e selecione os módulos desejados.
              </BirusText>
            </div>

            <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-5 space-y-3">
              <BirusSlider
                v-model="vidas"
                :min="isPublicMode ? 1000 : 50"
                :max="isPublicMode ? 100000 : 10000"
                :step="isPublicMode ? 1000 : 50"
                :label="isPublicMode ? 'População / Cidadãos estimados' : 'Número estimado de colaboradores'"
                value-suffix=" vidas"
              />
            </div>

            <div class="space-y-3">
              <p class="text-sm font-semibold text-[#072642]">Programas e módulos incluídos</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="rounded-2xl border border-[#E2EAF2] p-4">
                  <BirusCheckbox v-model="selectedPrograms.pac" label="Atendimento Clínico (PAC)" />
                </div>
                <div class="rounded-2xl border border-[#E2EAF2] p-4">
                  <BirusCheckbox v-model="selectedPrograms.pcs" label="Corpo Saudável (PCS)" />
                </div>
                <div class="rounded-2xl border border-[#E2EAF2] p-4">
                  <BirusCheckbox v-model="selectedPrograms.pms" label="Mente Saudável (PMS / NR-1)" />
                </div>
                <div class="rounded-2xl border border-[#E2EAF2] p-4">
                  <BirusCheckbox v-model="selectedPrograms.obd" label="App O Bom Doutor + Painel" />
                </div>
              </div>
            </div>

            <BirusSeparator />

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <BirusInput
                v-model="form.organization"
                :label="isPublicMode ? 'Município / Secretaria / Órgão' : 'Nome da Empresa'"
                :placeholder="isPublicMode ? 'Ex: Secretaria Municipal de Saúde' : 'Ex: Grupo Empresarial'"
                required
              />
              <BirusSelect
                v-model="form.model"
                label="Modelo de contratação pretendido"
                :options="modelOptions"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <BirusInput v-model="form.contactName" label="Nome do responsável" placeholder="Seu nome completo" required />
              <BirusInput v-model="form.role" label="Cargo / Função" placeholder="Ex: Secretário(a) / Gerente de RH" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <BirusInput v-model="form.email" type="email" label="E-mail institucional" placeholder="nome@instituicao.gov.br" required />
              <BirusInput v-model="form.phone" type="tel" label="Telefone / WhatsApp" placeholder="(71) 99999-9999" />
            </div>

            <BirusTextarea
              v-model="form.notes"
              label="Observações ou necessidades específicas"
              :rows="3"
              placeholder="Conte sobre seu cronograma, unidades envolvidas ou metas de saúde."
            />

            <BirusButton
              type="submit"
              block
              size="lg"
              :loading="isSubmitting"
              class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full h-12 font-semibold border-0 gap-2"
            >
              <Send class="w-4 h-4" />
              Enviar solicitação de proposta
            </BirusButton>
          </form>
        </BirusCard>

        <!-- Resumo Dinâmico Lateral -->
        <BirusCard padding="none" class="lg:col-span-4 rounded-3xl bg-[#072642] text-white border-0 lg:sticky lg:top-32 shadow-xl">
          <div class="p-6 sm:p-7 space-y-5">
            <BirusBadge class="bg-white/15 text-[#BAE1FF] border-0 text-xs">
              Resumo do Dimensionamento
            </BirusBadge>

            <div>
              <p class="text-xs text-white/70">Cobertura estimada</p>
              <p class="text-3xl font-extrabold text-white mt-0.5">
                {{ vidas.toLocaleString('pt-BR') }} vidas
              </p>
            </div>

            <BirusSeparator class="bg-white/15" />

            <div class="space-y-2.5">
              <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Escopo selecionado</p>
              <ul class="space-y-2">
                <li
                  v-for="prog in activeProgramsList"
                  :key="prog"
                  class="flex items-center gap-2 text-sm text-white/90"
                >
                  <CheckCircle2 class="w-4 h-4 text-[#7CC8FF] shrink-0" />
                  <span>{{ prog }}</span>
                </li>
              </ul>
            </div>

            <BirusSeparator class="bg-white/15" />

            <div class="space-y-1.5 text-xs text-white/75 leading-relaxed">
              <p>• Relatórios populacionais agregados e anonimizados (LGPD)</p>
              <p>• Estabilidade operacional de 98,8% e triagem &lt; 10 min</p>
              <p>• Direção Técnica Médica ativa (CREMEB 18.366)</p>
            </div>
          </div>
        </BirusCard>
      </div>
    </div>
  </PageShell>
</template>
