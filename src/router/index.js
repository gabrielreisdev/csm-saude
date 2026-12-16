import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const ContentPageView = () => import('@/views/ContentPageView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Início' },
    },

    // =========================================================================
    // 1. QUEM SOMOS (página única com 6 seções empilhadas)
    // =========================================================================
    {
      path: '/quem-somos',
      name: 'quem-somos',
      component: () => import('@/views/QuemSomosView.vue'),
      meta: { title: 'Quem somos' },
    },

    // =========================================================================
    // 2. PROGRAMAS (visão geral + página dedicada para cada programa)
    // =========================================================================
    {
      path: '/programas',
      name: 'programas-visao-geral',
      component: ContentPageView,
      meta: { title: 'Programas — Visão geral' },
    },
    {
      path: '/programas/atendimento-clinico',
      name: 'programas-pac',
      component: ContentPageView,
      meta: { title: 'Atendimento Clínico' },
    },
    {
      path: '/programas/corpo-saudavel',
      name: 'programas-pcs',
      component: ContentPageView,
      meta: { title: 'Corpo Saudável' },
    },
    {
      path: '/programas/mente-saudavel',
      name: 'programas-pms',
      component: ContentPageView,
      meta: { title: 'Mente Saudável' },
    },
    {
      path: '/programas/plataforma-o-bom-doutor',
      redirect: '/o-bom-doutor',
    },
    {
      path: '/o-bom-doutor',
      name: 'o-bom-doutor',
      component: () => import('@/views/OBomDoutorView.vue'),
      meta: { title: 'O Bom Doutor' },
    },
    {
      path: '/programas/resultados-e-evidencias',
      redirect: '/#feedbacks',
    },

    // =========================================================================
    // 3. PARA GESTÃO PÚBLICA (página própria com seções empilhadas)
    // =========================================================================
    {
      path: '/para-gestao-publica',
      name: 'para-gestao-publica',
      component: () => import('@/views/GestaoPublicaView.vue'),
      meta: { title: 'Para gestão pública' },
    },

    // =========================================================================
    // 4. PARA EMPRESAS (página própria com seções empilhadas)
    // =========================================================================
    {
      path: '/para-empresas',
      name: 'para-empresas',
      component: () => import('@/views/EmpresasView.vue'),
      meta: { title: 'Para empresas' },
    },

    // =========================================================================
    // 5. PARA VOCÊ (página própria com seções empilhadas)
    // =========================================================================
    {
      path: '/para-voce',
      name: 'para-voce',
      component: () => import('@/views/ParaVoceView.vue'),
      meta: { title: 'Para você' },
    },
    { path: '/suporte', redirect: '/o-bom-doutor#suporte-ao-aplicativo' },

    // =========================================================================
    // 6. CONTEÚDOS (página própria com Blog, Seis categorias e Imprensa empilhados)
    // =========================================================================
    {
      path: '/conteudos',
      name: 'conteudos',
      component: () => import('@/views/ConteudosView.vue'),
      meta: { title: 'Notícias' },
    },
    {
      path: '/conteudos/novo',
      name: 'conteudos-novo',
      component: () => import('@/views/BlogCreateView.vue'),
      meta: { title: 'Criar notícia — Notícias' },
    },
    { path: '/conteudos/blog', redirect: '/conteudos#blog' },
    { path: '/conteudos/categorias', redirect: '/conteudos#categorias' },
    { path: '/conteudos/imprensa', redirect: '/conteudos#imprensa' },
    {
      path: '/conteudos/:slug',
      name: 'conteudos-post',
      component: () => import('@/views/BlogPostView.vue'),
      meta: { title: 'Notícia' },
    },

    // =========================================================================
    // 7. CONTATO (página com abas Fale conosco + Trabalhe conosco)
    // =========================================================================
    {
      path: '/contato',
      name: 'contato',
      component: () => import('@/views/ContatoView.vue'),
      meta: { title: 'Contato' },
    },
    {
      path: '/fale-conosco',
      redirect: '/contato',
    },
    {
      path: '/trabalhe-conosco',
      redirect: '/contato?tab=trabalhe-conosco',
    },

    // =========================================================================
    // 9. OUVIDORIA E DADOS PESSOAIS (página dedicada fora da navtab)
    // =========================================================================
    {
      path: '/ouvidoria',
      name: 'ouvidoria',
      component: () => import('@/views/OuvidoriaView.vue'),
      meta: { title: 'Ouvidoria e dados pessoais' },
    },

    // =========================================================================
    // DOCUMENTOS LEGAIS DO RODAPÉ
    // =========================================================================
    {
      path: '/politica-de-privacidade',
      alias: ['/politica-de-privacidade/'],
      name: 'privacidade',
      component: () => import('@/views/PrivacidadeView.vue'),
      meta: { title: 'Política de Privacidade' },
    },
    {
      path: '/termos-de-uso',
      name: 'termos-de-uso',
      component: () => import('@/views/TermosView.vue'),
      meta: { title: 'Termos de uso' },
    },
    {
      path: '/termo-de-consentimento',
      name: 'termo-de-consentimento',
      component: () => import('@/views/TermosView.vue'),
      meta: { title: 'Termo de consentimento' },
    },

    // Fallback
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            top: 156,
            behavior: 'smooth',
          })
        }, 100)
      })
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  if (typeof document !== 'undefined') {
    const title = to.meta?.title ? `${to.meta.title} | CSM Saúde` : 'CSM Saúde'
    document.title = title
  }
})

export default router
