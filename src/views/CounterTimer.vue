<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const count = ref(0)

const increment = () => count.value++
const dcrement = () => count.value--
const reset = () => (count.value = 0)

// Timer
const timeLeft = ref(10) // seconds
let timerId = null

const startTimer = () => {
  if (timerId) return

  timerId = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      stopTimer()
    }
  }, 1000)
}

const stopTimer = () => {
  clearInterval(timerId)
  timerId = null
}

const rsetTimer = () => {
  stopTimer()
  timeLeft.value = 10
}

// lifecycle hooks
// runs when the component is mounted to DOM
onMounted(() => {
  console.log('CounterTimer component is mounted')
})

// runs just before component is destroyed
onUnmounted(() => {
  stopTimer()
  console.log('CounterTimer component is unmounted')
})
</script>

<template>
  <div class="ct-container">
    <h1 class="title">counter & Timer App</h1>

    <!-- counter section  -->
    <section class="card">
      <h2>Countdown Timer</h2>
      <p class="value">{{ timeLeft }}s</p>

      <div class="actions">
        <button @click="startTimer">Start</button>
        <button @click="stopTimer">Stop</button>
        <button @click="rsetTimer">Reset</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ct-container {
  max-width: 500px;
  margin: 3rem auto;
  padding: 1.5rem;
  color: var(--text-color);
}

.title {
  text-align: center;
  margin-bottom: 2rem;
}

/* card */
.card {
  background-color: var(--input-bg);
  border: 1 px solid var(--input-border);
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.value {
  font-size: 2.5rem;
  margin: 1rem auto;
}

/* buttons  */
.actions {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
}

.actions button {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid var(--input-border);
  background: transparent;
  color: var(--text-color);
  cursor: pointer;
}

.actions button:hover {
  opacity: 0.8;
}
</style>
