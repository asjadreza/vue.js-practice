<script setup>

defineProps({
  todo: Object,
})

const emit = defineEmits(['delete', 'toggle'])
</script>

<template>
  <li class="todo-item">
    <input type="checkbox" :checked="todo.completed" @change="emit('toggle')" />

    <span class="todo-text" :class="{ completed: todo.completed }">
      {{ todo.text }}
    </span>
    <button class="delete-btn" @click="emit('delete')">✕</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem;
  border-bottom: 1px solid var(--input-border);
}
.todo-text {
  flex: 1;
}
.todo-text.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.delete-btn {
  background: transparent;
  border: none;
  color: crimson;
  cursor: pointer;
  font-size: 1rem;
}
</style>
