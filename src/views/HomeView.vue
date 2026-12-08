<script setup>
import { RouterLink } from 'vue-router'
import { courses } from '../data/courses'
import CourseCard from '../components/CourseCard.vue'

const recommended = courses.slice(0, 3)
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-inner">
        <h1 class="hero-title">课程学习站</h1>
        <p class="hero-subtitle">
          从编程到设计，循序渐进、由浅入深，陪你打好每一门基础。
        </p>
        <div class="hero-actions">
          <RouterLink to="/courses" class="btn btn-primary">浏览全部课程</RouterLink>
          <RouterLink to="/courses" class="btn btn-outline">开始学习</RouterLink>
        </div>
      </div>
    </section>

    <!-- 推荐课程 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">推荐课程</h2>
          <RouterLink to="/courses" class="section-more">查看全部课程 →</RouterLink>
        </div>
        <div class="recommended-grid">
          <CourseCard v-for="course in recommended" :key="course.id" :course="course" />
        </div>
      </div>
    </section>

    <!-- 特点 -->
    <section class="section">
      <div class="container">
        <div class="feature-grid">
          <div class="feature">
            <h3>完全免费</h3>
            <p class="text-muted">本地示例课程，无需付费，随时开始。</p>
          </div>
          <div class="feature">
            <h3>循序渐进</h3>
            <p class="text-muted">按章节组织内容，从零到一逐步深入。</p>
          </div>
          <div class="feature">
            <h3>边学边练</h3>
            <p class="text-muted">理论与实践结合，快速建立手感。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #fff;
}

.hero-inner {
  padding: 72px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

.hero-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: 1px;
}

.hero-subtitle {
  font-size: 18px;
  opacity: 0.92;
  max-width: 560px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
  flex-wrap: wrap;
}

.hero .btn-outline {
  background: transparent;
  color: #fff;
  border-color: rgba(255, 255, 255, 0.7);
}

.hero .btn-outline:hover {
  background: rgba(255, 255, 255, 0.12);
}

.section {
  margin-top: 40px;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
}

.section-more {
  color: var(--primary);
  font-weight: 500;
}

.recommended-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.feature {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.feature h3 {
  font-size: 17px;
  margin-bottom: 8px;
}

@media (max-width: 640px) {
  .hero-inner {
    padding: 48px 16px;
  }

  .hero-title {
    font-size: 30px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
