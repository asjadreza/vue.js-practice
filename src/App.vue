<template>
  <div :class="theme">
    <Navbar @toggle-theme="toggleTheme" :theme="theme" />
    <router-view />
    
    <!-- 🧠 Interview-ready explanation -->
    <!-- <router-view> internally uses Vue’s dynamic <component :is> to
    render the matched route component. Vue Router also exposes a script-level 
    alternative using the RouterView slot API, allowing developers to control 
    rendering, transitions, and caching behavior. -->
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Navbar from './components/Navbar.vue'

const theme = ref('light')  

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) theme.value = savedTheme
})

// What is onMounted?
// In Vue.js 3, onMounted is a lifecycle hook that runs after a component is mounted to the DOM.
// “Mounted” means the component’s HTML has been created and inserted into the browser DOM.
// onMounted runs code once, right after the component appears on the screen.

// Component lifecycle (important context)

// A Vue component roughly goes through this order:
  // 1. setup() → state & logic created
  // 2. beforeMount → about to render
  // 3. mounted → DOM is ready ✅
  // 4. updated → reactive data changes
  // 5. unmounted → component destroyed
  // 6. onMounted corresponds to step 3.

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', theme.value)
}
</script>

<style>
.light {
  --bg-color: #ffffff;
  --text-color: #000000;
  --input-bg: #ffffff;
  --input-text: #000000;
  --input-border: #cccccc;
}

.dark {
  --bg-color: #121212;
  --text-color: #ffffff;
  --input-bg: #1e1e1e;
  --input-text: #ffffff;
  --input-border: #444444;
}

.light,
.dark {
  background-color: var(--bg-color);
  color: var(--text-color);
  min-height: 100vh;
}
</style>
