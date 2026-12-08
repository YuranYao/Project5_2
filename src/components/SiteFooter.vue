<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="brand-badge">课</span>
        <span>课程学习站</span>
      </div>
      <p class="footer-note">
        一个用于教学演示的本地课程网站示例 · 无真实账号与短信服务
      </p>
      <p class="footer-copy">© 2026 课程学习站</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #111827;
  color: #d1d5db;
  margin-top: 48px;
}

.footer-inner {
  padding: 28px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 16px;
  color: #fff;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--primary);
  color: #fff;
  font-size: 14px;
}

.footer-note {
  font-size: 13px;
  color: #9ca3af;
}

.footer-copy {
  font-size: 12px;
  color: #6b7280;
}
</style>
