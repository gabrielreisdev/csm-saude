<script setup>
import { RouterLink } from 'vue-router'
import { BirusBadge, BirusButton, BirusCard, BirusHeading, BirusText } from 'birus-ui'
import { ArrowRight, Clock, Newspaper } from '@lucide/vue'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData'

const featuredPosts = BLOG_POSTS.filter((p) => p.featured).slice(0, 3)
</script>

<template>
  <section class="py-16 md:py-22 bg-white">
    <div class="max-w-7xl mx-auto px-5 md:px-10 space-y-10" data-reveal="up">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-3 max-w-2xl">
          <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Conteúdos &amp; Blog
          </BirusBadge>
          <BirusHeading as="h2" weight="bold" class="text-3xl sm:text-4xl font-extrabold text-[#072642] tracking-tight">
            Conhecimento médico e governança em saúde digital
          </BirusHeading>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <RouterLink to="/conteudos/categorias">
            <BirusButton variant="outline" size="sm" class="rounded-full border-[#CBD8E6] text-[#0D3B66]">
              Ver seis categorias
            </BirusButton>
          </RouterLink>
          <RouterLink to="/conteudos/blog">
            <BirusButton size="sm" class="rounded-full bg-[#0D3B66] hover:bg-[#072642] text-white border-0 gap-1.5">
              <Newspaper class="w-4 h-4" />
              Explorar o blog
              <ArrowRight class="w-3.5 h-3.5" />
            </BirusButton>
          </RouterLink>
        </div>
      </div>

      <!-- Pílulas das 6 Categorias -->
      <div class="flex flex-wrap gap-2">
        <RouterLink
          v-for="cat in BLOG_CATEGORIES"
          :key="cat.id"
          :to="{ path: '/conteudos/blog', query: { categoria: cat.id } }"
          class="inline-flex items-center gap-2 rounded-full bg-[#F6F9FC] hover:bg-[#EAF2F8] border border-[#E2EAF2] px-3.5 py-1.5 text-xs font-semibold text-[#0D3B66] transition-colors"
        >
          <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: cat.accent }"></span>
          {{ cat.label }}
        </RouterLink>
      </div>

      <!-- 3 Artigos em Destaque -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <BirusCard
          v-for="post in featuredPosts"
          :key="post.id"
          variant="interactive"
          padding="none"
          class="group rounded-3xl overflow-hidden border border-[#E2EAF2] bg-white hover:shadow-xl transition-all flex flex-col h-full"
        >
          <template #media>
            <div class="relative h-48 overflow-hidden">
              <img
                :src="post.image"
                :alt="post.title"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute top-3 left-3">
                <BirusBadge class="bg-white/95 text-[#072642] border-0 text-[11px] font-semibold shadow-sm">
                  {{ post.categoryLabel }}
                </BirusBadge>
              </div>
            </div>
          </template>

          <div class="p-6 flex flex-col justify-between gap-4 flex-1">
            <div class="space-y-2.5">
              <div class="flex items-center gap-2 text-[11px] text-[#52657A] font-medium">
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

            <RouterLink
              :to="{ path: '/conteudos/blog', query: { artigo: post.id } }"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D3B66] hover:text-[#2484D6] pt-3 border-t border-[#F1F5F9]"
            >
              Ler artigo completo
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        </BirusCard>
      </div>
    </div>
  </section>
</template>
