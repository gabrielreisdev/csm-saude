<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  BirusAvatar,
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusCopyButton,
  BirusEmptyState,
  BirusHeading,
  BirusSeparator,
  useToast,
} from 'birus-ui'
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag, Trash2 } from '@lucide/vue'
import { sanitizePostHtml, useBlogPosts } from '@/composables/useBlogPosts'

const route = useRoute()
const router = useRouter()
const { toast } = useToast()
const { allPosts, getPostById, isCustomPost, deleteCustomPost } = useBlogPosts()

const post = computed(() => getPostById(String(route.params.slug || '')))

const sanitizedHtml = computed(() =>
  post.value?.htmlContent ? sanitizePostHtml(post.value.htmlContent) : ''
)

const shareUrl = computed(() => {
  if (typeof window === 'undefined') return `https://csmsaude.med.br/conteudos/${route.params.slug}`
  return window.location.href
})

const relatedPosts = computed(() => {
  if (!post.value) return []
  const sameCategory = allPosts.value.filter(
    (p) => p.id !== post.value.id && p.categoryId === post.value.categoryId
  )
  const others = allPosts.value.filter(
    (p) => p.id !== post.value.id && p.categoryId !== post.value.categoryId
  )
  return [...sameCategory, ...others].slice(0, 3)
})

watch(
  post,
  (next) => {
    if (next?.title) {
      document.title = `${next.title} — Blog CSM Saúde`
    }
  },
  { immediate: true }
)

function handleDelete() {
  if (!post.value) return
  deleteCustomPost(post.value.id)
  toast({
    title: 'Artigo excluído',
    description: 'O artigo foi removido do blog.',
    variant: 'success',
  })
  router.push('/conteudos')
}
</script>

<template>
  <main class="bg-white min-h-[70vh]">
    <template v-if="post">
      <!-- Hero Editorial do Artigo -->
      <section class="relative overflow-hidden bg-gradient-to-br from-[#E9F3FC] via-[#F1F7FD] to-[#E4EFFA] border-b border-[#CFE0F2]">
        <div
          class="pointer-events-none absolute inset-0 opacity-[0.45]"
          style="background-image: radial-gradient(#9BC2E6 1px, transparent 1px); background-size: 22px 22px; mask-image: radial-gradient(ellipse 65% 95% at 92% 45%, black 15%, transparent 75%);"
        ></div>

        <div class="relative max-w-4xl mx-auto px-5 md:px-10 py-10 md:py-14 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <RouterLink
              to="/conteudos"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D3B66] hover:text-[#2484D6] transition-colors"
            >
              <ArrowLeft class="w-3.5 h-3.5" />
              Voltar para o Blog
            </RouterLink>

            <div class="flex items-center gap-2">
              <BirusBadge class="bg-[#072642] text-white border-0 text-[11px] font-semibold">
                {{ post.categoryLabel }}
              </BirusBadge>
              <BirusBadge
                v-if="isCustomPost(post.id)"
                variant="secondary"
                class="bg-[#EAF2F8] text-[#2484D6] border border-[#CFE0F2] text-[11px]"
              >
                Publicado localmente
              </BirusBadge>
            </div>
          </div>

          <BirusHeading as="h1" class="text-2xl sm:text-4xl font-extrabold text-[#072642] leading-tight">
            {{ post.title }}
          </BirusHeading>

          <p class="text-base sm:text-lg text-[#3B4F66] leading-relaxed">
            {{ post.excerpt }}
          </p>

          <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div class="flex items-center gap-3">
              <BirusAvatar :name="post.author" size="sm" class="bg-[#0D3B66] text-white" />
              <div>
                <p class="text-sm font-bold text-[#072642]">{{ post.author }}</p>
                <div class="flex flex-wrap items-center gap-2 text-xs text-[#52657A]">
                  <span>{{ post.authorRole }}</span>
                  <span>•</span>
                  <span class="inline-flex items-center gap-1">
                    <Calendar class="w-3.5 h-3.5" />
                    {{ post.date }}
                  </span>
                  <span>•</span>
                  <span class="inline-flex items-center gap-1">
                    <Clock class="w-3.5 h-3.5" />
                    {{ post.readTime }}
                  </span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <BirusCopyButton
                :value="shareUrl"
                label="Copiar link"
                copied-label="Copiado"
                variant="button"
                class="h-8 px-3 text-xs bg-white hover:bg-[#EAF2F8] text-[#0D3B66] border border-[#CBD8E6] rounded-xl shrink-0"
              />
              <BirusButton
                v-if="isCustomPost(post.id)"
                variant="outline"
                size="sm"
                class="h-8 px-3 text-xs text-rose-600 border-rose-200 bg-white hover:bg-rose-50 rounded-xl gap-1"
                @click="handleDelete"
              >
                <Trash2 class="w-3.5 h-3.5" />
                Excluir
              </BirusButton>
            </div>
          </div>
        </div>
      </section>

      <!-- Corpo do Artigo -->
      <article class="max-w-4xl mx-auto px-5 md:px-10 py-10 md:py-12 space-y-8">
        <!-- Imagem de capa -->
        <div class="rounded-3xl overflow-hidden border border-[#E2EAF2] shadow-sm aspect-[16/9] max-h-[460px] w-full bg-[#F6F9FC]">
          <img
            :src="post.image"
            :alt="post.title"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Conteúdo -->
        <div
          v-if="sanitizedHtml"
          class="csm-prose max-w-none"
          v-html="sanitizedHtml"
        ></div>
        <div v-else class="csm-prose max-w-none">
          <p v-for="(para, idx) in post.content" :key="idx">{{ para }}</p>
        </div>

        <!-- Tags -->
        <div v-if="post.tags?.length" class="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E2EAF2]">
          <Tag class="w-4 h-4 text-[#2484D6]" />
          <BirusBadge
            v-for="tag in post.tags"
            :key="tag"
            variant="secondary"
            class="bg-[#F6F9FC] text-[#0D3B66] border border-[#E2EAF2] text-xs"
          >
            {{ tag }}
          </BirusBadge>
        </div>

        <BirusSeparator />

        <!-- Artigos relacionados -->
        <section v-if="relatedPosts.length" class="space-y-5 pt-2">
          <div class="flex items-center justify-between gap-4">
            <BirusHeading as="h2" class="text-xl sm:text-2xl font-extrabold text-[#072642]">
              Continue lendo
            </BirusHeading>
            <RouterLink
              to="/conteudos"
              class="text-xs font-semibold text-[#2484D6] hover:text-[#0D3B66] inline-flex items-center gap-1"
            >
              Ver todos os artigos
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            <RouterLink
              v-for="rel in relatedPosts"
              :key="rel.id"
              :to="`/conteudos/${rel.id}`"
              class="block h-full"
            >
              <BirusCard
                variant="interactive"
                padding="none"
                class="group rounded-2xl overflow-hidden border-[#E2EAF2] bg-white hover:shadow-lg transition-all flex flex-col h-full [&>div:last-child]:flex-1 [&>div:last-child]:flex [&>div:last-child]:flex-col"
              >
                <template #media>
                  <div class="h-36 overflow-hidden">
                    <img
                      :src="rel.image"
                      :alt="rel.title"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </template>
                <div class="p-4 flex flex-col gap-2 flex-1">
                  <span class="text-[11px] font-semibold text-[#2484D6]">{{ rel.categoryLabel }}</span>
                  <h3 class="text-sm font-bold text-[#072642] group-hover:text-[#2484D6] line-clamp-2 leading-snug">
                    {{ rel.title }}
                  </h3>
                  <span class="mt-auto pt-2 text-[11px] text-[#52657A]">{{ rel.readTime }}</span>
                </div>
              </BirusCard>
            </RouterLink>
          </div>
        </section>
      </article>
    </template>

    <!-- Artigo não encontrado -->
    <section v-else class="max-w-3xl mx-auto px-5 py-20">
      <BirusEmptyState
        title="Artigo não encontrado"
        description="O conteúdo que você tentou acessar não existe ou foi removido."
        variant="dashed"
      >
        <template #actions>
          <RouterLink to="/conteudos">
            <BirusButton class="bg-[#0D3B66] text-white rounded-full border-0">
              Voltar para o Blog
            </BirusButton>
          </RouterLink>
        </template>
      </BirusEmptyState>
    </section>
  </main>
</template>
