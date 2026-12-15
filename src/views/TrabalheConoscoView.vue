<script setup>
import { reactive, ref } from 'vue'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusFileUpload,
  BirusHeading,
  BirusInput,
  BirusSelect,
  useToast,
} from 'birus-ui'
import { MapPin } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const { toast } = useToast()

const careerAreas = [
  {
    id: 'medicina',
    title: 'Corpo Clínico & AMO (Atendimento Médico Online)',
    sub: 'Médicos Generalistas e Especialistas • Remoto / Salvador-BA',
    desc: 'Atuação em triagem avançada, Atendimento Clínico, Corpo Saudável e acompanhamento longitudinal.',
  },
  {
    id: 'saude-mental',
    title: 'Programa Mente Saudável',
    sub: 'Psicólogos e Psiquiatras • Remoto / Híbrido',
    desc: 'Acolhimento emocional em programas individuais e corporativos alinhados à NR-1.',
  },
  {
    id: 'tecnologia',
    title: 'Engenharia, Produto & IA Clínica',
    sub: 'Vue 3, Backend, Dados & QA • Híbrido / Salvador-BA',
    desc: 'Evolução da plataforma O Bom Doutor e interoperabilidade em saúde (CNS/SUS).',
  },
]

const careerFiles = ref([])
const careerForm = reactive({
  area: 'medicina',
  name: '',
  email: '',
  linkedin: '',
})
const careerSubmitting = ref(false)
const careerAreaOptions = [
  { value: 'medicina', label: 'Corpo Clínico & AMO (Atendimento Médico Online)' },
  { value: 'saude-mental', label: 'Programa Mente Saudável (Psicologia / Psiquiatria)' },
  { value: 'tecnologia', label: 'Engenharia, Produto & IA Clínica' },
  { value: 'operacoes', label: 'Operações, Qualidade & Sucesso do Cliente' },
]

function submitCareerForm() {
  if (!careerForm.name.trim() || !careerForm.email.trim()) {
    toast({
      title: 'Campos obrigatórios',
      description: 'Informe seu nome e e-mail para enviar sua candidatura.',
      variant: 'destructive',
    })
    return
  }
  careerSubmitting.value = true
  setTimeout(() => {
    careerSubmitting.value = false
    toast({
      title: 'Candidatura registrada!',
      description: 'Obrigado pelo interesse na CSM Saúde. Nossa equipe analisará seu perfil.',
      variant: 'success',
    })
    careerForm.name = ''
    careerForm.email = ''
    careerForm.linkedin = ''
    careerFiles.value = []
  }, 600)
}
</script>

<template>
  <PageShell
    section-key="trabalhe-conosco"
    badge="Carreiras"
    title="Trabalhe conosco"
    subtitle="Construa o futuro da saúde digital ao lado de médicos, psicólogos, cientistas de dados e engenheiros comprometidos com impacto humano."
    cta-label="Fale conosco"
    cta-to="/fale-conosco"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <section id="areas" data-scroll-offset class="space-y-8">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            Oportunidades
          </BirusBadge>
          <BirusHeading as="h2" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Áreas de atuação
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 space-y-4">
            <div
              v-for="area in careerAreas"
              :key="area.id"
              :class="[
                'rounded-2xl p-5 border transition-all cursor-pointer',
                careerForm.area === area.id ? 'border-[#2484D6] bg-[#F6F9FC]' : 'border-[#E2EAF2] bg-white',
              ]"
              @click="careerForm.area = area.id"
            >
              <h3 class="font-bold text-base text-[#072642]">{{ area.title }}</h3>
              <p class="text-xs font-semibold text-[#2484D6] mt-0.5">{{ area.sub }}</p>
              <p class="text-sm text-[#52657A] mt-2 leading-relaxed">{{ area.desc }}</p>
            </div>
          </div>

          <BirusCard
            id="formulario"
            data-scroll-offset
            padding="none"
            class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-white shadow-sm"
          >
            <form class="p-6 space-y-4" @submit.prevent="submitCareerForm">
              <div class="space-y-1">
                <h3 class="text-lg font-bold text-[#072642]">Envie seu currículo</h3>
                <p class="text-xs text-[#52657A] flex items-center gap-1.5">
                  <MapPin class="w-3.5 h-3.5 text-[#2484D6]" />
                  Salvador/BA e oportunidades remotas
                </p>
              </div>
              <BirusSelect v-model="careerForm.area" label="Área de interesse" :options="careerAreaOptions" />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <BirusInput v-model="careerForm.name" label="Nome completo" placeholder="Seu nome" required />
                <BirusInput v-model="careerForm.email" type="email" label="E-mail" placeholder="email@exemplo.com" required />
              </div>
              <BirusInput v-model="careerForm.linkedin" label="LinkedIn ou Lattes" placeholder="https://linkedin.com/in/..." />
              <BirusFileUpload
                v-model="careerFiles"
                accept=".pdf,.doc,.docx"
                :multiple="false"
                :max-size-mb="5"
                label="Currículo (PDF até 5MB)"
                hint="Arraste ou clique para anexar"
              />
              <BirusButton
                type="submit"
                block
                :loading="careerSubmitting"
                class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full border-0"
              >
                Enviar candidatura
              </BirusButton>
            </form>
          </BirusCard>
        </div>
      </section>
    </div>
  </PageShell>
</template>
