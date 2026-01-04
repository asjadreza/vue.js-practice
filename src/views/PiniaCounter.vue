<template>
  <div class="counter-page">
    <h1>Pinia Counter App</h1>

    <h2 class="count">Count: {{counter.count}}</h2>

    <div class="buttons">
      <button @click="counter.increment">Increase</button>
      <button @click="counter.decrement">Decrease</button>
      <button @click="counter.reset">Reset</button>
    </div>
  </div>
</template>

<script setup>
    import { useCounterStore } from '@/stores/counterStore';
    const counter = useCounterStore()
</script>

<style scoped>
    .counter-page{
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
