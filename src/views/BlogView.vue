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
  BirusHeading,
  BirusInput,
  BirusSeparator,
  BirusText,
} from 'birus-ui'
import { ArrowRight, Clock, Search } from '@lucide/vue'
import PageShell from '@/components/PageShell.vue'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData'

const route = useRoute()

const searchQuery = ref('')
const activeCategory = ref('all')
const activeArticle = ref(null)
const isArticleDialogOpen = ref(false)

const isCategoriesPage = computed(() => route.path === '/conteudos/categorias')

watch(
  () => route.query,
  (q) => {
    if (typeof q.categoria === 'string' && q.categoria) {
      activeCategory.value = q.categoria
    }
    if (typeof q.artigo === 'string' && q.artigo) {
      const found = BLOG_POSTS.find((p) => p.id === q.artigo)
      if (found) openArticle(found)
    }
  },
  { immediate: true }
)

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

function selectCategory(catId) {
  activeCategory.value = activeCategory.value === catId ? 'all' : catId
}
</script>

<template>
  <PageShell
    section-key="conteudos"
    :badge="isCategoriesPage ? 'Conteúdos • Seis Categorias Editoriais' : 'Conteúdos • Blog CSM Saúde'"
    :title="isCategoriesPage ? 'Seis categorias editoriais' : 'Blog CSM Saúde'"
    :subtitle="
      isCategoriesPage
        ? 'Navegue pelos seis eixos temáticos que guiam nossa produção científica, clínica e institucional.'
        : 'Artigos técnicos, guias preventivos e análises sobre telessaúde, atenção primária, NR-1 e inteligência artificial médica.'
    "
    cta-label="Contato com a equipe editorial"
    cta-to="/fale-conosco"
  >
    <div class="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-12">
      <!-- Hub Visual das Seis Categorias -->
      <section class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-[#072642]">
              {{ isCategoriesPage ? 'Explore as 6 categorias oficiais' : 'Filtrar por categoria' }}
            </h2>
            <p class="text-xs sm:text-sm text-[#52657A]">
              Clique em uma categoria para filtrar os artigos publicados abaixo.
            </p>
          </div>

          <BirusButton
            v-if="activeCategory !== 'all'"
            variant="ghost"
            size="sm"
            class="text-[#2484D6]"
            @click="activeCategory = 'all'"
          >
            Limpar filtro (ver todos)
          </BirusButton>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            v-for="cat in BLOG_CATEGORIES"
            :key="cat.id"
            type="button"
            :class="[
              'text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3',
              activeCategory === cat.id
                ? 'bg-[#072642] text-white border-[#072642] shadow-lg'
                : 'bg-[#F6F9FC] hover:bg-white text-[#072642] border-[#E2EAF2] hover:border-[#2484D6]',
            ]"
            @click="selectCategory(cat.id)"
          >
            <div class="flex items-center justify-between gap-2">
              <span
                class="w-3 h-3 rounded-full shrink-0"
                :style="{ backgroundColor: activeCategory === cat.id ? '#7CC8FF' : cat.accent }"
              ></span>
              <BirusBadge
                :class="
                  activeCategory === cat.id
                    ? 'bg-white/15 text-white border-0 text-[11px]'
                    : 'bg-white text-[#52657A] border-[#E2EAF2] text-[11px]'
                "
              >
                {{ cat.articleCount }} {{ cat.articleCount === 1 ? 'artigo' : 'artigos' }}
              </BirusBadge>
            </div>
            <div>
              <p class="font-bold text-base">{{ cat.label }}</p>
              <p
                class="text-xs mt-1 leading-relaxed"
                :class="activeCategory === cat.id ? 'text-white/80' : 'text-[#52657A]'"
              >
                {{ cat.description }}
              </p>
            </div>
          </button>
        </div>
      </section>

      <!-- Barra de Busca -->
      <div class="max-w-md">
        <BirusInput
          v-model="searchQuery"
          placeholder="Buscar artigos por palavra-chave..."
          clearable
        >
          <template #left>
            <Search class="w-4 h-4 text-[#52657A]" />
          </template>
        </BirusInput>
      </div>

      <!-- Lista de Artigos -->
      <div v-if="filteredPosts.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="post in filteredPosts"
          :key="post.id"
          variant="interactive"
          padding="none"
          class="group rounded-3xl overflow-hidden border-[#E2EAF2] bg-white hover:shadow-xl transition-all flex flex-col h-full cursor-pointer"
          @click="openArticle(post)"
        >
          <template #media>
            <div class="relative h-48 overflow-hidden">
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

          <div class="p-6 flex flex-col justify-between gap-4 flex-1">
            <div class="space-y-2.5">
              <div class="flex items-center gap-2 text-[11px] text-[#52657A]">
                <span>{{ post.date }}</span>
                <span>•</span>
                <span class="inline-flex items-center gap-1">
                  <Clock class="w-3 h-3" />
                  {{ post.readTime }}
                </span>
              </div>

              <BirusHeading as="h3" class="text-lg font-bold text-[#072642] leading-snug group-hover:text-[#2484D6] transition-colors">
                {{ post.title }}
              </BirusHeading>
              <BirusText class="text-sm text-[#52657A] line-clamp-3 leading-relaxed">
                {{ post.excerpt }}
              </BirusText>
            </div>

            <div class="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-bold text-[#0D3B66]">
              <span>Ler artigo</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </BirusCard>
      </div>

      <BirusEmptyState
        v-else
        title="Nenhum artigo encontrado"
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
            Mostrar todos os artigos
          </BirusButton>
        </template>
      </BirusEmptyState>
    </div>

    <!-- Modal Leitor de Artigo -->
    <BirusDialog
      v-model="isArticleDialogOpen"
      :title="activeArticle?.title || ''"
      :description="activeArticle ? `${activeArticle.categoryLabel} • ${activeArticle.readTime}` : ''"
      size="xl"
      class="bg-white rounded-3xl border-[#E2EAF2]"
    >
      <div v-if="activeArticle" class="space-y-5 pt-2">
        <div class="rounded-2xl overflow-hidden h-56 sm:h-64">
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
            :value="`https://csmsaude.med.br/conteudos/blog?artigo=${activeArticle.id}`"
            label="Copiar link"
            copied-label="Copiado"
            variant="button"
            class="h-7 px-3 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-lg shrink-0"
          />
        </div>

        <div class="csm-prose">
          <p v-for="para in activeArticle.content" :key="para">{{ para }}</p>
        </div>

        <BirusSeparator />

        <div class="flex flex-wrap gap-2">
          <BirusBadge
            v-for="tag in activeArticle.tags"
            :key="tag"
            variant="secondary"
            class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-xs"
          >
            #{{ tag }}
          </BirusBadge>
        </div>
      </div>
    </BirusDialog>
  </PageShell>
</template>
