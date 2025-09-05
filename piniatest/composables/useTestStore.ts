import { defineStore } from 'pinia'

export const useTestStore = defineStore('test', () => {
  // State
  const counter = ref(0)
  const message = ref('Hello from Pinia!')

  // Getters
  const doubleCount = computed(() => counter.value * 2)
  const upperMessage = computed(() => message.value.toUpperCase())

  // Actions
  function increment() {
    counter.value++
  }

  function decrement() {
    counter.value--
  }

  function setMessage(newMessage: string) {
    message.value = newMessage
  }

  function reset() {
    counter.value = 0
    message.value = 'Hello from Pinia!'
  }

  return {
    // State
    counter,
    message,
    // Getters
    doubleCount,
    upperMessage,
    // Actions
    increment,
    decrement,
    setMessage,
    reset
  }
})
