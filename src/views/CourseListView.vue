<script setup>
import { computed } from 'vue'
import { courses } from '../data/courses'
import CourseCard from '../components/CourseCard.vue'

const list = computed(() => courses)
</script>

<template>
  <div class="container page">
    <div class="page-head">
      <h1 class="page-title">课程列表</h1>
      <p class="text-muted">共 {{ list.length }} 门课程</p>
    </div>

    <div class="course-grid">
      <CourseCard v-for="course in list" :key="course.id" :course="course" />
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 32px 16px 48px;
}

.page-head {
  margin-bottom: 20px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 4px;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
</style>
