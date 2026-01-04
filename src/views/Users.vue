<template>
  <div class="container">
    <h1>Users</h1>

    <!-- search box -->
    <input type="text" v-model="search" placeholder="Search by name..." class="search-input" />

    <!-- loading -->
    <p v-if="loading">Loading users...</p>

    <!-- error  -->
    <p v-if="error" class="error">{{ error }}</p>

    <!-- table row  -->
    <div v-if="!loading && paginatedUsers.length" class="row space row-utils">
      <div class="col fw-bold">ID</div>
      <div class="col fw-bold">Username</div>
      <div class="col fw-bold">Name</div>
      <div class="col fw-bold">Email</div>
      <div class="col fw-bold">Company</div>
      <div class="col fw-bold">City</div>
    </div>

    <div class="row space col-utils" v-for="user in paginatedUsers" :key="user.id">
      <div class="col">{{ user.id }}</div>
      <div class="col">{{ user.username }}</div>
      <div class="col">{{ user.name }}</div>
      <div class="col">{{ user.email }}</div>
      <div class="col">{{ user.company.name }}</div>
      <div class="col">{{ user.address.city }}</div>
    </div>

    <!-- No result -->
    <p v-if="!loading && !filteredUsers.length">No users found.</p>

    <!-- Pagination  -->

    <div v-if="totalPages > 1" class="pagination">
      <button
      :disabled="currentPage === 1"
      @click="prevPage"
      >
        Prev
      </button>
      <span>
        Page {{ currentPage }} of {{ totalPages }}
      </span>
      <button
      :disabled="currentPage === totalPages"
      @click="nextPage"
      >
        Next
      </button>
    </div>


  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { fetchUsers } from '@/api/userService'

const users = ref([])
const loading = ref(false)
const error = ref('')
const search = ref('')

// pagination state 
const currentPage = ref(1)
const USERS_PER_PAGE = 5;

const loadUsers = async () => {
  loading.value = true
  error.value = ''

  try {
    users.value = await fetchUsers()
  } catch (err) {
    error.value = 'Unable to load users. Please try again.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadUsers()
})

// search logic
const filteredUsers = computed(() => {
  if (!search.value) return users.value

  return users.value.filter((user) => {
    return (
      user.name.toLowerCase().includes(search.value.toLowerCase()) ||
      user.username.toLowerCase().includes(search.value.toLowerCase())
    )
  })
})

// why computed
// computed is a Vue feature used to create reactive,
// cached values that are automatically recalculated
// when their dependent state changes.

// Benefits of using computed in Vue.js:
// Automatically updates when its dependent reactive data changes
// Cached results improve performance (re-runs only when dependencies change)
// Keeps logic declarative and easy to read
// Eliminates manual state synchronization
// Ideal for derived data like filtering, sorting, or formatting
// Produces cleaner, more maintainable, production-ready code


// Pagination logic
const totalPages = computed(() => {
  return Math.ceil(filteredUsers.value.length / USERS_PER_PAGE)
})

// Paginated users 
const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * USERS_PER_PAGE
  const end = start + USERS_PER_PAGE
  return filteredUsers.value.slice(start, end)
})

// Reset page when search changes
watch(search, () => {
  currentPage.value = 1
})

// One-line interview answer ⭐

// We reset the current page to 1 when search changes because a
// new search creates a new dataset. Keeping the old page index 
// may point to a non-existent page, causing empty or incorrect 
// UI. Resetting ensures valid pagination and correct user experience.


// ✅ Why watch is PERFECT here

  // watch is designed for exactly this:
  // “When X changes, do Y”
  // X = search
  // Y = reset currentPage
  // This is a side effect, so watch is the correct choice.

// Paginated actions
const nextPage = () => {
  if(currentPage.value < totalPages.value){
    currentPage.value++;
  }

}

const prevPage = () => {
  if(currentPage.value > 1) {
    currentPage.value--
  }
}
</script>

<style scoped>
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 12px;
  padding-right: 12px;
}

.space {
  margin: 16px 0px;
  padding: 12px 16px;
}

.row-utils {
  font-weight: bolder;
  border-bottom: 2px solid grey;
}

.col-utils {
  border-bottom: 0.5px solid rgb(56, 57, 59);
}

.fw-bold {
  font-weight: 600;
}

.search-input {
  margin: 12px 0 20px;
  padding: 8px 12px;
  width: 300px;
  max-width: 100%;
  border: 1px solid #ccc;
  border-radius: 6px;
  background-color: var(--input-bg);
  color: var(--input-text);
  border: 1px solid var(--input-border);
  outline: none;
}

.search-input::placeholder {
  color: var(--input-text);
  opacity: 0.6;
}
.search-input:focus {
  border-color: #007bff;
}

/* pagination */
.pagination {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.pagination button {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: #007bff;
  color: white;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error {
  color: red;
  margin-top: 12px;
}


/* ≥576px (sm) */
@media (min-width: 576px) {
  .container {
    max-width: 540px;
  }
}

/* ≥768px (md) */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
}

/* ≥992px (lg) */
@media (min-width: 992px) {
  .container {
    max-width: 960px;
  }
}

/* ≥1200px (xl) */
@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
  }
}

/* ≥1400px (xxl) */
@media (min-width: 1400px) {
  .container {
    max-width: 1320px;
  }
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin-left: -12px;
  margin-right: -12px;
}

.col {
  flex: 1 0 0%;
  padding-left: 12px;
  padding-right: 12px;
}
</style>
