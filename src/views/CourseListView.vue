<script setup>
import { computed, ref } from 'vue'
import { courses, categories } from '../data/courses'
import CourseCard from '../components/CourseCard.vue'

const activeCategory = ref('全部')
const keyword = ref('')

// 搜索前去除首尾空格
const normalizedKeyword = computed(() => keyword.value.trim().toLowerCase())

function matchesKeyword(course) {
  const k = normalizedKeyword.value
  if (!k) return true
  const text = [course.name, course.instructor, course.description]
    .join(' ')
    .toLowerCase()
  return text.includes(k)
}

// 分类与关键词可组合使用；任一变化都会自动重新计算
const filteredCourses = computed(() => {
  return courses.filter((course) => {
    const matchCategory =
      activeCategory.value === '全部' || course.category === activeCategory.value
    return matchCategory && matchesKeyword(course)
  })
})

function clearFilters() {
  keyword.value = ''
  activeCategory.value = '全部'
}
</script>

<template>
  <div class="container page">
    <div class="page-head">
      <h1 class="page-title">课程列表</h1>
      <p class="text-muted">共 {{ filteredCourses.length }} 门课程</p>
    </div>

    <!-- 工具栏：分类筛选 + 关键词搜索 -->
    <div class="toolbar">
      <div class="tabs">
        <button
          v-for="cat in ['全部', ...categories]"
          :key="cat"
          class="tab"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="search">
        <input
          v-model="keyword"
          type="text"
          class="search-input"
          placeholder="输入课程名称关键词"
        />
        <button
          v-if="keyword"
          class="search-clear"
          aria-label="清空搜索"
          @click="keyword = ''"
        >
          ×
        </button>
      </div>
    </div>

    <!-- 课程列表 -->
    <div v-if="filteredCourses.length" class="course-grid">
      <CourseCard
        v-for="course in filteredCourses"
        :key="course.id"
        :course="course"
      />
    </div>

    <!-- 无匹配结果 -->
    <div v-else class="empty">
      <div class="empty-icon">∅</div>
      <h2 class="empty-title">未找到匹配的课程</h2>
      <p class="text-muted">试试更换关键词，或调整分类筛选条件。</p>
      <button class="btn btn-outline" @click="clearFilters">清除筛选</button>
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

/* 工具栏 */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tab {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.15s;
}

.tab:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.tab.active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.search {
  position: relative;
  flex: 1;
  min-width: 220px;
  max-width: 340px;
}

.search-input {
  width: 100%;
  padding: 9px 36px 9px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  background: var(--surface);
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.search-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.search-clear {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 18px;
  line-height: 1;
  border-radius: 50%;
}

.search-clear:hover {
  background: var(--bg);
  color: var(--text);
}

/* 列表 */
.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

/* 空状态 */
.empty {
  background: var(--surface);
  border: 1px dashed var(--border);
  border-radius: var(--radius);
  padding: 48px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-title {
  font-size: 18px;
  font-weight: 700;
}

@media (max-width: 640px) {
  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .search {
    max-width: none;
  }
}
</style>
