import { ref } from 'vue'

const isContactOpen = ref(false)
const preselectedTopic = ref('clinico')

export function useContactModal() {
  function openContactModal(topic = '') {
    if (typeof topic === 'string' && topic) {
      preselectedTopic.value = topic
    }
    isContactOpen.value = true
  }

  function closeContactModal() {
    isContactOpen.value = false
  }

  return {
    isContactOpen,
    preselectedTopic,
    openContactModal,
    closeContactModal,
  }
}
