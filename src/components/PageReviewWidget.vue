<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusDrawer,
  BirusSeparator,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  List,
  MessageCircle,
  MessageSquarePlus,
  Trash2,
  Upload,
  X,
} from '@lucide/vue'
import { usePageReviews } from '@/composables/usePageReviews'

const route = useRoute()
const router = useRouter()
const { toast } = useToast()

const {
  comments,
  totalCount,
  getCommentsForPath,
  createComment,
  updateCommentText,
  deleteComment,
  buildMarkdownReport,
  exportMarkdownFile,
  exportJsonFile,
  importCommentsFromText,
} = usePageReviews()

const importFileInputRef = ref(null)

const isSelecting = ref(false)
const isDrawerOpen = ref(false)
const activeCommentId = ref(null)
const hoveredBox = ref(null) // { top, left, width, height, label }
const pinPositions = ref({}) // { [commentId]: { left, top } }

let resizeObserver = null
let recalcTimers = []

const currentPath = computed(() => route.path || '/')
const currentPageTitle = computed(() => String(route.meta?.title || currentPath.value))
const currentPageComments = computed(() => getCommentsForPath(currentPath.value))

const activeComment = computed(() =>
  currentPageComments.value.find((c) => c.id === activeCommentId.value) || null
)

const activeCommentText = computed({
  get: () => activeComment.value?.text || '',
  set: (val) => {
    if (activeComment.value) {
      updateCommentText(activeComment.value.id, val)
    }
  },
})

const groupedAllComments = computed(() => {
  const valid = comments.value.filter((c) => c.text.trim().length > 0)
  const map = new Map()
  for (const item of valid) {
    if (!map.has(item.path)) {
      map.set(item.path, {
        path: item.path,
        pageTitle: item.pageTitle,
        items: [],
      })
    }
    map.get(item.path).items.push(item)
  }
  return Array.from(map.values())
})

const validTotalCount = computed(() => comments.value.filter((c) => c.text.trim().length > 0).length)

function findSectionElement(target) {
  if (!(target instanceof Element)) return null
  if (target.closest('[data-review-ui]')) return null

  const preferred = target.closest('section, [data-scroll-offset], footer, header')
  if (preferred && !preferred.closest('[data-review-ui]')) {
    return preferred
  }

  const fallback = target.closest('article, main > div > div, main > div, main')
  if (fallback && !fallback.closest('[data-review-ui]')) {
    return fallback
  }

  return null
}

function getStableSelector(el) {
  if (!el) return 'main'
  if (el.id) {
    const escaped = CSS.escape(el.id)
    if (document.querySelectorAll(`#${escaped}`).length === 1) {
      return `#${escaped}`
    }
  }

  const parts = []
  let current = el
  while (current && current !== document.body && current.id !== 'app') {
    const tag = current.tagName.toLowerCase()
    const parent = current.parentElement
    if (!parent) break

    const siblings = Array.from(parent.children).filter((child) => child.tagName === current.tagName)
    const index = siblings.indexOf(current) + 1
    parts.unshift(`${tag}:nth-of-type(${index})`)
    current = parent
  }

  return parts.join(' > ') || 'main'
}

function getSectionLabel(el) {
  if (!el) return 'Seção'
  const heading = el.querySelector('h1, h2, h3')
  const headingText = heading?.textContent?.trim().replace(/\s+/g, ' ')
  if (headingText) {
    return headingText.length > 46 ? `${headingText.slice(0, 45)}…` : headingText
  }

  const ariaLabel = el.getAttribute('aria-label')?.trim()
  if (ariaLabel) return ariaLabel

  if (el.tagName === 'HEADER') return 'Barra de navegação'
  if (el.tagName === 'FOOTER') return 'Rodapé'

  if (el.id) {
    return el.id
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase())
  }

  return 'Seção da página'
}

function findElementForComment(comment) {
  if (comment.selector) {
    try {
      const direct = document.querySelector(comment.selector)
      if (direct) return direct
    } catch {
      // Ignore invalid selector
    }
  }

  if (comment.sectionLabel) {
    const targetLabel = comment.sectionLabel.trim().toLowerCase()
    const candidates = document.querySelectorAll('section, [data-scroll-offset], footer, header, article, main > div')
    for (const el of candidates) {
      if (el.closest('[data-review-ui]')) continue
      if (getSectionLabel(el).trim().toLowerCase() === targetLabel) {
        return el
      }
    }
  }

  return document.querySelector('main section, main, section')
}

function recalculatePositions() {
  const next = {}
  const maxLeft = Math.max(32, document.documentElement.scrollWidth - 28)

  for (const comment of currentPageComments.value) {
    const el = findElementForComment(comment)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 && rect.height === 0) continue

    const rawLeft = rect.left + window.scrollX + Math.min(Math.max(comment.relX, 0.04), 0.96) * rect.width
    const rawTop = rect.top + window.scrollY + Math.min(Math.max(comment.relY, 18), Math.max(18, rect.height - 22))

    next[comment.id] = {
      left: Math.round(Math.min(Math.max(rawLeft, 24), maxLeft)),
      top: Math.round(Math.max(rawTop, 24)),
    }
  }

  pinPositions.value = next
}

function scheduleRecalculate() {
  recalcTimers.forEach((t) => clearTimeout(t))
  recalcTimers = []

  nextTick(() => {
    recalculatePositions()
    recalcTimers.push(setTimeout(recalculatePositions, 150))
    recalcTimers.push(setTimeout(recalculatePositions, 500))
  })
}

function getPopoverStyle(commentId) {
  const pos = pinPositions.value[commentId]
  if (!pos) return { display: 'none' }

  const popoverWidth = 320
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1280
  const scrollX = typeof window !== 'undefined' ? window.scrollX : 0
  const rightEdge = pos.left - scrollX + popoverWidth + 24

  const left =
    rightEdge > viewportWidth
      ? Math.max(scrollX + 16, pos.left - popoverWidth - 14)
      : pos.left + 22

  return {
    left: `${Math.round(left)}px`,
    top: `${Math.max(88, pos.top - 16)}px`,
    width: `${Math.min(popoverWidth, viewportWidth - 32)}px`,
  }
}

function startSelecting() {
  closeActivePopover()
  isDrawerOpen.value = false
  isSelecting.value = true
  hoveredBox.value = null
}

function cancelSelecting() {
  isSelecting.value = false
  hoveredBox.value = null
}

function closeActivePopover() {
  if (!activeCommentId.value) return
  const current = comments.value.find((c) => c.id === activeCommentId.value)
  if (current && !current.text.trim()) {
    deleteComment(current.id)
  }
  activeCommentId.value = null
}

function finishActiveComment() {
  const current = activeComment.value
  if (!current) return

  if (!current.text.trim()) {
    deleteComment(current.id)
    activeCommentId.value = null
    return
  }

  activeCommentId.value = null
  toast({
    title: 'Comentário salvo na seção!',
    description: `Balão fixado em "${current.sectionLabel}". Clique nele quando quiser ler ou editar.`,
    variant: 'success',
  })
}

function handleRemoveComment(id) {
  if (activeCommentId.value === id) {
    activeCommentId.value = null
  }
  deleteComment(id)
}

function togglePin(id) {
  if (activeCommentId.value === id) {
    closeActivePopover()
  } else {
    closeActivePopover()
    activeCommentId.value = id
  }
}

function handleDocumentMouseMove(e) {
  if (!isSelecting.value) return
  const el = findSectionElement(e.target)
  if (!el) {
    hoveredBox.value = null
    return
  }
  const rect = el.getBoundingClientRect()
  hoveredBox.value = {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    label: getSectionLabel(el),
  }
}

function handleDocumentClick(e) {
  if (!isSelecting.value) return
  if (e.target instanceof Element && e.target.closest('[data-review-ui]')) return

  const el = findSectionElement(e.target)
  if (!el) return

  e.preventDefault()
  e.stopPropagation()

  const rect = el.getBoundingClientRect()
  const relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.92
  const relY = e.clientY - rect.top

  const entry = createComment({
    path: currentPath.value,
    pageTitle: currentPageTitle.value,
    selector: getStableSelector(el),
    sectionLabel: getSectionLabel(el),
    relX,
    relY,
    text: '',
  })

  isSelecting.value = false
  hoveredBox.value = null
  scheduleRecalculate()
  activeCommentId.value = entry.id
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (isSelecting.value) {
      cancelSelecting()
    } else if (activeCommentId.value) {
      closeActivePopover()
    }
  }
}

async function handleImportFile(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  try {
    const text = await file.text()
    const count = importCommentsFromText(text, file.name)
    if (count > 0) {
      scheduleRecalculate()
      toast({
        title: 'Avaliações importadas!',
        description: `${count} ${count === 1 ? 'comentário carregado' : 'comentários carregados'} a partir de "${file.name}".`,
        variant: 'success',
      })
    } else {
      toast({
        title: 'Nenhum comentário encontrado',
        description: 'Verifique se o arquivo .json ou .md possui avaliações válidas.',
        variant: 'destructive',
      })
    }
  } catch {
    toast({
      title: 'Erro ao importar arquivo',
      description: 'Não foi possível ler o arquivo selecionado. Use um .json ou .md exportado.',
      variant: 'destructive',
    })
  } finally {
    event.target.value = ''
  }
}

async function handleCopyMarkdown() {
  try {
    await navigator.clipboard.writeText(buildMarkdownReport())
    toast({
      title: 'Comentários copiados!',
      description: 'O resumo em Markdown foi copiado para a área de transferência.',
      variant: 'success',
    })
  } catch {
    toast({
      title: 'Não foi possível copiar',
      description: 'Use o botão de download (.md) para salvar os comentários.',
      variant: 'destructive',
    })
  }
}

async function goToComment(item) {
  isDrawerOpen.value = false
  if (route.path !== item.path) {
    await router.push(item.path)
  }
  nextTick(() => {
    setTimeout(() => {
      recalculatePositions()
      const pos = pinPositions.value[item.id]
      if (pos) {
        window.scrollTo({ top: Math.max(0, pos.top - 160), behavior: 'smooth' })
      }
      activeCommentId.value = item.id
    }, 220)
  })
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

watch(
  () => route.fullPath,
  () => {
    cancelSelecting()
    closeActivePopover()
    scheduleRecalculate()
  }
)

watch(
  () => currentPageComments.value.length,
  () => {
    scheduleRecalculate()
  }
)

onMounted(() => {
  scheduleRecalculate()
  window.addEventListener('resize', recalculatePositions, { passive: true })
  document.addEventListener('mousemove', handleDocumentMouseMove, true)
  document.addEventListener('click', handleDocumentClick, true)
  window.addEventListener('keydown', handleKeydown)

  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => {
      recalculatePositions()
    })
    resizeObserver.observe(document.body)
  }
})

onBeforeUnmount(() => {
  recalcTimers.forEach((t) => clearTimeout(t))
  window.removeEventListener('resize', recalculatePositions)
  document.removeEventListener('mousemove', handleDocumentMouseMove, true)
  document.removeEventListener('click', handleDocumentClick, true)
  window.removeEventListener('keydown', handleKeydown)
  resizeObserver?.disconnect()
})
</script>

<template>
  <!-- Overlay de destaque da seção durante o modo de seleção -->
  <div
    v-if="isSelecting && hoveredBox"
    data-review-ui
    class="pointer-events-none fixed z-[40] rounded-2xl border-2 border-[#2484D6] bg-[#2484D6]/10 transition-all duration-100"
    :style="{
      top: `${hoveredBox.top}px`,
      left: `${hoveredBox.left}px`,
      width: `${hoveredBox.width}px`,
      height: `${hoveredBox.height}px`,
    }"
  >
    <span
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#072642] text-white text-xs font-semibold shadow-md -translate-y-1/2 ml-4"
    >
      <MessageSquarePlus class="w-3.5 h-3.5 text-[#7CC8FF]" />
      Comentar em: {{ hoveredBox.label }}
    </span>
  </div>

  <!-- Banner superior de instrução no modo de seleção -->
  <div
    v-if="isSelecting"
    data-review-ui
    class="fixed top-22 left-1/2 -translate-x-1/2 z-[45] flex items-center gap-3 rounded-full bg-[#072642] text-white pl-5 pr-2.5 py-2 shadow-[0_16px_40px_-10px_rgba(7,38,66,0.55)] border border-white/15 max-w-[92vw]"
  >
    <MessageSquarePlus class="w-4 h-4 text-[#7CC8FF] shrink-0" />
    <span class="text-xs sm:text-sm font-medium truncate">
      Clique na seção da página que deseja comentar
    </span>
    <button
      type="button"
      class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer transition-colors shrink-0"
      @click="cancelSelecting"
    >
      <X class="w-3.5 h-3.5" />
      Cancelar
    </button>
  </div>

  <!-- Balõezinhos (pins) fixados nas seções da página atual -->
  <template v-for="(comment, index) in currentPageComments" :key="comment.id">
    <button
      v-if="pinPositions[comment.id] && (comment.text.trim().length > 0 || activeCommentId === comment.id)"
      type="button"
      data-review-ui
      :title="`${comment.sectionLabel}: ${comment.text.slice(0, 80) || 'Novo comentário'}`"
      :aria-label="`Ver comentário na seção ${comment.sectionLabel}`"
      :class="[
        'absolute z-[42] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full rounded-bl-xs shadow-[0_8px_22px_-4px_rgba(7,38,66,0.45)] border-2 border-white transition-transform duration-150 cursor-pointer hover:scale-110',
        activeCommentId === comment.id
          ? 'bg-[#2484D6] text-white scale-110 ring-4 ring-[#2484D6]/25'
          : 'bg-[#072642] text-white hover:bg-[#2484D6]',
      ]"
      :style="{
        left: `${pinPositions[comment.id].left}px`,
        top: `${pinPositions[comment.id].top}px`,
      }"
      @click.stop="togglePin(comment.id)"
    >
      <span class="text-xs font-bold leading-none">{{ index + 1 }}</span>
    </button>
  </template>

  <!-- Popover flutuante do balãozinho ativo -->
  <div
    v-if="activeComment && pinPositions[activeComment.id]"
    data-review-ui
    class="absolute z-[46] rounded-2xl bg-white border border-[#CFE0F2] shadow-[0_20px_50px_-12px_rgba(7,38,66,0.28)] p-4 space-y-3"
    :style="getPopoverStyle(activeComment.id)"
    @click.stop
  >
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-[11px] font-bold uppercase tracking-wider text-[#2484D6]">Seção selecionada</p>
        <p class="text-sm font-bold text-[#072642] truncate">{{ activeComment.sectionLabel }}</p>
      </div>
      <button
        type="button"
        aria-label="Fechar comentário"
        class="p-1 rounded-lg text-[#52657A] hover:bg-[#F1F5F9] hover:text-[#072642] cursor-pointer shrink-0"
        @click="closeActivePopover"
      >
        <X class="w-4 h-4" />
      </button>
    </div>

    <BirusTextarea
      v-model="activeCommentText"
      :rows="4"
      auto-resize
      placeholder="Escreva o comentário ou mudança sugerida para esta seção..."
    />

    <div class="flex items-center justify-between gap-2 pt-0.5">
      <button
        type="button"
        class="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 px-2 py-1 rounded-lg hover:bg-rose-50 cursor-pointer"
        @click="handleRemoveComment(activeComment.id)"
      >
        <Trash2 class="w-3.5 h-3.5" />
        Excluir
      </button>

      <BirusButton
        size="sm"
        class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-4 text-xs font-semibold gap-1.5 border-0"
        @click="finishActiveComment"
      >
        <Check class="w-3.5 h-3.5" />
        Concluir
      </BirusButton>
    </div>
  </div>

  <!-- Controles flutuantes no canto inferior esquerdo -->
  <div data-review-ui class="fixed bottom-6 left-6 z-[45] flex items-center gap-2">
    <BirusButton
      pill
      :aria-label="isSelecting ? 'Cancelar seleção de seção' : 'Avaliar página e comentar em uma seção'"
      :class="[
        'h-12 px-4 sm:px-5 rounded-full text-white shadow-[0_12px_30px_-6px_rgba(7,38,66,0.45)] flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 transition-all duration-300 border border-white/20',
        isSelecting ? 'bg-[#2484D6] hover:bg-[#196BB5]' : 'bg-[#072642] hover:bg-[#0D3B66]',
      ]"
      @click="isSelecting ? cancelSelecting() : startSelecting()"
    >
      <X v-if="isSelecting" class="w-4.5 h-4.5 text-white shrink-0" />
      <MessageSquarePlus v-else class="w-4.5 h-4.5 text-[#7CC8FF] shrink-0" />
      <span class="hidden sm:inline text-xs sm:text-sm font-semibold">
        {{ isSelecting ? 'Cancelar seleção' : 'Avaliar página' }}
      </span>
    </BirusButton>

    <BirusButton
      pill
      variant="outline"
      aria-label="Ver ou importar comentários salvos"
      class="h-12 px-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#072642] border-[#CFE0F2] shadow-[0_10px_24px_-6px_rgba(7,38,66,0.22)] flex items-center gap-1.5 cursor-pointer"
      @click="isDrawerOpen = true"
    >
      <List class="w-4 h-4 text-[#2484D6]" />
      <span v-if="validTotalCount > 0" class="text-xs font-bold">{{ validTotalCount }}</span>
    </BirusButton>
  </div>

  <!-- Drawer com lista de todos os comentários e exportação -->
  <BirusDrawer
    v-model="isDrawerOpen"
    side="left"
    size="md"
    title="Comentários Salvos"
    description="Todos os balões de comentário registrados nas páginas do site"
  >
    <div data-review-ui class="flex flex-col gap-4 pt-2 pb-6">
      <p v-if="!groupedAllComments.length" class="text-xs text-center text-[#52657A] py-6">
        Nenhum comentário registrado ainda. Clique em "Avaliar página" e selecione uma seção.
      </p>

      <div v-else class="space-y-4">
        <div
          v-for="group in groupedAllComments"
          :key="group.path"
          class="rounded-2xl border border-[#E2EAF2] bg-white p-3.5 space-y-2.5"
        >
          <div class="flex items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2">
            <div class="min-w-0">
              <p class="text-sm font-bold text-[#072642] truncate">{{ group.pageTitle }}</p>
              <p class="text-[11px] text-[#52657A] truncate">{{ group.path }}</p>
            </div>
            <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-[11px] shrink-0">
              {{ group.items.length }}
            </BirusBadge>
          </div>

          <div
            v-for="item in group.items"
            :key="item.id"
            class="rounded-xl bg-[#F6F9FC] border border-[#E2EAF2] p-3 space-y-1.5"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#072642] truncate">
                <MessageCircle class="w-3.5 h-3.5 text-[#2484D6] shrink-0" />
                <span class="truncate">{{ item.sectionLabel }}</span>
              </span>
              <div class="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2484D6] hover:text-[#0D3B66] px-1.5 py-0.5 rounded hover:bg-white cursor-pointer"
                  @click="goToComment(item)"
                >
                  Ver
                  <ExternalLink class="w-3 h-3" />
                </button>
                <button
                  type="button"
                  title="Excluir comentário"
                  class="p-1 rounded hover:bg-rose-50 text-[#94A3B8] hover:text-rose-600 cursor-pointer"
                  @click="handleRemoveComment(item.id)"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p class="text-xs text-[#0B1F33] whitespace-pre-line leading-relaxed">
              {{ item.text }}
            </p>
            <p class="text-[10px] text-[#52657A]">{{ formatDate(item.updatedAt) }}</p>
          </div>
        </div>
      </div>

      <BirusSeparator label="Importar e exportar" />

      <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-3.5 space-y-2.5">
        <p class="text-xs text-[#52657A] leading-relaxed">
          Importe um arquivo <code class="font-mono text-[#0D3B66]">.json</code> ou <code class="font-mono text-[#0D3B66]">.md</code> para replicar os balões nesta tela, ou exporte suas avaliações.
        </p>

        <input
          ref="importFileInputRef"
          type="file"
          accept=".json,.md,application/json,text/markdown,text/plain"
          class="hidden"
          @change="handleImportFile"
        />

        <BirusButton
          size="sm"
          block
          class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-xl text-xs font-semibold gap-1.5 border-0"
          @click="importFileInputRef?.click()"
        >
          <Upload class="w-3.5 h-3.5" />
          Importar .json ou .md
        </BirusButton>

        <div class="grid grid-cols-3 gap-2">
          <BirusButton
            size="sm"
            variant="outline"
            :disabled="!validTotalCount"
            class="rounded-xl text-xs gap-1.5"
            @click="handleCopyMarkdown"
          >
            <Copy class="w-3.5 h-3.5" />
            Copiar MD
          </BirusButton>
          <BirusButton
            size="sm"
            variant="outline"
            :disabled="!validTotalCount"
            class="rounded-xl text-xs gap-1.5"
            @click="exportMarkdownFile"
          >
            <Download class="w-3.5 h-3.5" />
            .md
          </BirusButton>
          <BirusButton
            size="sm"
            variant="outline"
            :disabled="!validTotalCount"
            class="rounded-xl text-xs gap-1.5"
            @click="exportJsonFile"
          >
            <Download class="w-3.5 h-3.5" />
            .json
          </BirusButton>
        </div>
      </div>
    </div>
  </BirusDrawer>
</template>
