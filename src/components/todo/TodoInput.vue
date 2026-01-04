<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const text = ref('')

const submitTodo = () => {
  if (!text.value.trim()) return
  emit('add', text.value)
  text.value = ''
}
</script>

<template>
  <input class="todo-input" v-model="text" @keyup.enter="submitTodo" placeholder="Add a todo" />
</template>
