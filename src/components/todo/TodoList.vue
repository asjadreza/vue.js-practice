<script setup>
import TodoItem from './TodoItem.vue'
// defineProps({
//   todos: Array,
// })

// const props = defineProps({
//   todos: {
//     type: Array,
//     required: true
//   }
// })

const { todos } = defineProps({
  todos: Array,
})

// console.log(todos)

const emit = defineEmits(['delete', 'toggle'])
</script>

<template>
  <ul class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @delete="emit('delete', todo.id)"
      @toggle="emit('toggle', todo.id)"
    />
  </ul>
</template>

<style scoped>
.todo-list {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
}
</style>
