<script setup>
import { ref, computed, watch } from 'vue'
import TodoInput from '@/components/todo/TodoInput.vue'
import TodoList from '@/components/todo/TodoList.vue'

// state
const todos = ref([])
const filter = ref('all')

// load from localstorage
const storedTodos = localStorage.getItem('todos')
if (storedTodos) {
  todos.value = JSON.parse(storedTodos)
}

// computed: filtered todos
const filteredTodos = computed(() => {
  if (filter.value === 'active') {
    return todos.value.filter((todo) => !todo.completed)
  }
  if (filter.value === 'completed') {
    return todos.value.filter((todo) => todo.completed)
  }
  return todos.value
})

watch(
  todos,
  (newTodos) => {
    localStorage.setItem('todos', JSON.stringify(newTodos))
  },
  { deep: true },
)

// methods
const addTodo = (text) => {
  todos.value.push({
    id: Date.now(),
    text,
    completed: false,
  })
}

const deleteTodo = (id) => {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}

const toggleTodo = (id) => {
  const todo = todos.value.find((todo) => todo.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}
</script>

<template>
  <div class="todo-container">
    <h1 class="todo-title">Vue 3 Todo App</h1>

    <TodoInput @add="addTodo" />

    <div class="todo-filters">
      <button @click="filter = 'all'">All</button>
      <button @click="filter = 'active'">Active</button>
      <button @click="filter = 'completed'">Completed</button>
    </div>

    <TodoList :todos="filteredTodos" @delete="deleteTodo" @toggle="toggleTodo" />
  </div>
</template>

<style scoped></style>
