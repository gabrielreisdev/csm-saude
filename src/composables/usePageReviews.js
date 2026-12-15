import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'csm_section_comments_v1'

function loadComments() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const comments = ref(loadComments())

if (typeof window !== 'undefined') {
  watch(
    comments,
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

export function usePageReviews() {
  const totalCount = computed(() => comments.value.length)

  function getCommentsForPath(path) {
    return comments.value.filter((c) => c.path === path)
  }

  function createComment({ path, pageTitle, selector, sectionLabel, relX, relY, text = '' }) {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      path,
      pageTitle: pageTitle || path,
      selector,
      sectionLabel: sectionLabel || 'Seção da página',
      relX: typeof relX === 'number' ? relX : 0.92,
      relY: typeof relY === 'number' ? relY : 24,
      text: String(text || ''),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    comments.value.push(entry)
    return entry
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
        lines.push(`*Atualizado em ${new Date(item.updatedAt).toLocaleString('pt-BR')}*`)
        lines.push('')
        lines.push(item.text.trim())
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

  return {
    comments,
    totalCount,
    getCommentsForPath,
    createComment,
    updateCommentText,
    deleteComment,
    buildMarkdownReport,
    exportMarkdownFile,
    exportJsonFile,
  }
}
