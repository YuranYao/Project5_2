<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container not-found">
    <div class="not-found-code">404</div>
    <h1 class="not-found-title">页面不存在</h1>
    <p class="text-muted">你访问的地址不存在，可能已被移动或删除。</p>
    <RouterLink to="/" class="btn btn-primary">返回首页</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  padding: 48px 16px;
}

.not-found-code {
  font-size: 72px;
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
}

.not-found-title {
  font-size: 22px;
  font-weight: 700;
}
</style>
