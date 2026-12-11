<script setup>
import { computed, ref } from 'vue'
import { BirusAccordion, BirusButton, BirusEmptyState, BirusInput, BirusTabs } from 'birus-ui'
import { Search } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'

const searchQuery = ref('')
const activeTab = ref('todos')

const tabs = [
  { value: 'todos', label: 'Todos' },
  { value: 'teleconsulta', label: 'Teleconsulta' },
  { value: 'app', label: 'App O Bom Doutor' },
  { value: 'programas', label: 'Programas' },
  { value: 'empresas-sus', label: 'Empresas & SUS' },
  { value: 'lgpd', label: 'Privacidade & LGPD' },
]

const allFaqs = [
  {
    id: 'q1',
    topic: 'teleconsulta',
    title: 'Como funciona o atendimento por telemedicina na CSM Saúde?',
    subtitle: 'Resolução CFM nº 2.314/2022',
    content:
      'O atendimento a distância observa a Resolução CFM nº 2.314/2022. Você realiza uma triagem rápida (menos de 10 minutos), manifesta consentimento específico registrado em prontuário e conversa por vídeo criptografado com o médico.',
  },
  {
    id: 'q2',
    topic: 'teleconsulta',
    title: 'Receitas e atestados emitidos online têm validade?',
    subtitle: 'Lei nº 14.063/2020',
    content:
      'Sim. Todas as prescrições, atestados e solicitações de exames são emitidos em meio eletrônico com assinatura digital qualificada do médico, com validade em farmácias e empregadores em todo o Brasil.',
  },
  {
    id: 'q3',
    topic: 'teleconsulta',
    title: 'Posso usar a plataforma em casos de urgência ou emergência?',
    subtitle: 'Limitação importante',
    content:
      'Não. A plataforma não se destina a urgências e emergências médicas. Em situações graves, procure imediatamente um pronto-atendimento ou ligue 192 (SAMU).',
  },
  {
    id: 'q4',
    topic: 'app',
    title: 'Como baixar e acessar o aplicativo O Bom Doutor?',
    subtitle: 'Disponível para iOS e Android',
    content:
      'O aplicativo O Bom Doutor está disponível nas lojas oficiais para iOS e Android. Caso tenha dificuldade no primeiro acesso ou recuperação de senha, acesse nossa página de Suporte ao Aplicativo.',
  },
  {
    id: 'q5',
    topic: 'app',
    title: 'Qual é o papel da Inteligência Artificial no aplicativo?',
    subtitle: 'Resolução CFM nº 2.454/2026',
    content:
      'A IA auxilia exclusivamente na triagem inicial, orientação de agendamento e organização de informações para o médico. Ela não emite diagnósticos nem prescrições, e você pode recusar o uso de IA e optar pelo fluxo 100% humano.',
  },
  {
    id: 'q6',
    topic: 'programas',
    title: 'Qual a diferença entre Atendimento Clínico, Corpo Saudável e Mente Saudável?',
    subtitle: 'Os 3 programas integrados da CSM Saúde',
    content:
      'O Atendimento Clínico foca em consultas, prevenção e diagnóstico precoce; o Corpo Saudável atua no controle de peso, hábitos físicos e doenças crônicas; e o Mente Saudável oferece acolhimento e estratégias para equilíbrio emocional.',
  },
  {
    id: 'q7',
    topic: 'empresas-sus',
    title: 'Em programas empresariais, a empresa vê meu prontuário?',
    subtitle: 'Sigilo médico inviolável + NR-1',
    content:
      'Nunca. A empresa contratante não tem acesso a prontuários, diagnósticos, resultados de exames ou conteúdo de consultas. Ela recebe apenas relatórios populacionais agregados e anonimizados (com mínimo de 20 participantes).',
  },
  {
    id: 'q8',
    topic: 'empresas-sus',
    title: 'Como funciona o atendimento pelo SUS?',
    subtitle: 'Integração com Cartão Nacional de Saúde (CNS)',
    content:
      'Nos atendimentos pelo Sistema Único de Saúde, o Cartão Nacional de Saúde (CNS) é obrigatório e os registros de produção assistencial e notificações compulsórias seguem as normas sanitárias oficiais.',
  },
  {
    id: 'q9',
    topic: 'lgpd',
    title: 'Por quanto tempo meu prontuário fica armazenado e quem é o DPO?',
    subtitle: 'Guarda legal de 20 anos • LGPD',
    content:
      'Por determinação legal, o prontuário eletrônico deve ser conservado por 20 anos contados do último registro. Nosso Encarregado de Proteção de Dados (DPO) é Lucas Souza de Azevedo, acessível pelo e-mail dpo@csmtec.com.br ou em Fale Conosco > Ouvidoria e dados pessoais.',
  },
]

const filteredFaqs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return allFaqs.filter((item) => {
    const matchesTab = activeTab.value === 'todos' || item.topic === activeTab.value
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q)
    return matchesTab && matchesSearch
  })
})
</script>

<template>
  <PageShell
    section-key="voce"
    badge="Para Você • Base de Conhecimento"
    title="Perguntas frequentes"
    subtitle="Encontre respostas claras sobre teleconsulta, aplicativo O Bom Doutor, programas de saúde, NR-1, SUS e LGPD."
    cta-label="Não encontrou? Fale conosco"
    cta-to="/fale-conosco"
  >
    <div class="max-w-5xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-8">
      <div class="flex flex-col gap-5">
        <BirusInput
          v-model="searchQuery"
          placeholder="Pesquisar dúvida (ex: receita, NR-1, LGPD, SUS, aplicativo...)"
          clearable
        >
          <template #left>
            <Search class="w-4 h-4 text-[#52657A]" />
          </template>
        </BirusInput>

        <div class="overflow-x-auto pb-1">
          <BirusTabs v-model="activeTab" :tabs="tabs" variant="pills" />
        </div>
      </div>

      <BirusAccordion
        v-if="filteredFaqs.length"
        :items="filteredFaqs"
        variant="separated"
        default-open="q1"
        class="space-y-3"
      />

      <BirusEmptyState
        v-else
        title="Nenhuma dúvida correspondente encontrada"
        description="Limpe os filtros ou envie sua pergunta diretamente para nossa equipe."
        variant="dashed"
      >
        <template #actions>
          <BirusButton
            size="sm"
            class="bg-[#0D3B66] text-white rounded-full"
            @click="
              searchQuery = '';
              activeTab = 'todos'
            "
          >
            Ver todas as perguntas
          </BirusButton>
        </template>
      </BirusEmptyState>
    </div>
  </PageShell>
</template>
