<script setup>
import { computed, ref } from 'vue'
import {
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCopyButton,
  BirusDialog,
  BirusHeading,
  BirusInput,
  BirusSeparator,
  BirusTabs,
  BirusText,
} from 'birus-ui'
import { ArrowRight, Clock, Download, Mail, Megaphone, Search } from '@lucide/vue'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData'
import { activeTabs } from '@/composables/useSiteNavigation'

const tabs = [
  { value: 'blog', label: 'Blog' },
  { value: 'categorias', label: 'Seis categorias' },
  { value: 'imprensa', label: 'Imprensa' },
]

const searchQuery = ref('')
const activeArticle = ref(null)
const isArticleDialogOpen = ref(false)

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const cat = activeTabs['conteudos-categoria']
  return BLOG_POSTS.filter((post) => {
    const matchesCat = cat === 'all' || post.categoryId === cat
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.categoryLabel.toLowerCase().includes(q)
    return matchesCat && matchesSearch
  }).slice(0, cat === 'all' && !q ? 6 : 9)
})

function openArticle(post) {
  activeArticle.value = post
  isArticleDialogOpen.value = true
}

function chooseCategoryAndOpenBlog(catId) {
  activeTabs['conteudos-categoria'] = catId
  activeTabs.conteudos = 'blog'
}

const pressReleases = [
  {
    date: 'Novembro 2026',
    badge: 'Governança de IA',
    title: 'CSM Saúde consolida Comissão de IA e Atendimento Médico Online (AMO) alinhada à Resolução CFM nº 2.454/2026',
    summary: 'Supervisão médica integral garante transparência e segurança clínica aos pacientes.',
  },
  {
    date: 'Outubro 2026',
    badge: 'O Bom Doutor',
    title: 'Plataforma registra 99,2% de resolutividade no primeiro contato e 98,8% de estabilidade técnica',
    summary: 'Monitoramento contínuo comprova alta adesão nos três programas integrados.',
  },
  {
    date: 'Setembro 2026',
    badge: 'NR-1 & Empresas',
    title: 'Programa Mente Saudável apoia empresas na gestão psicossocial NR-1 com sigilo absoluto',
    summary: 'Indicadores populacionais anonimizados preservam integralmente a privacidade do trabalhador.',
  },
]
</script>

<template>
  <section id="conteudos" class="py-16 md:py-22 bg-white border-b border-[#E2EAF2]">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <!-- Header alinhado -->
      <div class="space-y-4">
        <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Conteúdos
        </BirusBadge>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-start">
          <div class="lg:col-span-6">
            <BirusHeading as="h2" weight="bold" class="text-[#072642] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
              Blog, seis categorias editoriais e sala de imprensa
            </BirusHeading>
          </div>
          <div class="lg:col-span-6">
            <BirusText class="text-base sm:text-lg text-[#52657A] leading-relaxed">
              Publicações técnicas sobre atenção primária, saúde corporativa NR-1, saúde mental, tecnologia clínica e governança em saúde.
            </BirusText>
          </div>
        </div>
      </div>

      <!-- Abas dos 3 itens de Conteúdos -->
      <div class="overflow-x-auto pb-1">
        <BirusTabs v-model="activeTabs.conteudos" :tabs="tabs" variant="pills" />
      </div>

      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <!-- 1. Blog -->
        <div v-if="activeTabs.conteudos === 'blog'" key="blog" class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                :class="[
                  'px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                  activeTabs['conteudos-categoria'] === 'all'
                    ? 'bg-[#0D3B66] text-white border-[#0D3B66]'
                    : 'bg-[#F6F9FC] text-[#52657A] border-[#E2EAF2] hover:text-[#0D3B66]',
                ]"
                @click="activeTabs['conteudos-categoria'] = 'all'"
              >
                Todas
              </button>
              <button
                v-for="cat in BLOG_CATEGORIES"
                :key="cat.id"
                type="button"
                :class="[
                  'px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                  activeTabs['conteudos-categoria'] === cat.id
                    ? 'bg-[#0D3B66] text-white border-[#0D3B66]'
                    : 'bg-[#F6F9FC] text-[#52657A] border-[#E2EAF2] hover:text-[#0D3B66]',
                ]"
                @click="activeTabs['conteudos-categoria'] = cat.id"
              >
                {{ cat.shortLabel }}
              </button>
            </div>

            <div class="w-full md:w-64 shrink-0">
              <BirusInput v-model="searchQuery" placeholder="Buscar artigo..." clearable size="sm">
                <template #left>
                  <Search class="w-3.5 h-3.5 text-[#52657A]" />
                </template>
              </BirusInput>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <BirusCard
              v-for="post in filteredPosts"
              :key="post.id"
              variant="interactive"
              padding="none"
              class="group rounded-3xl overflow-hidden border-[#E2EAF2] bg-white hover:shadow-xl transition-all flex flex-col h-full cursor-pointer [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
              @click="openArticle(post)"
            >
              <template #media>
                <div class="relative h-44 overflow-hidden">
                  <img
                    :src="post.image"
                    :alt="post.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <BirusBadge class="absolute top-3 left-3 bg-white/95 text-[#072642] border-0 text-[11px] font-semibold">
                    {{ post.categoryLabel }}
                  </BirusBadge>
                </div>
              </template>

              <div class="p-6 flex flex-col gap-3 flex-1">
                <div class="flex items-center gap-2 text-[11px] text-[#52657A]">
                  <span>{{ post.date }}</span>
                  <span>•</span>
                  <span class="inline-flex items-center gap-1">
                    <Clock class="w-3 h-3" />
                    {{ post.readTime }}
                  </span>
                </div>

                <h3 class="text-base sm:text-lg font-bold text-[#072642] leading-snug group-hover:text-[#2484D6] transition-colors">
                  {{ post.title }}
                </h3>
                <p class="text-sm text-[#52657A] line-clamp-3 leading-relaxed">
                  {{ post.excerpt }}
                </p>

                <div class="mt-auto pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-bold text-[#0D3B66]">
                  <span>Ler artigo</span>
                  <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </BirusCard>
          </div>
        </div>

        <!-- 2. Seis categorias -->
        <div
          v-else-if="activeTabs.conteudos === 'categorias'"
          key="categorias"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
        >
          <button
            v-for="cat in BLOG_CATEGORIES"
            :key="cat.id"
            type="button"
            class="text-left rounded-3xl p-6 border border-[#E2EAF2] bg-[#F6F9FC] hover:bg-white hover:border-[#2484D6] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4"
            @click="chooseCategoryAndOpenBlog(cat.id)"
          >
            <div class="flex items-center justify-between">
              <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: cat.accent }"></span>
              <BirusBadge variant="secondary" class="bg-white border-[#CBD8E6] text-[#0D3B66] text-xs">
                {{ cat.articleCount }} {{ cat.articleCount === 1 ? 'artigo' : 'artigos' }}
              </BirusBadge>
            </div>
            <div class="space-y-1.5">
              <h3 class="text-lg font-bold text-[#072642]">{{ cat.label }}</h3>
              <p class="text-sm text-[#52657A] leading-relaxed">{{ cat.description }}</p>
            </div>
            <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#2484D6]">
              Ver artigos da categoria
              <ArrowRight class="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <!-- 3. Imprensa -->
        <div v-else-if="activeTabs.conteudos === 'imprensa'" key="imprensa" class="space-y-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <BirusCard padding="none" class="lg:col-span-6 rounded-3xl bg-[#072642] text-white border-0">
              <div class="p-7 space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[#7CC8FF]">
                    <Megaphone class="w-5 h-5" />
                  </div>
                  <div>
                    <p class="text-xs font-bold uppercase tracking-wider text-[#7CC8FF]">Assessoria de Imprensa</p>
                    <h3 class="text-lg font-bold text-white">Contato direto para mídia</h3>
                  </div>
                </div>

                <div class="flex items-center justify-between gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3">
                  <span class="text-sm font-medium flex items-center gap-2">
                    <Mail class="w-4 h-4 text-[#7CC8FF]" />
                    contato@csmsaude.com.br
                  </span>
                  <BirusCopyButton
                    value="contato@csmsaude.com.br"
                    label="Copiar"
                    copied-label="Copiado"
                    variant="button"
                    class="h-7 px-3 text-xs bg-white/15 hover:bg-white/25 text-white border border-white/20 rounded-lg shrink-0"
                  />
                </div>

                <div class="flex items-center gap-3">
                  <BirusAvatar name="Elias Fernando Miziara" size="sm" class="bg-[#2484D6] text-white" />
                  <div>
                    <p class="text-sm font-bold text-white">Dr. Elias Fernando Miziara</p>
                    <p class="text-xs text-white/75">Porta-voz Técnico Médico — CRM/BA 48.159</p>
                  </div>
                </div>
              </div>
            </BirusCard>

            <BirusCard padding="none" class="lg:col-span-6 rounded-3xl border-[#E2EAF2] bg-[#F6F9FC]">
              <div class="p-7 space-y-4">
                <h3 class="text-lg font-bold text-[#072642]">Kit de marca oficial</h3>
                <p class="text-sm text-[#52657A]">Baixe os logotipos vetoriais da CSM Saúde para publicações editoriais.</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="/images/logo-csm-saude.svg" download="logo-csm-saude.svg">
                    <BirusButton variant="outline" block class="bg-white rounded-xl border-[#CBD8E6] text-[#0D3B66] gap-2">
                      <Download class="w-4 h-4" />
                      Logo principal (SVG)
                    </BirusButton>
                  </a>
                  <a href="/images/logo-csm-saude-branco.svg" download="logo-csm-saude-branco.svg">
                    <BirusButton block class="bg-[#072642] hover:bg-[#0D3B66] text-white rounded-xl border-0 gap-2">
                      <Download class="w-4 h-4" />
                      Logo branco (SVG)
                    </BirusButton>
                  </a>
                </div>
              </div>
            </BirusCard>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <BirusCard v-for="rel in pressReleases" :key="rel.title" accent-top padding="none" class="rounded-2xl border-[#E2EAF2] bg-white">
              <div class="p-6 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs text-[#52657A]">{{ rel.date }}</span>
                  <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-[11px]">{{ rel.badge }}</BirusBadge>
                </div>
                <h4 class="font-bold text-sm sm:text-base text-[#072642] leading-snug">{{ rel.title }}</h4>
                <p class="text-xs sm:text-sm text-[#52657A] leading-relaxed">{{ rel.summary }}</p>
              </div>
            </BirusCard>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Leitor de Artigo em Modal -->
    <BirusDialog
      v-model="isArticleDialogOpen"
      :title="activeArticle?.title || ''"
      :description="activeArticle ? `${activeArticle.categoryLabel} • ${activeArticle.readTime}` : ''"
      size="xl"
      class="bg-white rounded-3xl border-[#E2EAF2]"
    >
      <div v-if="activeArticle" class="space-y-5 pt-2">
        <div class="rounded-2xl overflow-hidden h-52 sm:h-60">
          <img :src="activeArticle.image" :alt="activeArticle.title" class="w-full h-full object-cover" />
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 bg-[#F6F9FC] rounded-2xl p-4 border border-[#E2EAF2]">
          <div class="flex items-center gap-3">
            <BirusAvatar :name="activeArticle.author" size="sm" class="bg-[#0D3B66] text-white" />
            <div>
              <p class="text-sm font-bold text-[#072642]">{{ activeArticle.author }}</p>
              <p class="text-xs text-[#52657A]">{{ activeArticle.authorRole }} • {{ activeArticle.date }}</p>
            </div>
          </div>
          <BirusBadge variant="secondary" class="bg-white border-[#CBD8E6] text-[#0D3B66] text-xs">
            {{ activeArticle.categoryLabel }}
          </BirusBadge>
        </div>
        <div class="csm-prose">
          <p v-for="para in activeArticle.content" :key="para">{{ para }}</p>
        </div>
        <BirusSeparator />
        <div class="flex flex-wrap gap-2">
          <BirusBadge v-for="tag in activeArticle.tags" :key="tag" variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs">
            #{{ tag }}
          </BirusBadge>
        </div>
      </div>
    </BirusDialog>
  </section>
</template>
