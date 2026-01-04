<template>
  <div class="page">
    <router-link to="/counter-app" class="counter-link"> Go to Counter App → </router-link>
    <router-link to="/users" class="counter-link"> Go to Users List App → </router-link>
    <router-link to="/pinia-counter" class="counter-link"> Go to Pinia Counter App → </router-link>
    <router-link to="/todo-app" class="counter-link"> Go to Todo App → </router-link>
    <router-link to="/counter-timer" class="counter-link"> Go to counter timer App → </router-link>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  padding: 8px 24px;
}

.counter-link {
  display: inline-block;
  margin-top: 8px;
  text-decoration: none;
  color: #007bff;
  font-weight: 600;
}
</style>
