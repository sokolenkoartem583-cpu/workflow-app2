<script setup lang="ts">
import { useRoute } from 'vue-router'
import { mockRequests } from '~/utils/mockData'

const route = useRoute()
const requestId = Number(route.params.id)
const request = mockRequests.find(r => r.id === requestId)

// Заглушка для таймлайна
const timeline = [
  { date: '2026-05-25 10:00', text: 'Заявка создана' },
  { date: '2026-05-25 10:15', text: 'Назначен исполнитель: Иван С.' },
  { date: '2026-05-26 14:30', text: 'Добавлен комментарий' }
]
</script>

<template>
  <div v-if="request" class="details-page">
    <NuxtLink to="/requests" class="back-link">← Назад к заявкам</NuxtLink>
    
    <div class="header-block">
      <h1>#{{ request.id }} - {{ request.title }}</h1>
      <span :class="['badge', request.status]">{{ request.status === 'open' ? 'Новая' : request.status === 'in_progress' ? 'В работе' : 'Закрыта' }}</span>
    </div>

    <div class="content-grid">
      <!-- Таймлайн -->
      <div class="timeline-block">
        <h2>История</h2>
        <ul class="timeline">
          <li v-for="(event, index) in timeline" :key="index">
            <div class="time">{{ event.date }}</div>
            <div class="text">{{ event.text }}</div>
          </li>
        </ul>
      </div>

      <!-- Комментарии -->
      <div class="comments-block">
        <h2>Комментарии</h2>
        <div class="comment">
          <div class="author">Иван С.</div>
          <div class="body">Проверяю доступ к почте, скоро дам ответ.</div>
        </div>
        <div class="add-comment">
          <textarea placeholder="Написать комментарий..."></textarea>
          <button class="btn-primary">Отправить</button>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <h1>Заявка не найдена</h1>
    <NuxtLink to="/requests">Вернуться к списку</NuxtLink>
  </div>
</template>

<style scoped>
.details-page { padding: 20px 0; }
.back-link { color: #a855f7; text-decoration: none; margin-bottom: 20px; display: inline-block; }
.header-block { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
.header-block h1 { font-size: 24px; margin: 0; }
.content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.timeline-block h2, .comments-block h2 { font-size: 18px; margin-bottom: 16px; }
.timeline { list-style: none; padding: 0; border-left: 2px solid #1e293b; margin-left: 8px; }
.timeline li { margin-bottom: 20px; padding-left: 20px; position: relative; }
.timeline li::before { content: ''; position: absolute; left: -6px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #a855f7; }
.time { font-size: 12px; color: #64748b; margin-bottom: 4px; }
.text { font-size: 14px; }
.comment { background: #0f1423; border: 1px solid #1e293b; padding: 16px; border-radius: 8px; margin-bottom: 16px; }
.author { font-weight: 600; font-size: 14px; margin-bottom: 8px; color: #a855f7; }
.body { font-size: 14px; }
.add-comment textarea { width: 100%; height: 80px; background: #0b0f19; border: 1px solid #1e293b; border-radius: 8px; padding: 12px; color: white; outline: none; margin-bottom: 12px; resize: vertical; }
.btn-primary { padding: 10px 20px; background: linear-gradient(90deg, #6366f1, #a855f7); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }
.badge { padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.badge.open { background: rgba(168, 85, 247, 0.1); color: #a855f7; }
.badge.in_progress { background: rgba(234, 179, 8, 0.1); color: #eab308; }
.badge.closed { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
</style>