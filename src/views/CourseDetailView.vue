<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { getCourseById } from '../data/courses'

const route = useRoute()
const router = useRouter()

const course = computed(() => getCourseById(route.params.id))

function goBack() {
  router.push('/courses')
}
</script>

<template>
  <div class="container page">
    <!-- 无效课程地址 -->
    <div v-if="!course" class="not-found">
      <div class="not-found-icon">?</div>
      <h1 class="not-found-title">未找到该课程</h1>
      <p class="text-muted">
        你要访问的课程不存在或已被移除，请返回课程列表重新选择。
      </p>
      <button class="btn btn-primary" @click="goBack">返回课程列表</button>
    </div>

    <!-- 课程详情 -->
    <template v-else>
      <div class="detail-hero">
        <img class="detail-cover" :src="course.cover" :alt="course.name" />
        <div class="detail-info">
          <span class="detail-category">{{ course.category }}</span>
          <h1 class="detail-title">{{ course.name }}</h1>
          <p class="detail-instructor">讲师：{{ course.instructor }}</p>
          <p class="detail-desc">{{ course.description }}</p>
        </div>
      </div>

      <div class="detail-section">
        <div class="section-head">
          <h2 class="section-title">章节目录</h2>
          <button class="btn btn-outline" @click="goBack">返回课程列表</button>
        </div>

        <div class="chapters">
          <div v-for="chapter in course.chapters" :key="chapter.title" class="chapter">
            <h3 class="chapter-title">{{ chapter.title }}</h3>
            <ul class="lesson-list">
              <li v-for="lesson in chapter.lessons" :key="lesson" class="lesson">
                <span class="lesson-dot"></span>
                {{ lesson }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.page {
  padding: 32px 16px 48px;
}

/* 无效地址 */
.not-found {
  max-width: 460px;
  margin: 60px auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.not-found-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 32px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.not-found-title {
  font-size: 22px;
  font-weight: 700;
}

/* 详情 */
.detail-hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 28px;
  align-items: center;
}

.detail-cover {
  width: 100%;
  max-width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
}

.detail-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-category {
  align-self: flex-start;
  padding: 3px 12px;
  border-radius: 999px;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 13px;
  font-weight: 600;
}

.detail-title {
  font-size: 28px;
  font-weight: 800;
}

.detail-instructor {
  color: var(--text-muted);
}

.detail-desc {
  color: #334155;
}

.detail-section {
  margin-top: 36px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
}

.chapters {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.chapter {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow-sm);
}

.chapter-title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}

.lesson-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lesson {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #334155;
  font-size: 14px;
}

.lesson-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--primary);
  flex-shrink: 0;
}

@media (max-width: 720px) {
  .detail-hero {
    grid-template-columns: 1fr;
  }

  .detail-title {
    font-size: 24px;
  }
}
</style>
