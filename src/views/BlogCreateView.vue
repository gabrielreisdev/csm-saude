<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  BirusBadge,
  BirusButton,
  BirusCard,
  BirusDialog,
  BirusHeading,
  BirusInput,
  BirusSelect,
  BirusSeparator,
  BirusTextarea,
  useToast,
} from 'birus-ui'
import {
  ArrowLeft,
  Bold,
  Eye,
  Heading2,
  Heading3,
  Image as ImageIcon,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  PenLine,
  Quote,
  Redo2,
  Send,
  Underline,
  Undo2,
  Upload,
  Video,
} from '@lucide/vue'
import {
  ALL_BLOG_CATEGORIES,
  COVER_GALLERY,
  estimateReadTime,
  resolveVideoEmbed,
  sanitizePostHtml,
  slugifyTitle,
  useBlogPosts,
} from '@/composables/useBlogPosts'

const router = useRouter()
const { toast } = useToast()
const { createPost } = useBlogPosts()

const editorRef = ref(null)
const fileInputRef = ref(null)
const inlineFileInputRef = ref(null)
const inlineVideoInputRef = ref(null)
const isPreviewMode = ref(false)
const isImageModalOpen = ref(false)
const isVideoModalOpen = ref(false)
const htmlContent = ref('')
const customImageUrl = ref('')
const inlineImageUrl = ref('')
const inlineImageCaption = ref('')
const inlineVideoUrl = ref('')
const inlineVideoCaption = ref('')
let savedSelectionRange = null

const categoryOptions = ALL_BLOG_CATEGORIES.map((c) => ({
  value: c.id,
  label: c.label,
}))

const form = reactive({
  title: '',
  excerpt: '',
  categoryId: ALL_BLOG_CATEGORIES[0].id,
  author: 'Equipe Editorial CSM',
  authorRole: 'Redação CSM Saúde',
  image: COVER_GALLERY[0].url,
  tagsInput: '',
})

const slugPreview = computed(() => slugifyTitle(form.title) || 'titulo-do-artigo')
const readTimePreview = computed(() => estimateReadTime(htmlContent.value))
const sanitizedPreview = computed(() => sanitizePostHtml(htmlContent.value))

const parsedTags = computed(() =>
  form.tagsInput
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
)

function syncEditorContent() {
  if (editorRef.value) {
    htmlContent.value = editorRef.value.innerHTML
  }
}

function applyFormat(command, value = null) {
  if (isPreviewMode.value) {
    isPreviewMode.value = false
  }
  editorRef.value?.focus()
  document.execCommand(command, false, value)
  syncEditorContent()
}

function insertLink() {
  const url = window.prompt('Informe a URL do link (https://...):', 'https://')
  if (url && /^https?:\/\//i.test(url.trim())) {
    applyFormat('createLink', url.trim())
  }
}

function saveEditorSelection() {
  const sel = window.getSelection()
  if (sel && sel.rangeCount > 0 && editorRef.value?.contains(sel.anchorNode)) {
    savedSelectionRange = sel.getRangeAt(0).cloneRange()
  }
}

function openInlineImageDialog() {
  if (isPreviewMode.value) {
    isPreviewMode.value = false
  }
  saveEditorSelection()
  inlineImageUrl.value = ''
  inlineImageCaption.value = ''
  isImageModalOpen.value = true
}

function openInlineVideoDialog() {
  if (isPreviewMode.value) {
    isPreviewMode.value = false
  }
  saveEditorSelection()
  inlineVideoUrl.value = ''
  inlineVideoCaption.value = ''
  isVideoModalOpen.value = true
}

function insertNodeAtSavedSelection(node) {
  if (!editorRef.value) return
  editorRef.value.focus()

  const trailingParagraph = document.createElement('p')
  trailingParagraph.innerHTML = '<br>'

  const sel = window.getSelection()
  if (savedSelectionRange && editorRef.value.contains(savedSelectionRange.commonAncestorContainer)) {
    sel?.removeAllRanges()
    sel?.addRange(savedSelectionRange)
    savedSelectionRange.deleteContents()
    savedSelectionRange.insertNode(trailingParagraph)
    savedSelectionRange.insertNode(node)

    const nextRange = document.createRange()
    nextRange.setStart(trailingParagraph, 0)
    nextRange.collapse(true)
    sel?.removeAllRanges()
    sel?.addRange(nextRange)
  } else {
    editorRef.value.appendChild(node)
    editorRef.value.appendChild(trailingParagraph)
  }

  savedSelectionRange = null
  syncEditorContent()
}

function insertVideoIntoEditor(rawUrl, caption = '') {
  const resolved = resolveVideoEmbed(rawUrl)
  if (!resolved) {
    toast({
      title: 'Link de vídeo inválido',
      description: 'Use um link do YouTube, Vimeo ou URL direta de vídeo (.mp4 / .webm).',
      variant: 'destructive',
    })
    return
  }

  const figure = document.createElement('figure')
  figure.setAttribute('contenteditable', 'false')

  if (resolved.kind === 'iframe') {
    const wrapper = document.createElement('div')
    wrapper.className = 'csm-video-embed'
    const iframe = document.createElement('iframe')
    iframe.src = resolved.src
    iframe.title = caption.trim() || 'Vídeo incorporado'
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture')
    iframe.setAttribute('allowfullscreen', 'true')
    wrapper.appendChild(iframe)
    figure.appendChild(wrapper)
  } else {
    const video = document.createElement('video')
    video.src = resolved.src
    video.controls = true
    video.playsInline = true
    video.preload = 'metadata'
    figure.appendChild(video)
  }

  if (caption.trim()) {
    const figcaption = document.createElement('figcaption')
    figcaption.textContent = caption.trim()
    figure.appendChild(figcaption)
  }

  insertNodeAtSavedSelection(figure)
  isVideoModalOpen.value = false
}

function handleInsertInlineVideoByUrl() {
  if (!inlineVideoUrl.value.trim()) {
    toast({
      title: 'Informe a URL do vídeo',
      description: 'Cole um link do YouTube, Vimeo ou arquivo MP4/WebM.',
      variant: 'destructive',
    })
    return
  }
  insertVideoIntoEditor(inlineVideoUrl.value, inlineVideoCaption.value)
}

function handleInlineVideoUpload(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  if (!file.type.startsWith('video/')) {
    toast({
      title: 'Arquivo inválido',
      description: 'Selecione um arquivo de vídeo (MP4, WebM ou OGG).',
      variant: 'destructive',
    })
    return
  }

  if (file.size > 4 * 1024 * 1024) {
    toast({
      title: 'Vídeo muito grande para envio direto',
      description: 'Envie vídeos de até 4 MB ou cole um link do YouTube/Vimeo.',
      variant: 'destructive',
    })
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      insertVideoIntoEditor(reader.result, inlineVideoCaption.value || file.name.replace(/\.[^.]+$/, ''))
    }
  }
  reader.readAsDataURL(file)
  event.target.value = ''
}

function insertImageIntoEditor(src, caption = '') {
  if (!src || !editorRef.value) return

  editorRef.value.focus()

  const figure = document.createElement('figure')
  const img = document.createElement('img')
  img.src = src
  img.alt = caption.trim() || 'Imagem do artigo'
  figure.appendChild(img)

  if (caption.trim()) {
    const figcaption = document.createElement('figcaption')
    figcaption.textContent = caption.trim()
    figure.appendChild(figcaption)
  }

  const trailingParagraph = document.createElement('p')
  trailingParagraph.innerHTML = '<br>'

  const sel = window.getSelection()
  if (savedSelectionRange && editorRef.value.contains(savedSelectionRange.commonAncestorContainer)) {
    sel?.removeAllRanges()
    sel?.addRange(savedSelectionRange)
    savedSelectionRange.deleteContents()
    savedSelectionRange.insertNode(trailingParagraph)
    savedSelectionRange.insertNode(figure)

    const nextRange = document.createRange()
    nextRange.setStart(trailingParagraph, 0)
    nextRange.collapse(true)
    sel?.removeAllRanges()
    sel?.addRange(nextRange)
  } else {
    editorRef.value.appendChild(figure)
    editorRef.value.appendChild(trailingParagraph)
  }

  savedSelectionRange = null
  isImageModalOpen.value = false
  syncEditorContent()
}

function handleInlineImageUpload(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    toast({
      title: 'Arquivo inválido',
      description: 'Selecione uma imagem (JPG, PNG, WEBP ou GIF).',
      variant: 'destructive',
    })
    return
  }

  if (file.size > 3 * 1024 * 1024) {
    toast({
      title: 'Imagem muito grande',
      description: 'Escolha uma imagem de até 3 MB para inserir no artigo.',
      variant: 'destructive',
    })
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      insertImageIntoEditor(reader.result, inlineImageCaption.value || file.name.replace(/\.[^.]+$/, ''))
    }
  }
  reader.readAsDataURL(file)
  event.target.value = ''
}

function handleInsertInlineImageByUrl() {
  const url = inlineImageUrl.value.trim()
  if (!url) {
    toast({
      title: 'Informe a URL da imagem',
      description: 'Cole o endereço da imagem ou envie um arquivo do computador.',
      variant: 'destructive',
    })
    return
  }
  insertImageIntoEditor(url, inlineImageCaption.value)
}

function handleEditorPaste(event) {
  const items = event.clipboardData?.items
  if (!items) return

  for (const item of items) {
    if (item.type.startsWith('image/')) {
      const file = item.getAsFile()
      if (!file) continue
      event.preventDefault()
      saveEditorSelection()
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          insertImageIntoEditor(reader.result)
        }
      }
      reader.readAsDataURL(file)
      return
    }
  }
}

function handleFileUpload(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    toast({
      title: 'Arquivo inválido',
      description: 'Selecione uma imagem (JPG, PNG, WEBP ou GIF).',
      variant: 'destructive',
    })
    return
  }

  if (file.size > 3 * 1024 * 1024) {
    toast({
      title: 'Imagem muito grande',
      description: 'Escolha uma imagem de até 3 MB para salvar como capa.',
      variant: 'destructive',
    })
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      form.image = reader.result
      customImageUrl.value = ''
      toast({
        title: 'Capa atualizada!',
        description: `Imagem "${file.name}" carregada como thumbnail.`,
        variant: 'success',
      })
    }
  }
  reader.readAsDataURL(file)
}

function applyCustomImageUrl() {
  const url = customImageUrl.value.trim()
  if (!url) return
  form.image = url
}

function handlePublish() {
  syncEditorContent()

  const plainBody = htmlContent.value.replace(/<[^>]+>/g, '').trim()

  if (!form.title.trim()) {
    toast({
      title: 'Informe o título',
      description: 'O artigo precisa de um título para ser publicado.',
      variant: 'destructive',
    })
    return
  }

  if (!form.excerpt.trim()) {
    toast({
      title: 'Informe o resumo',
      description: 'Escreva uma breve chamada para aparecer nos cards do blog.',
      variant: 'destructive',
    })
    return
  }

  if (!plainBody && !htmlContent.value.includes('<img') && !htmlContent.value.includes('<iframe') && !htmlContent.value.includes('<video')) {
    toast({
      title: 'Escreva o conteúdo',
      description: 'O corpo do artigo está vazio.',
      variant: 'destructive',
    })
    return
  }

  const created = createPost({
    title: form.title,
    excerpt: form.excerpt,
    categoryId: form.categoryId,
    author: form.author,
    authorRole: form.authorRole,
    image: form.image,
    tags: parsedTags.value,
    htmlContent: htmlContent.value,
  })

  toast({
    title: 'Artigo publicado!',
    description: `"${created.title}" já está disponível no blog.`,
    variant: 'success',
  })

  router.push(`/conteudos/${created.id}`)
}
</script>

<template>
  <main class="bg-[#F8FAFC] min-h-[80vh]">
    <!-- Header compacto -->
    <section class="bg-gradient-to-br from-[#E9F3FC] via-[#F1F7FD] to-[#E4EFFA] border-b border-[#CFE0F2]">
      <div class="max-w-7xl mx-auto px-5 md:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-2">
          <RouterLink
            to="/conteudos"
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D3B66] hover:text-[#2484D6]"
          >
            <ArrowLeft class="w-3.5 h-3.5" />
            Voltar para Notícias
          </RouterLink>
          <BirusHeading as="h1" class="text-2xl sm:text-3xl font-extrabold text-[#072642]">
            Criar novo artigo
          </BirusHeading>
          <p class="text-sm text-[#3B4F66]">
            Escreva seu conteúdo, escolha a imagem de capa (thumbnail) e publique diretamente no blog.
          </p>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <BirusButton
            variant="outline"
            class="bg-white border-[#CBD8E6] text-[#0D3B66] rounded-full px-4 gap-1.5"
            @click="isPreviewMode = !isPreviewMode"
          >
            <PenLine v-if="isPreviewMode" class="w-4 h-4" />
            <Eye v-else class="w-4 h-4" />
            {{ isPreviewMode ? 'Voltar ao editor' : 'Pré-visualizar' }}
          </BirusButton>
          <BirusButton
            class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-full px-5 font-semibold gap-1.5 border-0"
            @click="handlePublish"
          >
            <Send class="w-4 h-4" />
            Publicar artigo
          </BirusButton>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Coluna principal: Título, resumo e editor de texto -->
      <div class="lg:col-span-8 space-y-6">
        <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white shadow-xs">
          <div class="p-6 space-y-5">
            <div class="space-y-1.5">
              <BirusInput
                v-model="form.title"
                label="Título do artigo"
                placeholder="Ex: Como o AMO (Atendimento Médico Online) transforma a atenção primária"
                required
              />
              <p class="text-[11px] text-[#52657A]">
                URL do artigo: <span class="font-mono text-[#0D3B66]">/conteudos/{{ slugPreview }}</span>
              </p>
            </div>

            <BirusTextarea
              v-model="form.excerpt"
              label="Resumo / Chamada do card"
              :rows="3"
              auto-resize
              required
              placeholder="Escreva um resumo curto que aparecerá na listagem do blog e no topo do artigo..."
            />

            <!-- Editor de texto rico -->
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <label class="text-sm font-medium text-[#072642]">Conteúdo do artigo</label>
                <span class="text-xs text-[#52657A]">{{ readTimePreview }}</span>
              </div>

              <div class="rounded-2xl border border-[#CBD8E6] overflow-hidden bg-white focus-within:border-[#2484D6] transition-colors">
                <!-- Barra de ferramentas -->
                <div class="flex flex-wrap items-center gap-1 px-3 py-2 bg-[#F6F9FC] border-b border-[#E2EAF2]">
                  <button
                    type="button"
                    title="Título H2"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('formatBlock', '<h2>')"
                  >
                    <Heading2 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Subtítulo H3"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('formatBlock', '<h3>')"
                  >
                    <Heading3 class="w-4 h-4" />
                  </button>

                  <span class="w-px h-5 bg-[#CBD8E6] mx-1"></span>

                  <button
                    type="button"
                    title="Negrito"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('bold')"
                  >
                    <Bold class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Itálico"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('italic')"
                  >
                    <Italic class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Sublinhado"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('underline')"
                  >
                    <Underline class="w-4 h-4" />
                  </button>

                  <span class="w-px h-5 bg-[#CBD8E6] mx-1"></span>

                  <button
                    type="button"
                    title="Lista com marcadores"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('insertUnorderedList')"
                  >
                    <List class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Lista numerada"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('insertOrderedList')"
                  >
                    <ListOrdered class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Citação"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('formatBlock', '<blockquote>')"
                  >
                    <Quote class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Inserir link"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="insertLink"
                  >
                    <Link2 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Inserir imagem no texto"
                    class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="openInlineImageDialog"
                  >
                    <ImageIcon class="w-4 h-4 text-[#2484D6]" />
                    <span class="hidden sm:inline">Imagem</span>
                  </button>
                  <button
                    type="button"
                    title="Inserir vídeo no texto"
                    class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="openInlineVideoDialog"
                  >
                    <Video class="w-4 h-4 text-[#2484D6]" />
                    <span class="hidden sm:inline">Vídeo</span>
                  </button>

                  <span class="w-px h-5 bg-[#CBD8E6] mx-1"></span>

                  <button
                    type="button"
                    title="Desfazer"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('undo')"
                  >
                    <Undo2 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Refazer"
                    class="p-1.5 rounded-lg text-[#0D3B66] hover:bg-[#EAF2F8] cursor-pointer"
                    @mousedown.prevent="applyFormat('redo')"
                  >
                    <Redo2 class="w-4 h-4" />
                  </button>
                </div>

                <!-- Área editável -->
                <div
                  v-show="!isPreviewMode"
                  ref="editorRef"
                  contenteditable="true"
                  data-placeholder="Comece a escrever seu artigo aqui... Use a barra acima para formatar títulos, negrito, listas, citações, links e inserir imagens."
                  class="blog-editor csm-prose min-h-[340px] p-5 focus:outline-none text-[#0B1F33]"
                  @input="syncEditorContent"
                  @mouseup="saveEditorSelection"
                  @keyup="saveEditorSelection"
                  @paste="handleEditorPaste"
                ></div>

                <!-- Pré-visualização -->
                <div v-if="isPreviewMode" class="min-h-[340px] p-6 bg-[#FCFDFE]">
                  <p v-if="!sanitizedPreview" class="text-sm text-[#52657A] italic">
                    Nenhum conteúdo escrito ainda para pré-visualizar.
                  </p>
                  <div v-else class="csm-prose max-w-none" v-html="sanitizedPreview"></div>
                </div>
              </div>
            </div>
          </div>
        </BirusCard>
      </div>

      <!-- Coluna lateral: Capa (thumbnail) e metadados -->
      <div class="lg:col-span-4 space-y-6">
        <!-- Capa / Thumbnail -->
        <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white shadow-xs">
          <div class="p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h2 class="text-sm font-bold text-[#072642] flex items-center gap-2">
                <ImagePlus class="w-4 h-4 text-[#2484D6]" />
                Imagem de capa (Thumbnail)
              </h2>
            </div>

            <!-- Preview 16:9 -->
            <div class="rounded-2xl overflow-hidden border border-[#E2EAF2] aspect-[16/9] bg-[#F6F9FC]">
              <img :src="form.image" alt="Prévia da capa" class="w-full h-full object-cover" />
            </div>

            <!-- Upload do dispositivo -->
            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleFileUpload"
            />
            <BirusButton
              variant="outline"
              block
              size="sm"
              class="rounded-xl border-dashed border-[#9BC2E6] text-[#0D3B66] bg-[#F6F9FC] hover:bg-[#EAF2F8] gap-2"
              @click="fileInputRef?.click()"
            >
              <Upload class="w-4 h-4" />
              Enviar imagem do computador
            </BirusButton>

            <!-- URL externa -->
            <div class="flex items-center gap-2">
              <BirusInput
                v-model="customImageUrl"
                size="sm"
                placeholder="Ou cole a URL da imagem..."
                class="flex-1"
                @keyup.enter="applyCustomImageUrl"
              />
              <BirusButton
                size="sm"
                variant="outline"
                class="rounded-xl border-[#CBD8E6] text-[#0D3B66] shrink-0"
                @click="applyCustomImageUrl"
              >
                Usar
              </BirusButton>
            </div>

            <BirusSeparator label="Ou escolha da galeria" />

            <!-- Galeria rápida -->
            <div class="grid grid-cols-4 gap-2">
              <button
                v-for="item in COVER_GALLERY"
                :key="item.url"
                type="button"
                :title="item.label"
                :class="[
                  'relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all cursor-pointer',
                  form.image === item.url
                    ? 'border-[#2484D6] ring-2 ring-[#2484D6]/30 scale-[1.02]'
                    : 'border-transparent hover:border-[#9BC2E6]',
                ]"
                @click="form.image = item.url"
              >
                <img :src="item.url" :alt="item.label" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>
        </BirusCard>

        <!-- Metadados -->
        <BirusCard padding="none" class="rounded-3xl border-[#E2EAF2] bg-white shadow-xs">
          <div class="p-5 space-y-4">
            <h2 class="text-sm font-bold text-[#072642]">Detalhes da publicação</h2>

            <BirusSelect v-model="form.categoryId" label="Categoria" :options="categoryOptions" />
            <BirusInput v-model="form.author" label="Autor" placeholder="Nome do autor" />
            <BirusInput v-model="form.authorRole" label="Cargo / Especialidade" placeholder="Ex: Diretor Técnico Médico" />

            <div class="space-y-2">
              <BirusInput
                v-model="form.tagsInput"
                label="Tags (separadas por vírgula)"
                placeholder="Ex: AMO, Atenção Primária, NR-1"
              />
              <div v-if="parsedTags.length" class="flex flex-wrap gap-1.5">
                <BirusBadge
                  v-for="tag in parsedTags"
                  :key="tag"
                  variant="secondary"
                  class="bg-[#EAF2F8] text-[#0D3B66] border-0 text-[11px]"
                >
                  {{ tag }}
                </BirusBadge>
              </div>
            </div>

            <BirusButton
              block
              class="bg-[#0D3B66] hover:bg-[#072642] text-white rounded-full font-semibold gap-2 border-0 mt-2"
              @click="handlePublish"
            >
              <Send class="w-4 h-4" />
              Publicar artigo
            </BirusButton>
          </div>
        </BirusCard>
      </div>
    </div>
    <!-- Modal para inserir imagem no corpo do artigo -->
    <BirusDialog
      v-model="isImageModalOpen"
      title="Inserir imagem no artigo"
      description="Envie uma imagem do computador, cole uma URL ou escolha da galeria"
      size="md"
      class="bg-white rounded-3xl border-[#E2EAF2]"
    >
      <div class="space-y-4 pt-2">
        <BirusInput
          v-model="inlineImageCaption"
          label="Legenda da imagem (opcional)"
          placeholder="Ex: Fluxo da triagem digital na Plataforma O Bom Doutor"
        />

        <input
          ref="inlineFileInputRef"
          type="file"
          accept="image/*"
          class="hidden"
          @change="handleInlineImageUpload"
        />
        <BirusButton
          variant="outline"
          block
          class="rounded-xl border-dashed border-[#9BC2E6] text-[#0D3B66] bg-[#F6F9FC] hover:bg-[#EAF2F8] gap-2"
          @click="inlineFileInputRef?.click()"
        >
          <Upload class="w-4 h-4" />
          Enviar imagem do computador (até 3 MB)
        </BirusButton>

        <div class="flex items-end gap-2">
          <BirusInput
            v-model="inlineImageUrl"
            label="Ou inserir por URL"
            placeholder="https://exemplo.com/imagem.webp"
            class="flex-1"
            @keyup.enter="handleInsertInlineImageByUrl"
          />
          <BirusButton
            class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-xl border-0 shrink-0"
            @click="handleInsertInlineImageByUrl"
          >
            Inserir
          </BirusButton>
        </div>

        <BirusSeparator label="Ou escolha da galeria" />

        <div class="grid grid-cols-4 gap-2">
          <button
            v-for="item in COVER_GALLERY"
            :key="`inline-${item.url}`"
            type="button"
            :title="item.label"
            class="rounded-xl overflow-hidden aspect-[4/3] border-2 border-transparent hover:border-[#2484D6] transition-all cursor-pointer"
            @click="insertImageIntoEditor(item.url, inlineImageCaption || item.label)"
          >
            <img :src="item.url" :alt="item.label" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>
    </BirusDialog>

    <!-- Modal para inserir vídeo no corpo da notícia -->
    <BirusDialog
      v-model="isVideoModalOpen"
      title="Inserir vídeo na notícia"
      description="Cole um link do YouTube, Vimeo, vídeo MP4/WebM ou envie um vídeo curto"
      size="md"
      class="bg-white rounded-3xl border-[#E2EAF2]"
    >
      <div class="space-y-4 pt-2">
        <BirusInput
          v-model="inlineVideoCaption"
          label="Legenda do vídeo (opcional)"
          placeholder="Ex: Apresentação da Plataforma O Bom Doutor"
        />

        <div class="flex items-end gap-2">
          <BirusInput
            v-model="inlineVideoUrl"
            label="Link do YouTube, Vimeo ou MP4/WebM"
            placeholder="https://www.youtube.com/watch?v=..."
            class="flex-1"
            @keyup.enter="handleInsertInlineVideoByUrl"
          />
          <BirusButton
            class="bg-[#2484D6] hover:bg-[#196BB5] text-white rounded-xl border-0 shrink-0"
            @click="handleInsertInlineVideoByUrl"
          >
            Inserir
          </BirusButton>
        </div>

        <BirusSeparator label="Ou enviar arquivo" />

        <input
          ref="inlineVideoInputRef"
          type="file"
          accept="video/mp4,video/webm,video/ogg"
          class="hidden"
          @change="handleInlineVideoUpload"
        />
        <BirusButton
          variant="outline"
          block
          class="rounded-xl border-dashed border-[#9BC2E6] text-[#0D3B66] bg-[#F6F9FC] hover:bg-[#EAF2F8] gap-2"
          @click="inlineVideoInputRef?.click()"
        >
          <Upload class="w-4 h-4" />
          Enviar vídeo do computador (MP4/WebM até 4 MB)
        </BirusButton>
        <p class="text-[11px] text-[#52657A]">
          Para vídeos maiores, recomendamos publicar no YouTube ou Vimeo e colar o link acima.
        </p>
      </div>
    </BirusDialog>
  </main>
</template>

<style scoped>
.blog-editor:empty::before {
  content: attr(data-placeholder);
  color: #94a3b8;
  pointer-events: none;
  display: block;
}

.blog-editor :deep(blockquote) {
  border-left: 3px solid #2484d6;
  padding-left: 1rem;
  color: #3b4f66;
  font-style: italic;
  margin: 1rem 0;
}

.blog-editor :deep(ol) {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
  color: #3b4f66;
}
</style>
