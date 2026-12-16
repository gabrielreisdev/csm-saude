import { computed, ref, watch } from 'vue'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData'

const STORAGE_KEY = 'csm_custom_blog_posts_v1'

export const COVER_GALLERY = [
  { label: 'Praticidade & Triagem', url: '/images/card-praticidade.webp' },
  { label: 'Acolhimento Clínico', url: '/images/card-acolhimento.webp' },
  { label: 'Decisões por Dados', url: '/images/card-decisoes.webp' },
  { label: 'Atendimento Clínico', url: '/images/background-pac.webp' },
  { label: 'Corpo Saudável', url: '/images/background-pcs.webp' },
  { label: 'Mente Saudável', url: '/images/background-pms.webp' },
  { label: 'Cuidado Integral', url: '/images/cuidado.webp' },
  { label: 'Acesso Digital', url: '/images/senior-woman-using-phone.webp' },
]

export const ALL_BLOG_CATEGORIES = [
  ...BLOG_CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label,
    shortLabel: c.shortLabel,
    accent: c.accent,
  })),
  {
    id: 'imprensa',
    label: 'Imprensa & Matérias',
    shortLabel: 'Imprensa & Matérias',
    accent: '#2484D6',
  },
]

function loadCustomPosts() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const customPosts = ref(loadCustomPosts())

if (typeof window !== 'undefined') {
  watch(
    customPosts,
    (next) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota errors
      }
    },
    { deep: true }
  )
}

export function slugifyTitle(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72)
}

const ALLOWED_IFRAME_PREFIXES = [
  'https://www.youtube.com/embed/',
  'https://www.youtube-nocookie.com/embed/',
  'https://player.vimeo.com/video/',
]

export function resolveVideoEmbed(rawUrl) {
  const url = String(rawUrl || '').trim()
  if (!url) return null

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`,
    }
  }

  // Vimeo (vimeo.com/123456 ou player.vimeo.com/video/123456)
  const vimeoMatch = url.match(/(?:vimeo\.com\/(?:video\/)?)(\d+)/)
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    }
  }

  // Vídeo direto (.mp4, .webm, .ogg) ou data:video/
  if (/^(https?:\/\/|\/|data:video\/)/i.test(url)) {
    return {
      kind: 'video',
      src: url,
    }
  }

  return null
}

export function sanitizePostHtml(html) {
  if (!html) return ''
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return String(html).replace(/<script[\s\S]*?<\/script>/gi, '')
  }

  const parser = new DOMParser()
  const doc = parser.parseFromString(String(html), 'text/html')

  doc.querySelectorAll('script, style, object, embed, form').forEach((el) => el.remove())

  doc.querySelectorAll('iframe').forEach((iframe) => {
    const src = (iframe.getAttribute('src') || '').trim()
    const isAllowed = ALLOWED_IFRAME_PREFIXES.some((prefix) => src.startsWith(prefix))
    if (!isAllowed) {
      iframe.remove()
    }
  })

  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase()
      const value = attr.value.trim().toLowerCase()
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name)
      } else if ((name === 'href' || name === 'src') && value.startsWith('javascript:')) {
        el.removeAttribute(attr.name)
      }
    }
  })

  return doc.body.innerHTML
}

export function estimateReadTime(htmlOrText) {
  const plain = String(htmlOrText || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const words = plain ? plain.split(' ').length : 0
  const mins = Math.max(1, Math.ceil(words / 200))
  return `${mins} min de leitura`
}

function formatPtDate(date = new Date()) {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
  const day = String(date.getDate()).padStart(2, '0')
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`
}

export function useBlogPosts() {
  const allPosts = computed(() => [...customPosts.value, ...BLOG_POSTS])

  function getPostById(id) {
    return allPosts.value.find((p) => p.id === id) || null
  }

  function isCustomPost(id) {
    return customPosts.value.some((p) => p.id === id)
  }

  function createPost({
    title,
    excerpt,
    categoryId,
    author,
    authorRole,
    image,
    tags,
    htmlContent,
  }) {
    const baseSlug = slugifyTitle(title) || `artigo-${Date.now()}`
    let uniqueSlug = baseSlug
    let counter = 2
    while (allPosts.value.some((p) => p.id === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`
      counter += 1
    }

    const catObj = ALL_BLOG_CATEGORIES.find((c) => c.id === categoryId) || ALL_BLOG_CATEGORIES[0]
    const safeHtml = sanitizePostHtml(htmlContent)
    const normalizedTags = Array.isArray(tags)
      ? tags.map((t) => t.trim()).filter(Boolean)
      : String(tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)

    const post = {
      id: uniqueSlug,
      categoryId: catObj.id,
      categoryLabel: catObj.label,
      title: String(title || '').trim(),
      excerpt: String(excerpt || '').trim(),
      readTime: estimateReadTime(safeHtml),
      date: formatPtDate(new Date()),
      author: String(author || '').trim() || 'Equipe Editorial CSM',
      authorRole: String(authorRole || '').trim() || 'Redação CSM Saúde',
      image: image || COVER_GALLERY[0].url,
      featured: false,
      tags: normalizedTags.length ? normalizedTags : [catObj.shortLabel],
      htmlContent: safeHtml,
      content: [],
      isCustom: true,
    }

    customPosts.value.unshift(post)
    return post
  }

  function deleteCustomPost(id) {
    customPosts.value = customPosts.value.filter((p) => p.id !== id)
  }

  return {
    allPosts,
    customPosts,
    getPostById,
    isCustomPost,
    createPost,
    deleteCustomPost,
  }
}
