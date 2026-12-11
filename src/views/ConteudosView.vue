<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCopyButton,
  BirusDialog,
  BirusEmptyState,
  BirusInput,
  BirusSeparator,
} from 'birus-ui'
import { ArrowRight, Clock, Download, Mail, Megaphone, Search } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData'

const route = useRoute()

const searchQuery = ref('')
const activeCategory = ref('all')
const activeArticle = ref(null)
const isArticleDialogOpen = ref(false)

watch(
  () => route.hash,
  (hash) => {
    if (hash === '#imprensa') {
      activeCategory.value = 'imprensa'
    } else if (hash === '#blog' || hash === '#categorias') {
      activeCategory.value = 'all'
    }
  },
  { immediate: true }
)

const filterOptions = [
  { id: 'all', label: 'Todos', accent: '#0D3B66' },
  ...BLOG_CATEGORIES.map((c) => ({ id: c.id, label: c.shortLabel, accent: c.accent })),
  { id: 'imprensa', label: 'Imprensa & Matérias', accent: '#2484D6' },
]

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return BLOG_POSTS.filter((post) => {
    const matchesCat = activeCategory.value === 'all' || post.categoryId === activeCategory.value
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.categoryLabel.toLowerCase().includes(q)
    return matchesCat && matchesSearch
  })
})

function openArticle(post) {
  activeArticle.value = post
  isArticleDialogOpen.value = true
}
</script>

<template>
  <PageShell
    section-key="conteudos"
    badge="Blog & Imprensa"
    title="Blog CSM Saúde"
    subtitle="Artigos baseados em evidências distribuídos em seis categorias editoriais, além de matérias, notas oficiais e press kit para imprensa."
    cta-label="Contato com a equipe editorial"
    cta-to="/fale-conosco"
    hide-sub-nav
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 pt-4 pb-10 md:pt-12 md:pb-12 space-y-8">
      <!-- Barra de busca e filtros (6 categorias + Imprensa) -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="opt in filterOptions"
            :key="opt.id"
            type="button"
            :class="[
              'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
              activeCategory === opt.id
                ? 'bg-[#0D3B66] text-white border-[#0D3B66]'
                : 'bg-[#F6F9FC] text-[#52657A] border-[#E2EAF2] hover:bg-[#EAF2F8] hover:text-[#0D3B66]',
            ]"
            @click="activeCategory = opt.id"
          >
            <span
              v-if="opt.id !== 'all'"
              class="w-2 h-2 rounded-full shrink-0"
              :style="{ backgroundColor: activeCategory === opt.id ? '#7CC8FF' : opt.accent }"
            ></span>
            {{ opt.label }}
          </button>
        </div>

        <div class="w-full lg:w-72 shrink-0">
          <BirusInput v-model="searchQuery" placeholder="Buscar artigos ou matérias..." clearable size="sm">
            <template #left>
              <Search class="w-3.5 h-3.5 text-[#52657A]" />
            </template>
          </BirusInput>
        </div>
      </div>

      <!-- Grid de Artigos e Matérias de Imprensa -->
      <div v-if="filteredPosts.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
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
              <BirusBadge
                :class="
                  post.categoryId === 'imprensa'
                    ? 'absolute top-3 left-3 bg-[#072642] text-white border-0 text-[11px] font-semibold'
                    : 'absolute top-3 left-3 bg-white/95 text-[#072642] border-0 text-[11px] font-semibold'
                "
              >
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
              <span>Ler conteúdo completo</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </BirusCard>
      </div>

      <BirusEmptyState
        v-else
        title="Nenhum conteúdo encontrado"
        description="Tente limpar o filtro de categoria ou buscar por outro termo."
        variant="dashed"
      >
        <template #actions>
          <BirusButton
            size="sm"
            class="bg-[#0D3B66] text-white rounded-full"
            @click="
              searchQuery = '';
              activeCategory = 'all'
            "
          >
            Ver todos os conteúdos
          </BirusButton>
        </template>
      </BirusEmptyState>

      <!-- Faixa Compacta de Assessoria de Imprensa & Kit de Marca -->
      <div class="rounded-3xl bg-[#F6F9FC] border border-[#E2EAF2] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="flex items-start gap-4">
          <div class="w-11 h-11 rounded-2xl bg-[#072642] text-[#7CC8FF] flex items-center justify-center shrink-0">
            <Megaphone class="w-5 h-5" />
          </div>
          <div class="space-y-1">
            <p class="text-xs font-bold uppercase tracking-wider text-[#2484D6]">Assessoria de Imprensa</p>
            <h3 class="text-lg font-bold text-[#072642]">Atendimento à mídia e kit de marca oficial</h3>
            <p class="text-xs sm:text-sm text-[#52657A]">
              Porta-voz técnico: Dr. Elias Fernando Miziara (CRM/BA 48.159) • contato@csmsaude.com.br
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
          <BirusCopyButton
            value="contato@csmsaude.com.br"
            label="Copiar e-mail"
            copied-label="Copiado"
            variant="button"
            class="h-9 px-3.5 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-xl"
          />
          <a href="/images/logo-csm-saude.svg" download="logo-csm-saude.svg">
            <BirusButton variant="outline" size="sm" class="bg-white rounded-xl border-[#CBD8E6] text-[#0D3B66] gap-1.5 h-9">
              <Download class="w-3.5 h-3.5" />
              Logo SVG
            </BirusButton>
          </a>
        </div>
      </div>
    </div>

    <!-- Modal Leitor de Artigo / Matéria -->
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
          <BirusCopyButton
            value="https://csmsaude.med.br/conteudos"
            label="Copiar link"
            copied-label="Copiado"
            variant="button"
            class="h-7 px-3 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-lg shrink-0"
          />
        </div>
        <div class="csm-prose">
          <p v-for="para in activeArticle.content" :key="para">{{ para }}</p>
        </div>
      </div>
    </BirusDialog>
  </PageShell>
</template>
