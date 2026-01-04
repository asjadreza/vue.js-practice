<template>
  <div class="counter-page">
    <h1>Counter App (Play)</h1>

    <h2 class="count">Count: {{ count }}</h2>

    <div class="buttons">
      <button @click="increase">Increase</button>
      <button @click="decrease">Decrease</button>
      <button @click="reset">Reset</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)

const increase = () => {
  count.value++
}

const decrease = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}
</script>

<style scoped>
.counter-page {
  padding: 24px;
  text-align: center;
}

.count {
  font-size: 48px;
  margin: 20px 0;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}

button {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  background-color: #007bff;
  color: white;
}
</style>
