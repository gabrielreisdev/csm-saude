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
  Cloud,
  CloudOff,
  Copy,
  Download,
  ExternalLink,
  History,
  List,
  MessageCircle,
  MessageSquarePlus,
  RefreshCw,
  Send,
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
  savedAuthor,
  totalCount,
  storageMode,
  syncStatus,
  refreshFromCloud,
  getCommentsForPath,
  createComment,
  updateCommentText,
  updateCommentAuthor,
  deleteComment,
  addThreadEntry,
  deleteThreadEntry,
  buildMarkdownReport,
  exportMarkdownFile,
  exportJsonFile,
  importCommentsFromText,
} = usePageReviews()

const importFileInputRef = ref(null)

const isSelecting = ref(false)
const isDrawerOpen = ref(false)
const activeCommentId = ref(null)
const activeInitialText = ref('')
const replyText = ref('')
const replyTextareaRef = ref(null)
const hoveredPinId = ref(null)
const hoveredBox = ref(null) // { top, left, width, height, label }
const dragRect = ref(null) // { left, top, width, height } in viewport coords while dragging
const pinPositions = ref({}) // { [commentId]: { left, top, box?: { left, top, width, height } } }

let dragStart = null
let suppressNextClick = false
let resizeObserver = null
let mutationObserver = null
let rafRecalcId = null
let recalcTimers = []

const currentPath = computed(() => route.path || '/')
const currentPageTitle = computed(() => String(route.meta?.title || currentPath.value))
const currentPageComments = computed(() => getCommentsForPath(currentPath.value))

const activeComment = computed(() =>
  currentPageComments.value.find((c) => c.id === activeCommentId.value) || null
)

const activeThread = computed(() => {
  const list = activeComment.value?.thread
  if (!Array.isArray(list)) return []
  return [...list].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
})

const activeCommentText = computed({
  get: () => activeComment.value?.text || '',
  set: (val) => {
    if (activeComment.value) {
      updateCommentText(activeComment.value.id, val)
    }
  },
})

const activeCommentAuthor = computed({
  get: () => activeComment.value?.author || '',
  set: (val) => {
    if (activeComment.value) {
      updateCommentAuthor(activeComment.value.id, val)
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

const INLINE_SKIP_TAGS = new Set([
  'SVG',
  'PATH',
  'CIRCLE',
  'RECT',
  'LINE',
  'POLYLINE',
  'POLYGON',
  'G',
  'SPAN',
  'STRONG',
  'EM',
  'B',
  'I',
  'SMALL',
  'BR',
])

function findSectionElement(target) {
  if (!(target instanceof Element)) return null
  if (target.closest('[data-review-ui]')) return null

  let current = target
  while (current && current !== document.body && current.id !== 'app') {
    if (current.closest('[data-review-ui]')) return null
    if (!INLINE_SKIP_TAGS.has(current.tagName)) {
      const rect = current.getBoundingClientRect()
      if (rect.width >= 20 && rect.height >= 16) {
        return current
      }
    }
    current = current.parentElement
  }

  return null
}

function getStableSelector(el) {
  if (!el) return '#app'
  if (el.id) {
    const escaped = CSS.escape(el.id)
    if (document.querySelectorAll(`#${escaped}`).length === 1) {
      return `#${escaped}`
    }
  }

  const parts = []
  let current = el
  while (current && current !== document.body) {
    if (current.id === 'app') {
      parts.unshift('#app')
      return parts.join(' > ')
    }

    if (current !== el && current.id) {
      const escaped = CSS.escape(current.id)
      if (document.querySelectorAll(`#${escaped}`).length === 1) {
        parts.unshift(`#${escaped}`)
        return parts.join(' > ')
      }
    }

    const tag = current.tagName.toLowerCase()
    const parent = current.parentElement
    if (!parent) break

    const siblings = Array.from(parent.children).filter((child) => child.tagName === current.tagName)
    const index = siblings.indexOf(current) + 1
    parts.unshift(`${tag}:nth-of-type(${index})`)
    current = parent
  }

  return parts.join(' > ') || '#app'
}

function getSectionLabel(el) {
  if (!el) return 'Elemento da página'

  const ariaLabel = el.getAttribute('aria-label')?.trim()
  if (ariaLabel) return ariaLabel

  if (el.tagName === 'IMG') {
    const alt = el.getAttribute('alt')?.trim()
    return alt ? `Imagem: ${alt.slice(0, 36)}` : 'Imagem'
  }

  if (['H1', 'H2', 'H3', 'H4', 'BUTTON', 'A'].includes(el.tagName)) {
    const txt = el.textContent?.trim().replace(/\s+/g, ' ')
    if (txt) return txt.length > 46 ? `${txt.slice(0, 45)}…` : txt
  }

  const heading = el.querySelector('h1, h2, h3, h4')
  const headingText = heading?.textContent?.trim().replace(/\s+/g, ' ')
  if (headingText) {
    return headingText.length > 46 ? `${headingText.slice(0, 45)}…` : headingText
  }

  if (el.tagName === 'HEADER') return 'Barra de navegação'
  if (el.tagName === 'FOOTER') return 'Rodapé'

  if (el.id) {
    return el.id
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase())
  }

  const ownText = el.textContent?.trim().replace(/\s+/g, ' ')
  if (ownText) {
    return ownText.length > 42 ? `${ownText.slice(0, 41)}…` : ownText
  }

  return `Bloco (${el.tagName.toLowerCase()})`
}

function findElementForComment(comment) {
  if (comment.selector) {
    try {
      const direct = document.querySelector(comment.selector)
      if (direct) return direct

      // Compatibilidade com seletores antigos salvos sem "#app > "
      if (!comment.selector.startsWith('#')) {
        const rooted = document.querySelector(`#app > ${comment.selector}`)
        if (rooted) return rooted
      }
    } catch {
      // Ignore invalid selector
    }
  }

  if (comment.sectionLabel) {
    const targetLabel = comment.sectionLabel
      .replace(/^Área em:\s*/i, '')
      .trim()
      .toLowerCase()
    const candidates = document.querySelectorAll('section, [data-scroll-offset], footer, header, article, main > div')
    for (const el of candidates) {
      if (el.closest('[data-review-ui]')) continue
      if (getSectionLabel(el).trim().toLowerCase() === targetLabel) {
        return el
      }
    }
  }

  // Se havia seletor específico mas a view assíncrona ainda está montando após F5, aguarda em vez de pular para outra seção
  if (comment.selector) return null

  return document.querySelector('main section, main, section')
}

function isFullViewportWidth(rect) {
  return rect.width >= window.innerWidth - 16
}

function unwrapFullWidthAnchor(el, vBox) {
  if (!el) return el
  const elRect = el.getBoundingClientRect()
  if (!isFullViewportWidth(elRect)) return el

  const vCenterY = vBox.top + vBox.height / 2
  const candidates = el.querySelectorAll('[class*="max-w-"], :scope > div')
  let bestInner = null
  let bestArea = Infinity

  for (const child of candidates) {
    if (child.closest('[data-review-ui]')) continue
    const r = child.getBoundingClientRect()
    if (r.width < 260 || r.height < 40) continue
    if (isFullViewportWidth(r)) continue

    // Verifica se o container centralizado cobre verticalmente o centro da caixa desenhada
    const overlapsY = r.top <= vCenterY + 60 && r.bottom >= vCenterY - 60
    if (!overlapsY) continue

    const area = r.width * r.height
    if (area < bestArea) {
      bestArea = area
      bestInner = child
    }
  }

  return bestInner || el
}

function findBestAnchorForBox(vBox, fallbackTarget) {
  const centerX = vBox.left + vBox.width / 2
  const centerY = vBox.top + vBox.height / 2

  const elementsAtCenter = document.elementsFromPoint(centerX, centerY)
  const startEl =
    elementsAtCenter.find(
      (el) =>
        el instanceof Element &&
        !el.closest('[data-review-ui]') &&
        !INLINE_SKIP_TAGS.has(el.tagName)
    ) ||
    elementsAtCenter.find((el) => el instanceof Element && !el.closest('[data-review-ui]')) ||
    (fallbackTarget instanceof Element ? fallbackTarget : null)

  if (!startEl) return document.querySelector('main, section') || document.body

  const tol = 16
  let current = startEl
  let fullWidthFallback = null

  while (current && current !== document.body && current.id !== 'app') {
    if (!current.closest('[data-review-ui]')) {
      const r = current.getBoundingClientRect()
      const encloses =
        r.width > 0 &&
        r.height > 0 &&
        r.left <= vBox.left + tol &&
        r.top <= vBox.top + tol &&
        r.right >= vBox.left + vBox.width - tol &&
        r.bottom >= vBox.top + vBox.height - tol

      if (encloses) {
        if (!isFullViewportWidth(r)) {
          return current
        }
        if (!fullWidthFallback) {
          fullWidthFallback = current
        }
      }
    }
    current = current.parentElement
  }

  if (fullWidthFallback) {
    return unwrapFullWidthAnchor(fullWidthFallback, vBox)
  }

  const fallback = findSectionElement(startEl) || document.querySelector('main, section') || document.body
  return unwrapFullWidthAnchor(fallback, vBox)
}

function recalculatePositions() {
  const next = {}
  const maxLeft = Math.max(32, document.documentElement.scrollWidth - 28)

  for (const comment of currentPageComments.value) {
    // Caixa personalizada relativa ao container âncora (responsiva entre resoluções)
    if (
      comment.box &&
      typeof comment.box.relLeft === 'number' &&
      typeof comment.box.relTop === 'number'
    ) {
      const anchorEl = findElementForComment(comment)
      if (!anchorEl) continue
      const r = anchorEl.getBoundingClientRect()
      if (r.width === 0 && r.height === 0) continue

      const boxLeft = Math.round(r.left + window.scrollX + comment.box.relLeft * r.width)
      const boxTop = Math.round(r.top + window.scrollY + comment.box.relTop * r.height)
      const boxWidth = Math.round(Math.max(20, comment.box.relWidth * r.width))
      const boxHeight = Math.round(Math.max(20, comment.box.relHeight * r.height))

      next[comment.id] = {
        left: Math.round(Math.min(Math.max(boxLeft + boxWidth, 24), maxLeft)),
        top: Math.round(Math.max(boxTop, 24)),
        box: {
          left: boxLeft,
          top: boxTop,
          width: boxWidth,
          height: boxHeight,
        },
        isCustomBox: true,
      }
      continue
    }

    // Compatibilidade com caixas antigas em coordenadas absolutas
    if (comment.box && typeof comment.box.left === 'number' && typeof comment.box.top === 'number') {
      const boxLeft = Math.round(comment.box.left)
      const boxTop = Math.round(comment.box.top)
      const boxWidth = Math.round(comment.box.width)
      const boxHeight = Math.round(comment.box.height)

      next[comment.id] = {
        left: Math.round(Math.min(Math.max(boxLeft + boxWidth, 24), maxLeft)),
        top: Math.round(Math.max(boxTop, 24)),
        box: {
          left: boxLeft,
          top: boxTop,
          width: boxWidth,
          height: boxHeight,
        },
        isCustomBox: true,
      }
      continue
    }

    const el = findElementForComment(comment)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 && rect.height === 0) continue

    const docLeft = Math.round(rect.left + window.scrollX)
    const docTop = Math.round(rect.top + window.scrollY)
    const rawLeft = docLeft + Math.min(Math.max(comment.relX, 0.04), 0.96) * rect.width
    const rawTop = docTop + Math.min(Math.max(comment.relY, 16), Math.max(16, rect.height - 16))

    next[comment.id] = {
      left: Math.round(Math.min(Math.max(rawLeft, 24), maxLeft)),
      top: Math.round(Math.max(rawTop, 24)),
      box: {
        left: docLeft,
        top: docTop,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
      isCustomBox: false,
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
    recalcTimers.push(setTimeout(recalculatePositions, 1000))
  })
}

function queueRafRecalculate() {
  if (rafRecalcId !== null) return
  rafRecalcId = window.requestAnimationFrame(() => {
    rafRecalcId = null
    recalculatePositions()
  })
}

function handleTransitionEnd(e) {
  if (e.target instanceof Element && e.target.closest('[data-review-ui]')) return
  queueRafRecalculate()
}

function getPopoverStyle(commentId) {
  const pos = pinPositions.value[commentId]
  if (!pos) return { display: 'none' }

  const popoverWidth = 360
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
  dragRect.value = null
  dragStart = null
  document.body.style.cursor = 'crosshair'
  document.body.style.userSelect = 'none'
}

function cancelSelecting() {
  isSelecting.value = false
  hoveredBox.value = null
  dragRect.value = null
  dragStart = null
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
}

function openCommentPopover(id) {
  const target = comments.value.find((c) => c.id === id)
  activeCommentId.value = id
  activeInitialText.value = target ? target.text.trim() : ''
  replyText.value = ''
}

function recordEditHistoryIfChanged(comment) {
  if (!comment) return
  const prev = activeInitialText.value.trim()
  const next = comment.text.trim()
  if (prev && next && prev !== next) {
    addThreadEntry(comment.id, {
      type: 'edit',
      author: comment.author?.trim() || savedAuthor.value || 'Avaliador',
      text: prev,
    })
    activeInitialText.value = next
  }
}

function closeActivePopover() {
  if (!activeCommentId.value) return
  const current = comments.value.find((c) => c.id === activeCommentId.value)
  if (current && !current.text.trim()) {
    deleteComment(current.id)
  } else if (current) {
    recordEditHistoryIfChanged(current)
  }
  activeCommentId.value = null
  activeInitialText.value = ''
  replyText.value = ''
}

function finishActiveComment() {
  const current = activeComment.value
  if (!current) return

  if (!current.text.trim()) {
    deleteComment(current.id)
    activeCommentId.value = null
    activeInitialText.value = ''
    return
  }

  recordEditHistoryIfChanged(current)
  activeCommentId.value = null
  activeInitialText.value = ''
  replyText.value = ''
  toast({
    title: 'Comentário salvo na seção!',
    description: `Balão fixado em "${current.sectionLabel}". Clique nele quando quiser ler ou editar.`,
    variant: 'success',
  })
}

function autoResizeReply() {
  const el = replyTextareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${el.scrollHeight}px`
}

function handleAddReply() {
  const current = activeComment.value
  if (!current || !replyText.value.trim()) return

  addThreadEntry(current.id, {
    type: 'reply',
    author: current.author || savedAuthor.value,
    text: replyText.value,
  })
  replyText.value = ''
  nextTick(() => {
    if (replyTextareaRef.value) {
      replyTextareaRef.value.style.height = 'auto'
    }
  })
}

function handleRemoveComment(id) {
  if (activeCommentId.value === id) {
    activeCommentId.value = null
    activeInitialText.value = ''
    replyText.value = ''
  }
  deleteComment(id)
}

function togglePin(id) {
  if (activeCommentId.value === id) {
    closeActivePopover()
  } else {
    closeActivePopover()
    openCommentPopover(id)
  }
}

function handleDocumentMouseDown(e) {
  if (!isSelecting.value || e.button !== 0) return
  if (e.target instanceof Element && e.target.closest('[data-review-ui]')) return

  e.preventDefault()
  dragStart = {
    clientX: e.clientX,
    clientY: e.clientY,
    target: e.target,
  }
  dragRect.value = null
}

function handleDocumentMouseMove(e) {
  if (!isSelecting.value) return

  if (dragStart) {
    const dx = e.clientX - dragStart.clientX
    const dy = e.clientY - dragStart.clientY
    if (Math.hypot(dx, dy) >= 12) {
      hoveredBox.value = null
      dragRect.value = {
        left: Math.min(dragStart.clientX, e.clientX),
        top: Math.min(dragStart.clientY, e.clientY),
        width: Math.abs(dx),
        height: Math.abs(dy),
      }
      return
    }
  }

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

function handleDocumentMouseUp(e) {
  if (!isSelecting.value || !dragStart) return

  const startInfo = dragStart
  dragStart = null

  const currentDrag = dragRect.value
  dragRect.value = null

  suppressNextClick = true
  setTimeout(() => {
    suppressNextClick = false
  }, 50)

  // Caso 1: usuário arrastou uma caixa personalizada (ancorada relativamente ao container)
  if (currentDrag && currentDrag.width >= 16 && currentDrag.height >= 16) {
    const anchorEl = findBestAnchorForBox(currentDrag, startInfo.target)
    const anchorRect = anchorEl.getBoundingClientRect()
    const contextLabel = anchorEl ? `Área em: ${getSectionLabel(anchorEl)}` : 'Área selecionada'

    const relBox =
      anchorRect.width > 0 && anchorRect.height > 0
        ? {
          relLeft: Number(((currentDrag.left - anchorRect.left) / anchorRect.width).toFixed(4)),
          relTop: Number(((currentDrag.top - anchorRect.top) / anchorRect.height).toFixed(4)),
          relWidth: Number((currentDrag.width / anchorRect.width).toFixed(4)),
          relHeight: Number((currentDrag.height / anchorRect.height).toFixed(4)),
        }
        : {
          left: Math.round(currentDrag.left + window.scrollX),
          top: Math.round(currentDrag.top + window.scrollY),
          width: Math.round(currentDrag.width),
          height: Math.round(currentDrag.height),
        }

    const entry = createComment({
      path: currentPath.value,
      pageTitle: currentPageTitle.value,
      selector: anchorEl ? getStableSelector(anchorEl) : '',
      sectionLabel: contextLabel.length > 52 ? `${contextLabel.slice(0, 51)}…` : contextLabel,
      box: relBox,
      text: '',
    })

    cancelSelecting()
    scheduleRecalculate()
    openCommentPopover(entry.id)
    return
  }

  // Caso 2: clique simples em um elemento/div específico
  const el = findSectionElement(e.target) || findSectionElement(startInfo.target)
  if (!el) return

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

  cancelSelecting()
  scheduleRecalculate()
  openCommentPopover(entry.id)
}

function handleDocumentClick(e) {
  if (suppressNextClick) {
    e.preventDefault()
    e.stopPropagation()
    return
  }
  if (!isSelecting.value) return
  if (e.target instanceof Element && e.target.closest('[data-review-ui]')) return
  e.preventDefault()
  e.stopPropagation()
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

async function handleRefreshFromCloud() {
  const ok = await refreshFromCloud()
  if (ok) {
    scheduleRecalculate()
    toast({
      title: 'Sincronizado com Cloudflare KV',
      description: 'Os comentários mais recentes foram carregados da nuvem.',
      variant: 'success',
    })
  } else {
    toast({
      title: 'Modo local ativo',
      description: 'API /api/comments indisponível neste ambiente. Usando armazenamento local.',
    })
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
      openCommentPopover(item.id)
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
  window.addEventListener('load', scheduleRecalculate)
  window.addEventListener('resize', scheduleRecalculate, { passive: true })
  window.visualViewport?.addEventListener('resize', scheduleRecalculate, { passive: true })
  document.addEventListener('transitionend', handleTransitionEnd, true)
  document.addEventListener('mousedown', handleDocumentMouseDown, true)
  document.addEventListener('mousemove', handleDocumentMouseMove, true)
  document.addEventListener('mouseup', handleDocumentMouseUp, true)
  document.addEventListener('click', handleDocumentClick, true)
  window.addEventListener('keydown', handleKeydown)
  document.fonts?.ready?.then(() => scheduleRecalculate())

  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => {
      queueRafRecalculate()
    })
    resizeObserver.observe(document.body)
  }

  const appRoot = document.getElementById('app')
  if ('MutationObserver' in window && appRoot) {
    mutationObserver = new MutationObserver((mutations) => {
      const relevant = mutations.some((m) => {
        const targetEl = m.target instanceof Element ? m.target : m.target?.parentElement
        return targetEl && !targetEl.closest('[data-review-ui]')
      })
      if (relevant) {
        queueRafRecalculate()
      }
    })
    mutationObserver.observe(appRoot, { childList: true, subtree: true })
  }
})

onBeforeUnmount(() => {
  cancelSelecting()
  if (rafRecalcId !== null) {
    window.cancelAnimationFrame(rafRecalcId)
    rafRecalcId = null
  }
  recalcTimers.forEach((t) => clearTimeout(t))
  window.removeEventListener('load', scheduleRecalculate)
  window.removeEventListener('resize', scheduleRecalculate)
  window.visualViewport?.removeEventListener('resize', scheduleRecalculate)
  document.removeEventListener('transitionend', handleTransitionEnd, true)
  document.removeEventListener('mousedown', handleDocumentMouseDown, true)
  document.removeEventListener('mousemove', handleDocumentMouseMove, true)
  document.removeEventListener('mouseup', handleDocumentMouseUp, true)
  document.removeEventListener('click', handleDocumentClick, true)
  window.removeEventListener('keydown', handleKeydown)
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
})
</script>

<template>
  <!-- Overlay de destaque da seção durante o modo de seleção -->
  <div v-if="isSelecting && hoveredBox" data-review-ui
    class="pointer-events-none fixed z-[40] rounded-2xl border-2 border-[#2484D6] bg-[#2484D6]/10 transition-all duration-100"
    :style="{
      top: `${hoveredBox.top}px`,
      left: `${hoveredBox.left}px`,
      width: `${hoveredBox.width}px`,
      height: `${hoveredBox.height}px`,
    }">
    <span
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#072642] text-white text-xs font-semibold shadow-md -translate-y-1/2 ml-4">
      <MessageSquarePlus class="w-3.5 h-3.5 text-[#7CC8FF]" />
      Comentar em: {{ hoveredBox.label }}
    </span>
  </div>

  <!-- Caixa de seleção por arrasto (estilo Windows) -->
  <div v-if="isSelecting && dragRect" data-review-ui
    class="pointer-events-none fixed z-[41] rounded-xl border-2 border-dashed border-[#2484D6] bg-[#2484D6]/15 shadow-xs"
    :style="{
      top: `${dragRect.top}px`,
      left: `${dragRect.left}px`,
      width: `${dragRect.width}px`,
      height: `${dragRect.height}px`,
    }">
    <span
      class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2484D6] text-white text-[11px] font-semibold -translate-y-1/2 ml-3">
      Solte para comentar nesta área
    </span>
  </div>

  <!-- Banner superior de instrução no modo de seleção -->
  <div v-if="isSelecting" data-review-ui
    class="fixed top-22 left-1/2 -translate-x-1/2 z-[45] flex items-center gap-3 rounded-full bg-[#072642] text-white pl-5 pr-2.5 py-2 shadow-[0_16px_40px_-10px_rgba(7,38,66,0.55)] border border-white/15 max-w-[92vw]">
    <MessageSquarePlus class="w-4 h-4 text-[#7CC8FF] shrink-0" />
    <span class="text-xs sm:text-sm font-medium truncate">
      Clique em um elemento ou arraste para desenhar uma caixa
    </span>
    <button type="button"
      class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer transition-colors shrink-0"
      @click="cancelSelecting">
      <X class="w-3.5 h-3.5" />
      Cancelar
    </button>
  </div>

  <!-- Caixas destacadas e balõezinhos (pins) fixados na página atual -->
  <template v-for="(comment, index) in currentPageComments" :key="comment.id">
    <!-- Caixa da área comentada (sempre sutil para caixa desenhada; destacada no hover ou quando aberta) -->
    <div v-if="
      pinPositions[comment.id]?.box &&
      (comment.text.trim().length > 0 || activeCommentId === comment.id) &&
      (pinPositions[comment.id].isCustomBox || activeCommentId === comment.id || hoveredPinId === comment.id)
    " data-review-ui :class="[
      'pointer-events-none absolute z-[39] rounded-xl border-2 transition-all duration-150',
      activeCommentId === comment.id || hoveredPinId === comment.id
        ? 'border-[#2484D6] bg-[#2484D6]/12 border-solid'
        : 'border-[#2484D6]/55 bg-[#2484D6]/5 border-dashed',
    ]" :style="{
      left: `${pinPositions[comment.id].box.left}px`,
      top: `${pinPositions[comment.id].box.top}px`,
      width: `${pinPositions[comment.id].box.width}px`,
      height: `${pinPositions[comment.id].box.height}px`,
    }"></div>

    <button v-if="pinPositions[comment.id] && (comment.text.trim().length > 0 || activeCommentId === comment.id)"
      type="button" data-review-ui
      :title="`${comment.sectionLabel}${comment.author ? ` (${comment.author})` : ''}: ${comment.text.slice(0, 80) || 'Novo comentário'}`"
      :aria-label="`Ver comentário em ${comment.sectionLabel}`" :class="[
        'absolute z-[42] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full rounded-bl-xs shadow-[0_8px_22px_-4px_rgba(7,38,66,0.45)] border-2 border-white transition-transform duration-150 cursor-pointer hover:scale-110',
        activeCommentId === comment.id
          ? 'bg-[#2484D6] text-white scale-110 ring-4 ring-[#2484D6]/25'
          : 'bg-[#072642] text-white hover:bg-[#2484D6]',
      ]" :style="{
        left: `${pinPositions[comment.id].left}px`,
        top: `${pinPositions[comment.id].top}px`,
      }" @mouseenter="hoveredPinId = comment.id" @mouseleave="hoveredPinId = null" @click.stop="togglePin(comment.id)">
      <span class="text-xs font-bold leading-none">{{ index + 1 }}</span>
    </button>
  </template>

  <!-- Popover flutuante do balãozinho ativo -->
  <div v-if="activeComment && pinPositions[activeComment.id]" data-review-ui
    class="absolute z-[46] rounded-2xl bg-white border border-[#CFE0F2] shadow-[0_20px_50px_-12px_rgba(7,38,66,0.28)] p-4 space-y-3 max-h-[78vh] overflow-y-auto"
    :style="getPopoverStyle(activeComment.id)" @click.stop>
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-[11px] font-bold uppercase tracking-wider text-[#2484D6]">Seção selecionada</p>
        <p class="text-sm font-bold text-[#072642] truncate">{{ activeComment.sectionLabel }}</p>
        <p class="text-[11px] text-[#52657A] truncate">
          Por <strong class="text-[#0D3B66]">{{ activeComment.author || 'Avaliador' }}</strong> • {{
            formatDate(activeComment.updatedAt) }}
        </p>
      </div>
      <button type="button" aria-label="Fechar comentário"
        class="p-1 rounded-lg text-[#52657A] hover:bg-[#F1F5F9] hover:text-[#072642] cursor-pointer shrink-0"
        @click="closeActivePopover">
        <X class="w-4 h-4" />
      </button>
    </div>

    <input v-model="activeCommentAuthor" type="text" placeholder="Nome de quem está avaliando..."
      class="w-full rounded-xl border border-[#E2EAF2] bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#072642] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2484D6]" />

    <BirusTextarea v-model="activeCommentText" :rows="3" auto-resize
      class="leading-5 py-2 max-h-[13.5rem] !overflow-y-auto"
      placeholder="Escreva o comentário ou mudança sugerida para esta seção..." />

    <!-- Thread & Histórico de edições -->
    <div v-if="activeComment.text.trim().length > 0 || (activeComment.thread && activeComment.thread.length > 0)"
      class="border-t border-[#E2EAF2] pt-3 space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#52657A]">
          <History class="w-3.5 h-3.5 text-[#2484D6]" />
          Thread &amp; Comentários
        </span>
        <span class="text-[11px] text-[#64748B]">
          {{ activeComment.thread?.length || 0 }} {{ (activeComment.thread?.length || 0) === 1 ? 'item' : 'itens' }}
        </span>
      </div>

      <div v-if="activeThread.length" class="space-y-2 max-h-44 overflow-y-auto pr-0.5">
        <div v-for="entry in activeThread" :key="entry.id" :class="[
          'rounded-xl px-3 py-2 text-xs space-y-1 border',
          entry.type === 'edit'
            ? 'bg-[#F8FAFC] border-dashed border-[#CBD8E6] text-[#52657A]'
            : 'bg-[#F1F7FD] border-[#DCEAF7] text-[#0B1F33]',
        ]">
          <div class="flex items-center justify-between gap-2">
            <span :class="[
              'font-semibold text-[11px]',
              entry.type === 'edit' ? 'text-[#64748B]' : 'text-[#0D3B66]',
            ]">
              {{
                entry.type === 'edit'
                  ? entry.author && entry.author !== 'Versão anterior'
                    ? `Versão anterior • ${entry.author}`
                    : 'Versão anterior'
                  : entry.author
              }}
            </span>
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] text-[#64748B]">{{ formatDate(entry.createdAt) }}</span>
              <button type="button" title="Remover da thread" class="text-[#94A3B8] hover:text-rose-600 cursor-pointer"
                @click="deleteThreadEntry(activeComment.id, entry.id)">
                <X class="w-3 h-3" />
              </button>
            </div>
          </div>
          <p
            :class="['whitespace-pre-line leading-relaxed', entry.type === 'edit' && 'italic line-through opacity-80']">
            {{ entry.text }}
          </p>
        </div>
      </div>

      <!-- Adicionar resposta na thread -->
      <div class="flex items-end gap-1.5 pt-0.5">
        <textarea ref="replyTextareaRef" v-model="replyText" rows="1" placeholder="Comentar..."
          class="flex-1 resize-none overflow-y-auto max-h-[3.75rem] rounded-xl border border-[#CBD8E6] bg-white px-3 py-1.5 text-xs leading-4 text-[#0B1F33] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2484D6]"
          @input="autoResizeReply"
          @keydown.enter.exact.prevent="handleAddReply" />
        <button type="button" title="Adicionar à thread" :disabled="!replyText.trim()"
          class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0D3B66] hover:bg-[#072642] disabled:opacity-40 text-white cursor-pointer shrink-0 transition-colors"
          @click="handleAddReply">
          <Send class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between gap-2 pt-0.5">
      <button type="button"
        class="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 px-2 py-1 rounded-lg hover:bg-rose-50 cursor-pointer"
        @click="handleRemoveComment(activeComment.id)">
        <Trash2 class="w-3.5 h-3.5" />
        Excluir
      </button>

      <BirusButton size="sm"
        class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-4 text-xs font-semibold gap-1.5 border-0"
        @click="finishActiveComment">
        <Check class="w-3.5 h-3.5" />
        Concluir
      </BirusButton>
    </div>
  </div>

  <!-- Controles flutuantes no canto inferior esquerdo -->
  <div data-review-ui class="fixed bottom-6 left-6 z-[45] flex items-center gap-2">
    <BirusButton pill :aria-label="isSelecting ? 'Cancelar seleção de seção' : 'Avaliar página e comentar em uma seção'"
      :class="[
        'h-12 px-4 sm:px-5 rounded-full text-white shadow-[0_12px_30px_-6px_rgba(7,38,66,0.45)] flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 transition-all duration-300 border border-white/20',
        isSelecting ? 'bg-[#2484D6] hover:bg-[#196BB5]' : 'bg-[#072642] hover:bg-[#0D3B66]',
      ]" @click="isSelecting ? cancelSelecting() : startSelecting()">
      <X v-if="isSelecting" class="w-4.5 h-4.5 text-white shrink-0" />
      <MessageSquarePlus v-else class="w-4.5 h-4.5 text-[#7CC8FF] shrink-0" />
      <span class="hidden sm:inline text-xs sm:text-sm font-semibold">
        {{ isSelecting ? 'Cancelar seleção' : 'Avaliar página' }}
      </span>
    </BirusButton>

    <BirusButton pill variant="outline" aria-label="Ver ou importar comentários salvos"
      class="h-12 px-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#072642] border-[#CFE0F2] shadow-[0_10px_24px_-6px_rgba(7,38,66,0.22)] flex items-center gap-1.5 cursor-pointer"
      @click="isDrawerOpen = true">
      <List class="w-4 h-4 text-[#2484D6]" />
      <span v-if="validTotalCount > 0" class="text-xs font-bold">{{ validTotalCount }}</span>
    </BirusButton>
  </div>

  <!-- Drawer com lista de todos os comentários e exportação -->
  <BirusDrawer v-model="isDrawerOpen" side="left" size="md" title="Comentários Salvos"
    description="Todos os balões de comentário registrados nas páginas do site">
    <div data-review-ui class="flex flex-col gap-4 pt-2 pb-6">
      <!-- Status da sincronização (Cloudflare KV vs Local) -->
      <div
        class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <Cloud v-if="storageMode === 'kv'" class="w-4 h-4 text-emerald-600 shrink-0" />
          <CloudOff v-else class="w-4 h-4 text-[#64748B] shrink-0" />
          <div class="min-w-0">
            <p class="text-xs font-bold text-[#072642] truncate">
              {{ storageMode === 'kv' ? 'Cloudflare KV ativo' : 'Modo local (navegador)' }}
            </p>
            <p class="text-[11px] text-[#52657A] truncate">
              <template v-if="syncStatus === 'saving'">Salvando na nuvem...</template>
              <template v-else-if="syncStatus === 'loading'">Sincronizando...</template>
              <template v-else-if="syncStatus === 'error'">Erro ao salvar no KV</template>
              <template v-else-if="storageMode === 'kv'">Sincronizado automaticamente</template>
              <template v-else>Usando localStorage (sem /api/comments)</template>
            </p>
          </div>
        </div>
        <button type="button" title="Recarregar comentários do Cloudflare KV"
          class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#CBD8E6] hover:bg-[#EAF2F8] text-[#0D3B66] text-[11px] font-semibold cursor-pointer shrink-0"
          @click="handleRefreshFromCloud">
          <RefreshCw :class="['w-3.5 h-3.5', syncStatus === 'loading' && 'animate-spin']" />
          Atualizar
        </button>
      </div>

      <p v-if="!groupedAllComments.length" class="text-xs text-center text-[#52657A] py-6">
        Nenhum comentário registrado ainda. Clique em "Avaliar página" e selecione uma seção.
      </p>

      <div v-else class="space-y-4">
        <div v-for="group in groupedAllComments" :key="group.path"
          class="rounded-2xl border border-[#E2EAF2] bg-white p-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2">
            <div class="min-w-0">
              <p class="text-sm font-bold text-[#072642] truncate">{{ group.pageTitle }}</p>
              <p class="text-[11px] text-[#52657A] truncate">{{ group.path }}</p>
            </div>
            <BirusBadge variant="secondary" class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-[11px] shrink-0">
              {{ group.items.length }}
            </BirusBadge>
          </div>

          <div v-for="item in group.items" :key="item.id"
            class="rounded-xl bg-[#F6F9FC] border border-[#E2EAF2] p-3 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#072642] truncate">
                <MessageCircle class="w-3.5 h-3.5 text-[#2484D6] shrink-0" />
                <span class="truncate">{{ item.sectionLabel }}</span>
              </span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button"
                  class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2484D6] hover:text-[#0D3B66] px-1.5 py-0.5 rounded hover:bg-white cursor-pointer"
                  @click="goToComment(item)">
                  Ver
                  <ExternalLink class="w-3 h-3" />
                </button>
                <button type="button" title="Excluir comentário"
                  class="p-1 rounded hover:bg-rose-50 text-[#94A3B8] hover:text-rose-600 cursor-pointer"
                  @click="handleRemoveComment(item.id)">
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p class="text-xs text-[#0B1F33] whitespace-pre-line leading-relaxed">
              {{ item.text }}
            </p>
            <div class="flex items-center justify-between gap-2 text-[10px] text-[#52657A]">
              <span class="truncate">
                <strong class="text-[#0D3B66]">{{ item.author || 'Avaliador' }}</strong> • {{ formatDate(item.updatedAt)
                }}
              </span>
              <span v-if="item.thread?.length"
                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#DCEAF7] text-[#0D3B66] font-semibold">
                <History class="w-2.5 h-2.5 text-[#2484D6]" />
                {{ item.thread.length }} na thread
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- <BirusSeparator label="Importar e exportar" /> -->

      <!-- <div class="rounded-2xl bg-[#F6F9FC] border border-[#E2EAF2] p-3.5 space-y-2.5">
        <p class="text-xs text-[#52657A] leading-relaxed">
          Importe um arquivo <code class="font-mono text-[#0D3B66]">.json</code> ou <code
            class="font-mono text-[#0D3B66]">.md</code> para replicar os balões nesta tela, ou exporte suas avaliações.
        </p>

        <input ref="importFileInputRef" type="file" accept=".json,.md,application/json,text/markdown,text/plain"
          class="hidden" @change="handleImportFile" />

        <BirusButton size="sm" block
          class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-xl text-xs font-semibold gap-1.5 border-0"
          @click="importFileInputRef?.click()">
          <Upload class="w-3.5 h-3.5" />
          Importar .json ou .md
        </BirusButton>

        <div class="grid grid-cols-3 gap-2">
          <BirusButton size="sm" variant="outline" :disabled="!validTotalCount" class="rounded-xl text-xs gap-1.5"
            @click="handleCopyMarkdown">
            <Copy class="w-3.5 h-3.5" />
            Copiar MD
          </BirusButton>
          <BirusButton size="sm" variant="outline" :disabled="!validTotalCount" class="rounded-xl text-xs gap-1.5"
            @click="exportMarkdownFile">
            <Download class="w-3.5 h-3.5" />
            .md
          </BirusButton>
          <BirusButton size="sm" variant="outline" :disabled="!validTotalCount" class="rounded-xl text-xs gap-1.5"
            @click="exportJsonFile">
            <Download class="w-3.5 h-3.5" />
            .json
          </BirusButton>
        </div>
      </div> -->
    </div>
  </BirusDrawer>
</template>
