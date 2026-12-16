import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'csm_section_comments_v1'
const AUTHOR_STORAGE_KEY = 'csm_review_author_v1'
const API_ENDPOINT = import.meta.env.VITE_COMMENTS_API_URL || '/api/comments'

function loadSavedAuthor() {
  if (typeof window === 'undefined') return ''
  try {
    return window.localStorage.getItem(AUTHOR_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

  function loadLocalComments() {
    if (typeof window === 'undefined') return []
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  const comments = ref(loadLocalComments())
  const savedAuthor = ref(loadSavedAuthor())
  const storageMode = ref('local') // 'kv' | 'local'
  const syncStatus = ref('idle') // 'idle' | 'loading' | 'saving' | 'synced' | 'error'

  let hasInitializedRemote = false
  let isHydratingFromRemote = false
  let saveDebounceTimer = null

  function normalizeThread(rawThread) {
    if (!Array.isArray(rawThread)) return []
    return rawThread
      .filter((entry) => entry && typeof entry === 'object' && String(entry.text || '').trim().length > 0)
      .map((entry, idx) => ({
        id: String(entry.id || `th-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`),
        type: entry.type === 'edit' ? 'edit' : 'reply',
        author: String(entry.author || (entry.type === 'edit' ? 'Versão anterior' : 'Avaliador')),
        text: String(entry.text).trim(),
        createdAt: entry.createdAt || new Date().toISOString(),
      }))
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
  }

  function normalizeImportedItem(raw, index = 0) {
    if (!raw || typeof raw !== 'object') return null
    const text = String(raw.text ?? raw.note ?? raw.comment ?? '').trim()
    if (!text) return null

    const path = String(raw.path || '/').trim() || '/'
    const now = new Date().toISOString()

    return {
      id: String(raw.id || `imp-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`),
      path: path.startsWith('/') ? path : `/${path}`,
      pageTitle: String(raw.pageTitle || path),
      selector: String(raw.selector || ''),
      sectionLabel: String(raw.sectionLabel || 'Seção da página'),
      relX: typeof raw.relX === 'number' && Number.isFinite(raw.relX) ? raw.relX : 0.9,
      relY: typeof raw.relY === 'number' && Number.isFinite(raw.relY) ? raw.relY : 28 + (index % 5) * 44,
      box:
        raw.box && typeof raw.box === 'object'
          ? typeof raw.box.relLeft === 'number' &&
            typeof raw.box.relTop === 'number' &&
            typeof raw.box.relWidth === 'number' &&
            typeof raw.box.relHeight === 'number'
            ? {
              relLeft: raw.box.relLeft,
              relTop: raw.box.relTop,
              relWidth: raw.box.relWidth,
              relHeight: raw.box.relHeight,
            }
            : typeof raw.box.left === 'number' &&
              typeof raw.box.top === 'number' &&
              typeof raw.box.width === 'number' &&
              typeof raw.box.height === 'number'
              ? {
                left: raw.box.left,
                top: raw.box.top,
                width: raw.box.width,
                height: raw.box.height,
              }
              : null
          : null,
      text,
      author: String(raw.author || '').trim(),
      thread: normalizeThread(raw.thread),
      createdAt: raw.createdAt || now,
      updatedAt: raw.updatedAt || now,
    }
  }

  async function fetchRemoteComments() {
    if (typeof window === 'undefined') return false
    syncStatus.value = 'loading'
    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      })
      if (!res.ok) {
        storageMode.value = 'local'
        syncStatus.value = 'idle'
        return false
      }
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('application/json')) {
        storageMode.value = 'local'
        syncStatus.value = 'idle'
        return false
      }

      const data = await res.json()
      const remoteList = Array.isArray(data) ? data : Array.isArray(data?.comments) ? data.comments : []
      const normalized = remoteList.map((item, idx) => normalizeImportedItem(item, idx)).filter(Boolean)

      isHydratingFromRemote = true
      comments.value = normalized
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
      } catch {
        // Ignore storage quota errors
      }
      isHydratingFromRemote = false

      storageMode.value = 'kv'
      syncStatus.value = 'synced'
      return true
    } catch {
      storageMode.value = 'local'
      syncStatus.value = 'idle'
      return false
    }
  }

  async function pushRemoteComments(list) {
    if (typeof window === 'undefined' || storageMode.value !== 'kv') return
    syncStatus.value = 'saving'
    try {
      const payload = list.filter((c) => c.text && c.text.trim().length > 0)
      const res = await fetch(API_ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comments: payload }),
      })
      if (!res.ok) {
        syncStatus.value = 'error'
        return
      }
      syncStatus.value = 'synced'
    } catch {
      syncStatus.value = 'error'
    }
  }

  function scheduleRemoteSave(list) {
    if (storageMode.value !== 'kv') return
    clearTimeout(saveDebounceTimer)
    syncStatus.value = 'saving'
    saveDebounceTimer = setTimeout(() => {
      pushRemoteComments(list)
    }, 600)
  }

  if (typeof window !== 'undefined') {
    watch(savedAuthor, (next) => {
      try {
        window.localStorage.setItem(AUTHOR_STORAGE_KEY, next)
      } catch {
        // Ignore storage quota errors
      }
    })

    watch(
      comments,
      (next) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // Ignore storage quota errors
        }
        if (!isHydratingFromRemote && storageMode.value === 'kv') {
          scheduleRemoteSave(next)
        }
      },
      { deep: true }
    )
  }

  export function usePageReviews() {
    if (typeof window !== 'undefined' && !hasInitializedRemote) {
      hasInitializedRemote = true
      fetchRemoteComments()
    }

    const totalCount = computed(() => comments.value.length)

    function getCommentsForPath(path) {
      return comments.value.filter((c) => c.path === path)
    }

    function createComment({ path, pageTitle, selector, sectionLabel, relX, relY, box = null, author = '', text = '' }) {
      const cleanAuthor = String(author || savedAuthor.value || '').trim()
      if (cleanAuthor) {
        savedAuthor.value = cleanAuthor
      }
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        path,
        pageTitle: pageTitle || path,
        selector: selector || '',
        sectionLabel: sectionLabel || 'Seção da página',
        relX: typeof relX === 'number' ? relX : 0.92,
        relY: typeof relY === 'number' ? relY : 24,
        box: box && typeof box === 'object' ? { ...box } : null,
        author: cleanAuthor,
        text: String(text || ''),
        thread: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      comments.value.push(entry)
      return entry
    }

    function updateCommentAuthor(id, author) {
      const item = comments.value.find((c) => c.id === id)
      if (!item) return
      const clean = String(author ?? '')
      item.author = clean
      if (clean.trim()) {
        savedAuthor.value = clean.trim()
      }
      item.updatedAt = new Date().toISOString()
    }

    function addThreadEntry(commentId, { type = 'reply', author = '', text = '' }) {
      const cleanText = String(text || '').trim()
      if (!cleanText) return null

      const item = comments.value.find((c) => c.id === commentId)
      if (!item) return null

      if (!Array.isArray(item.thread)) {
        item.thread = []
      }

      const cleanAuthor = String(author || '').trim()
      if (type === 'reply' && cleanAuthor) {
        savedAuthor.value = cleanAuthor
      }

      const entry = {
        id: `th-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: type === 'edit' ? 'edit' : 'reply',
        author: cleanAuthor || (type === 'edit' ? 'Versão anterior' : savedAuthor.value || 'Avaliador'),
        text: cleanText,
        createdAt: new Date().toISOString(),
      }

      item.thread.unshift(entry)
      item.updatedAt = new Date().toISOString()
      return entry
    }

    function deleteThreadEntry(commentId, entryId) {
      const item = comments.value.find((c) => c.id === commentId)
      if (!item || !Array.isArray(item.thread)) return
      item.thread = item.thread.filter((e) => e.id !== entryId)
      item.updatedAt = new Date().toISOString()
    }

    function updateCommentText(id, text) {
      const item = comments.value.find((c) => c.id === id)
      if (!item) return
      item.text = String(text ?? '')
      item.updatedAt = new Date().toISOString()
    }

    function deleteComment(id) {
      comments.value = comments.value.filter((c) => c.id !== id)
    }

    function buildMarkdownReport() {
      const valid = comments.value.filter((c) => c.text.trim().length > 0)
      if (!valid.length) {
        return '# Comentários por Seção — CSM Saúde\n\nNenhum comentário registrado.'
      }

      const grouped = new Map()
      for (const item of valid) {
        if (!grouped.has(item.path)) {
          grouped.set(item.path, { title: item.pageTitle, items: [] })
        }
        grouped.get(item.path).items.push(item)
      }

      const lines = [
        '# Comentários por Seção — CSM Saúde',
        `Exportado em: ${new Date().toLocaleString('pt-BR')}`,
        '',
      ]

      for (const [path, group] of grouped.entries()) {
        lines.push(`## ${group.title} (\`${path}\`)`)
        lines.push('')
        group.items.forEach((item, idx) => {
          lines.push(`### ${idx + 1}. ${item.sectionLabel}`)
          const authorLabel = item.author ? `Por ${item.author} • ` : ''
          lines.push(`*${authorLabel}Atualizado em ${new Date(item.updatedAt).toLocaleString('pt-BR')}*`)
          lines.push(
            `<!-- csm-pin:${JSON.stringify({
              id: item.id,
              selector: item.selector,
              relX: item.relX,
              relY: item.relY,
              box: item.box || null,
              author: item.author || '',
              thread: Array.isArray(item.thread) ? item.thread : [],
            })} -->`
          )
          lines.push('')
          lines.push(item.text.trim())
          if (Array.isArray(item.thread) && item.thread.length) {
            lines.push('')
            lines.push('**Thread / Histórico:**')
            for (const entry of item.thread) {
              const tag =
                entry.type === 'edit'
                  ? entry.author && entry.author !== 'Versão anterior'
                    ? `Versão anterior (${entry.author})`
                    : 'Versão anterior'
                  : entry.author
              lines.push(`- *${tag}* (${new Date(entry.createdAt).toLocaleString('pt-BR')}): ${entry.text.replace(/\n+/g, ' ')}`)
            }
          }
          lines.push('')
        })
      }

      return lines.join('\n')
    }

    function downloadFile(filename, content, mimeType) {
      const blob = new Blob([content], { type: mimeType })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }

    function exportMarkdownFile() {
      downloadFile('comentarios-csm-saude.md', buildMarkdownReport(), 'text/markdown;charset=utf-8')
    }

    function exportJsonFile() {
      const valid = comments.value.filter((c) => c.text.trim().length > 0)
      downloadFile('comentarios-csm-saude.json', JSON.stringify(valid, null, 2), 'application/json;charset=utf-8')
    }

    function parseMarkdownComments(mdText) {
      const lines = String(mdText || '').replace(/\r\n/g, '\n').split('\n')
      const parsed = []

      let currentPath = '/'
      let currentPageTitle = 'Início'
      let currentItem = null

      function flushCurrent() {
        if (!currentItem) return
        const body = currentItem.bodyLines.join('\n').trim()
        if (body) {
          const normalized = normalizeImportedItem(
            {
              id: currentItem.meta?.id,
              path: currentPath,
              pageTitle: currentPageTitle,
              selector: currentItem.meta?.selector || '',
              sectionLabel: currentItem.sectionLabel,
              relX: currentItem.meta?.relX,
              relY: currentItem.meta?.relY,
              box: currentItem.meta?.box || null,
              author: currentItem.meta?.author || '',
              thread: currentItem.meta?.thread || [],
              text: body.replace(/\n*\*\*Thread \/ Histórico:\*\*[\s\S]*$/m, '').trim(),
            },
            parsed.length
          )
          if (normalized) parsed.push(normalized)
        }
        currentItem = null
      }

      for (const line of lines) {
        const pageMatch = line.match(/^##\s+(.+?)\s+\(`([^`]+)`\)\s*$/)
        if (pageMatch) {
          flushCurrent()
          currentPageTitle = pageMatch[1].trim()
          currentPath = pageMatch[2].trim()
          continue
        }

        const sectionMatch = line.match(/^###\s+(?:\d+\.\s*)?(.+?)\s*$/)
        if (sectionMatch) {
          flushCurrent()
          currentItem = {
            sectionLabel: sectionMatch[1].trim(),
            meta: null,
            bodyLines: [],
          }
          continue
        }

        if (!currentItem) {
          if (
            currentPath &&
            line.trim() &&
            !line.startsWith('#') &&
            !line.startsWith('Exportado em:') &&
            !line.startsWith('*Atualizado em')
          ) {
            currentItem = {
              sectionLabel: currentPageTitle,
              meta: null,
              bodyLines: [line],
            }
          }
          continue
        }

        const metaMatch = line.match(/^<!--\s*csm-pin:(\{.*\})\s*-->$/)
        if (metaMatch) {
          try {
            currentItem.meta = JSON.parse(metaMatch[1])
          } catch {
            // Ignore malformed metadata
          }
          continue
        }

        if (/^\*(?:Por .+? • )?Atualizado em .+\*$/.test(line.trim())) {
          continue
        }

        currentItem.bodyLines.push(line)
      }

      flushCurrent()
      return parsed
    }

    function importCommentsFromText(content, filename = '') {
      const raw = String(content || '').trim()
      if (!raw) return 0

      let imported = []
      const isJson = filename.toLowerCase().endsWith('.json') || raw.startsWith('[') || raw.startsWith('{')

      if (isJson) {
        const data = JSON.parse(raw)
        const list = Array.isArray(data) ? data : Array.isArray(data?.comments) ? data.comments : [data]
        imported = list.map((item, idx) => normalizeImportedItem(item, idx)).filter(Boolean)
      } else {
        imported = parseMarkdownComments(raw)
      }

      if (!imported.length) return 0

      const byId = new Map(comments.value.map((c) => [c.id, c]))
      for (const item of imported) {
        byId.set(item.id, item)
      }
      comments.value = Array.from(byId.values())
      return imported.length
    }

    return {
      comments,
      savedAuthor,
      totalCount,
      storageMode,
      syncStatus,
      refreshFromCloud: fetchRemoteComments,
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
    }
  }
