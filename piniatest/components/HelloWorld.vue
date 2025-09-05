<script setup lang="ts">

const { myLayer } = useAppConfig()

// Initialize store with proper error handling for SSR
const testStore = useTestStore()

// Local state for input
const newMessage = ref('')

function handleSetMessage() {
  if (newMessage.value.trim()) {
    testStore.setMessage(newMessage.value)
    newMessage.value = ''
  }
}
</script>

<template>
  <div class="container">
    <h1>Hello World!</h1>
    <pre>{{ myLayer }}</pre>
    
    <div class="pinia-demo">
      <h2>Pinia Store Demo</h2>
      
      <!-- Store State Display -->
      <div class="state-display">
        <h3>Current State:</h3>
        <p><strong>Counter:</strong> {{ testStore.counter }}</p>
        <p><strong>Double Count:</strong> {{ testStore.doubleCount }}</p>
        <p><strong>Message:</strong> {{ testStore.message }}</p>
        <p><strong>Upper Message:</strong> {{ testStore.upperMessage }}</p>
      </div>

      <!-- Counter Controls -->
      <div class="counter-controls">
        <h3>Counter Controls:</h3>
        <button @click="testStore?.increment()" class="btn btn-primary">
          + Increment
        </button>
        <button @click="testStore?.decrement()" class="btn btn-secondary">
          - Decrement
        </button>
      </div>

      <!-- Message Controls -->
      <div class="message-controls">
        <h3>Message Controls:</h3>
        <div class="input-group">
          <input 
            v-model="newMessage" 
            type="text" 
            placeholder="Enter new message..."
            @keyup.enter="handleSetMessage"
            class="input"
          />
          <button @click="handleSetMessage" class="btn btn-primary">
            Set Message
          </button>
        </div>
      </div>

      <!-- Reset Button -->
      <div class="reset-controls">
        <button @click="testStore.reset()" class="btn btn-danger">
          Reset All
        </button>
      </div>

      <!-- Store State JSON -->
      <div class="json-state">
        <h3>Raw Store State (JSON):</h3>
        <pre>{{ JSON.stringify({ 
          counter: testStore.counter, 
          message: testStore.message,
          doubleCount: testStore.doubleCount,
          upperMessage: testStore.upperMessage
        }, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.pinia-demo {
  margin-top: 30px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  padding: 20px;
  background-color: #f8fafc;
}

.state-display,
.counter-controls,
.message-controls,
.reset-controls,
.json-state {
  margin-bottom: 25px;
  padding: 15px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background-color: white;
}

.state-display p {
  margin: 8px 0;
  font-size: 16px;
}

.btn {
  padding: 8px 16px;
  margin: 5px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn-primary {
  background-color: #3b82f6;
  color: white;
}

.btn-primary:hover {
  background-color: #2563eb;
}

.btn-secondary {
  background-color: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background-color: #4b5563;
}

.btn-danger {
  background-color: #ef4444;
  color: white;
}

.btn-danger:hover {
  background-color: #dc2626;
}

.input-group {
  display: flex;
  gap: 10px;
  align-items: center;
}

.input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

.json-state pre {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.4;
}

h2 {
  color: #1f2937;
  margin-bottom: 20px;
}

h3 {
  color: #374151;
  margin-bottom: 10px;
  font-size: 16px;
}
</style>
