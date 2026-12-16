import { reactive } from 'vue'

export const activeTabs = reactive({
  'fale-conosco-perfil': 'paciente',
})

const PROGRAMAS_ROUTES = {
  'visao-geral': '/programas',
  'atendimento-clinico': '/programas/atendimento-clinico',
  'corpo-saudavel': '/programas/corpo-saudavel',
  'mente-saudavel': '/programas/mente-saudavel',
  'plataforma-o-bom-doutor': '/o-bom-doutor',
  'resultados-e-evidencias': '/#feedbacks',
}

const SECTION_BASE_PATHS = {
  inicio: '/',
  'quem-somos': '/quem-somos',
  programas: '/programas',
  'o-bom-doutor': '/o-bom-doutor',
  'para-gestao-publica': '/para-gestao-publica',
  'para-empresas': '/para-empresas',
  'para-voce': '/para-voce',
  conteudos: '/conteudos',
  contato: '/contato',
  'trabalhe-conosco': '/contato?tab=trabalhe-conosco',
  'fale-conosco': '/contato',
  ouvidoria: '/ouvidoria',
}

export async function navigateToSection(router, sectionId, subSlug = null) {
  // 1. Cada programa tem sua própria página
  if (sectionId === 'programas') {
    const dest = (subSlug && PROGRAMAS_ROUTES[subSlug]) || '/programas'
    await router.push(dest)
    return
  }

  // 2. Solicite uma proposta -> /contato#formulario com perfil pré-selecionado
  if (subSlug === 'solicite-uma-proposta') {
    activeTabs['fale-conosco-perfil'] =
      sectionId === 'para-gestao-publica' ? 'gestao-publica' : 'empresas'
    await router.push({ path: '/contato', hash: '#formulario' })
    return
  }

  // 3. Trabalhe conosco -> /contato?tab=trabalhe-conosco
  if (sectionId === 'trabalhe-conosco') {
    await router.push({ path: '/contato', query: { tab: 'trabalhe-conosco' } })
    return
  }

  // 4. Demais verticais -> página própria + âncora da seção interna
  const basePath = SECTION_BASE_PATHS[sectionId] || '/'
  const hash = subSlug ? `#${subSlug}` : ''
  await router.push({ path: basePath, hash })
}

export function useSiteNavigation() {
  return {
    activeTabs,
    navigateToSection,
  }
}
