<script setup>
import { ref } from 'vue'
import { BirusAvatar, BirusBadge, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { Play, Quote, Star, Video } from '@lucide/vue'

const activeVideoId = ref(null)

const videos = [
  {
    id: 'video-1',
    title: 'Atendimento rápido e humanizado no dia a dia',
    author: 'Mariana Costa',
    role: 'Paciente • Atendimento Clínico',
    duration: '01:45',
    program: 'Atendimento Clínico',
    summary: 'Como o AMO (Atendimento Médico Online) resolveu uma demanda urgente em menos de 15 minutos, com receita digital na hora.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'video-2',
    title: 'Redução de filas na rede municipal de saúde',
    author: 'Dr. Ricardo Mendes',
    role: 'Gestor de Saúde Pública',
    duration: '02:30',
    program: 'Gestão Pública',
    summary: 'Resultados práticos da integração da plataforma O Bom Doutor nas unidades básicas de atendimento.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'video-3',
    title: 'Cuidado contínuo com a saúde mental da equipe',
    author: 'Fernanda Oliveira',
    role: 'Gerente de RH • Empresa Parceira',
    duration: '02:10',
    program: 'Mente Saudável',
    summary: 'O impacto do acompanhamento psicológico regular no bem-estar e na redução do absenteísmo.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

const testimonials = [
  {
    quote:
      'Fui atendida em poucos minutos pelo aplicativo. O médico foi extremamente atencioso, tirou todas as minhas dúvidas e já saí com a prescrição digital.',
    author: 'Camila Ferreira',
    role: 'Paciente • Plataforma O Bom Doutor',
    program: 'Atendimento Clínico',
    rating: 5,
  },
  {
    quote:
      'O programa Mente Saudável transformou a forma como nossa empresa cuida dos colaboradores. A adesão foi imediata e os feedbacks internos são excelentes.',
    author: 'Lucas Almeida',
    role: 'Diretor de Pessoas',
    program: 'Mente Saudável',
    rating: 5,
  },
  {
    quote:
      'Conseguimos ampliar a resolutividade da atenção primária sem sobrecarregar as unidades presenciais. A equipe da CSM Saúde acompanhou cada etapa.',
    author: 'Dra. Patrícia Souza',
    role: 'Secretária Municipal de Saúde',
    program: 'Gestão Pública',
    rating: 5,
  },
  {
    quote:
      'Ter acompanhamento nutricional e orientação física pelo Corpo Saudável me ajudou a criar uma rotina possível, sem cobranças irreais.',
    author: 'Rafael Nogueira',
    role: 'Paciente • Corpo Saudável',
    program: 'Corpo Saudável',
    rating: 5,
  },
  {
    quote:
      'A estabilidade da plataforma durante as consultas é impressionante. Mesmo em regiões com internet limitada, o atendimento acontece sem travamentos.',
    author: 'Dr. Henrique Lima',
    role: 'Médico de Família',
    program: 'O Bom Doutor',
    rating: 5,
  },
  {
    quote:
      'O suporte ao paciente faz toda a diferença. Minha mãe precisou de ajuda para acessar a consulta e foi orientada com muita paciência.',
    author: 'Juliana Martins',
    role: 'Familiar de Paciente',
    program: 'Atendimento Clínico',
    rating: 5,
  },
]
</script>

<template>
  <section id="feedbacks" class="py-10 md:py-12 bg-[#F6F9FC] border-y border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-9" data-reveal="up">
      <!-- Cabeçalho principal -->
      <div class="flex flex-col items-start gap-3 max-w-2xl">
        <BirusBadge variant="secondary" class="bg-[#E8F4FD] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Feedbacks & Depoimentos
        </BirusBadge>
        <BirusHeading as="h2" weight="bold" class="text-[#072642] text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
          Histórias reais de quem confia na CSM Saúde
        </BirusHeading>
        <BirusText class="text-sm sm:text-base text-[#52657A] leading-relaxed">
          Depoimentos em vídeo e texto de pacientes, profissionais de saúde, empresas e gestores públicos.
        </BirusText>
      </div>

      <!-- Depoimentos em vídeo -->
      <div class="space-y-5">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge class="bg-white text-[#0D3B66] border border-[#D4E4F4] text-xs">
            <Video class="w-3.5 h-3.5 mr-1.5 inline" />
            Depoimentos em vídeo
          </BirusBadge>
          <BirusHeading as="h3" class="text-lg sm:text-xl font-bold text-[#072642]">
            Assista quem vivencia o cuidado na prática
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <BirusCard
            v-for="video in videos"
            :key="video.id"
            padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-white overflow-hidden flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
          >
            <div class="relative aspect-video bg-gradient-to-br from-[#072642] via-[#0D3B66] to-[#196BB5]">
              <iframe
                v-if="activeVideoId === video.id"
                :src="`${video.videoUrl}?autoplay=1`"
                :title="video.title"
                class="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              />
              <button
                v-else
                type="button"
                class="w-full h-full flex flex-col items-center justify-center gap-3 text-white group cursor-pointer"
                @click="activeVideoId = video.id"
              >
                <span class="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#2484D6] transition-all">
                  <Play class="w-6 h-6 fill-current ml-0.5" />
                </span>
                <span class="text-xs font-medium text-white/90">Assistir depoimento</span>
                <span class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/50 text-[11px] font-medium text-white">
                  {{ video.duration }}
                </span>
              </button>
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between gap-4">
              <div class="flex flex-col items-start gap-2">
                <BirusBadge class="bg-[#F0F7FC] text-[#0D3B66] border-0 text-[11px]">
                  {{ video.program }}
                </BirusBadge>
                <h4 class="text-base font-bold text-[#072642] leading-snug">
                  {{ video.title }}
                </h4>
                <p class="text-xs text-[#52657A] leading-relaxed">
                  {{ video.summary }}
                </p>
              </div>

              <div class="mt-auto pt-3 border-t border-[#EDF2F7] flex items-center gap-3">
                <BirusAvatar :name="video.author" size="sm" class="bg-[#E8F4FD] text-[#0D3B66]" />
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-[#072642] truncate">{{ video.author }}</p>
                  <p class="text-[11px] text-[#52657A] truncate">{{ video.role }}</p>
                </div>
              </div>
            </div>
          </BirusCard>
        </div>
      </div>

      <!-- Depoimentos em texto -->
      <div class="space-y-5">
        <div class="flex flex-col items-start gap-2">
          <BirusBadge class="bg-white text-[#0D3B66] border border-[#D4E4F4] text-xs">
            <Quote class="w-3.5 h-3.5 mr-1.5 inline" />
            Depoimentos em texto
          </BirusBadge>
          <BirusHeading as="h3" class="text-lg sm:text-xl font-bold text-[#072642]">
            O que dizem pacientes e parceiros
          </BirusHeading>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <BirusCard
            v-for="(item, idx) in testimonials"
            :key="idx"
            padding="none"
            class="rounded-2xl border-[#E2EAF2] bg-white flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
          >
            <div class="p-6 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-0.5 text-[#F59E0B]">
                    <Star v-for="n in item.rating" :key="n" class="w-3.5 h-3.5 fill-current" />
                  </div>
                  <BirusBadge class="bg-[#F6F9FC] text-[#0D3B66] border-[#E2EAF2] text-[11px]">
                    {{ item.program }}
                  </BirusBadge>
                </div>
                <p class="text-sm text-[#334155] leading-relaxed">
                  “{{ item.quote }}”
                </p>
              </div>

              <div class="mt-auto pt-3 border-t border-[#EDF2F7] flex items-center gap-3">
                <BirusAvatar :name="item.author" size="sm" class="bg-[#E8F4FD] text-[#0D3B66]" />
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-[#072642] truncate">{{ item.author }}</p>
                  <p class="text-[11px] text-[#52657A] truncate">{{ item.role }}</p>
                </div>
              </div>
            </div>
          </BirusCard>
        </div>
      </div>
    </div>
  </section>
</template>
