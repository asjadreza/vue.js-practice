<template>
  <nav class="navbar">
    <div class="links">
      <router-link to="/"> Home </router-link>
      <router-link to="/about"> About </router-link>
    </div>

    <button @click="$emit('toggle-theme')" class="theme-btn">
      {{ theme === 'light' ? '🌙 Dark' : '☀️ Light' }}
    </button>

    <!-- 2️⃣ What is emit?
    Simple definition
    emit is used by a child component to send an event to its parent.
    Think of it as:
    “Hey parent, something happened!” -->
    <!-- How parent receives the event
    App.vue
    <Navbar
      :theme="theme"
      @toggle-theme="toggleTheme"
    />
    When Navbar emits:
    $emit("toggle-theme")
    Vue automatically calls:
    toggleTheme()
    inside App.vue. -->

    <!-- 6️⃣ Interview-ready explanation ⭐

    defineProps is used in Vue 3 Composition API to receive data from a parent 
    component in a reactive and read-only manner. emit or defineEmits is used by
    the child component to communicate back to the parent by triggering custom events. 
    This pattern enforces one-way data flow and keeps state management predictable. -->

  </nav>
</template>

<script setup>
  import { watch } from 'vue';
// 1️⃣ What is defineProps?
// Simple definition
// defineProps is used to receive data from a parent component into a child component.
// It replaces
// props: {} from Options API.
// ✅ Navbar uses the value
// ❌ Navbar cannot change it directly

const props = defineProps({
  theme: String,
})

// Why my theme still works after removing the defineProps
// ✅ Short, correct reason
// Your Navbar still works without defineProps because the prop is only used in the template, 
// and Vue automatically exposes undeclared props to the template via the
// render context.


watch(
  () => props.theme, // first arguement(initial source)
  (newTheme) => {
    console.log("Theme changed to:", newTheme);
  },  // second arguement(callback when the source chages)
  {immediate: true} // third arguement (optional)
  // third arguement can be 
    // immediate: trigger the callback immediately on watcher creation. Old value will be undefined on the first call.
    // deep: force deep traversal of the source if it is an object, so that the callback fires on deep mutations. In 3.5+, this can also be a number indicating the max traversal depth. See Deep Watchers.
    // flush: adjust the callback's flush timing. See Callback Flush Timing and watchEffect().
    // onTrack / onTrigger: debug the watcher's dependencies. See Watcher Debugging.
    // once: (3.4+) run the callback only once. The watcher is automatically stopped after the first callback run.
)

// Watch the theme 
// What is watch?

// In Vue.js, watch lets you run side effects when reactive data changes.

// Side effect = something that does NOT directly affect rendering
// (e.g. API calls, logging, localStorage, timers, analytics)

// Simple definition
// Use watch when you need to do something in response to a state change, not to compute a value for the UI.

// Interview-ready explanation ⭐

// watch in Vue is used to react to changes in reactive data and perform 
// side effects such as API calls, logging, or syncing with external systems. 
// It should not be used for deriving UI state, which is better handled by 
// computed properties.


</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #ccc;
}

.links a {
  margin-right: 16px;
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    'Fira Sans',
    'Droid Sans',
    'Helvetica Neue',
    sans-serif;
  color: #04B47E;
}

.theme-btn {
  border: none;
  padding: 8px 14px;
  cursor: pointer;
  border-radius: 6px;
  background: #007bff;
  color: white;
}
</style>
