<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  course: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="`/courses/${course.id}`" class="card">
    <div class="card-cover">
      <img :src="course.cover" :alt="course.name" loading="lazy" />
      <span class="card-category">{{ course.category }}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ course.name }}</h3>
      <p class="card-instructor">讲师：{{ course.instructor }}</p>
      <p class="card-desc">{{ course.description }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.15s, box-shadow 0.15s;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}

.card-cover {
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--bg);
}

.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-category {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.62);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  backdrop-filter: blur(2px);
}

.card-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
}

.card-instructor {
  font-size: 13px;
  color: var(--text-muted);
}

.card-desc {
  font-size: 13px;
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
