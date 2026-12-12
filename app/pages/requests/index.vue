<script setup lang="ts">
const route = useRoute()
const router = useRouter()

// Запрос к нашему API (берёт данные с сервера)
const { data: requests, pending, error, refresh } = await useFetch('/api/requests', {
  query: computed(() => ({
    status: route.query.status || 'all',
    search: route.query.search || ''
  }))
})

// Функция для обновления URL (фильтры)
const updateQuery = (key: string, value: string) => {
  router.push({ query: { ...route.query, [key]: value } })
}

// Поле поиска с задержкой (debounce)
const searchInput = ref(route.query.search as string || '')
let timeout: any
const onSearch = () => {
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    updateQuery('search', searchInput.value)
  }, 500)
}
</script>

<template>
  <div>
    <h1>Заявки</h1>
    
    <div class="filters">
      <input 
        v-model="searchInput" 
        @input="onSearch" 
        placeholder="Поиск по названию..." 
        class="input-field"
      />
      <select 
        :value="route.query.status || 'all'" 
        @change="updateQuery('status', ($event.target as HTMLSelectElement).value)"
        class="input-field"
      >
        <option value="all">Все статусы</option>
        <option value="open">Новая</option>
        <option value="in_progress">В работе</option>
        <option value="closed">Закрыта</option>
      </select>
    </div>

    <div v-if="pending" class="skeleton-list">
      <div v-for="i in 5" :key="i" class="skeleton-row"></div>
    </div>

    <div v-else-if="error" class="error-state">
      <p>Ошибка при загрузке данных</p>
      <button @click="refresh()">Повторить запрос</button>
    </div>

    <div v-else-if="requests?.length === 0" class="empty-state">
      Ничего не найдено
    </div>

    <div v-else>
      <RequestList :requests="requests || []" />
    </div>
  </div>
</template>

<style scoped>
.filters { display: flex; gap: 10px; margin-bottom: 20px; }
.input-field { padding: 8px; border-radius: 5px; border: 1px solid #333; background: #111; color: white; }
.skeleton-row { height: 50px; background: #222; margin-bottom: 10px; border-radius: 5px; animation: pulse 1.5s infinite; }
@keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
.error-state { color: red; padding: 20px; border: 1px solid red; border-radius: 5px; }
.empty-state { padding: 20px; color: #aaa; }
</style>