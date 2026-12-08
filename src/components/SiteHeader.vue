<script setup>
import { RouterLink } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const { isLoggedIn, nickname, logout } = useAuth()
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand">
        <span class="brand-badge">课</span>
        <span class="brand-name">课程学习站</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/" class="nav-link" exact-active-class="active">
          首页
        </RouterLink>
        <RouterLink to="/courses" class="nav-link" active-class="active">
          课程列表
        </RouterLink>
      </nav>

      <div class="account">
        <template v-if="isLoggedIn">
          <span class="account-name">你好，{{ nickname }}</span>
          <button class="btn btn-outline account-logout" @click="logout">
            退出登录
          </button>
        </template>
        <RouterLink v-else to="/login" class="btn btn-primary account-login">
          登录
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 18px;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--primary);
  color: #fff;
  font-size: 16px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 14px;
  border-radius: 8px;
  color: var(--text-muted);
  font-weight: 500;
  transition: color 0.15s, background-color 0.15s;
}

.nav-link:hover {
  color: var(--text);
  background: var(--bg);
}

.nav-link.active {
  color: var(--primary);
  background: var(--primary-soft);
}

.account {
  display: flex;
  align-items: center;
  gap: 10px;
}

.account-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
}

.account-logout {
  padding: 7px 14px;
  font-size: 14px;
}

.account-login {
  padding: 8px 18px;
  font-size: 14px;
}

@media (max-width: 640px) {
  .account-name {
    display: none;
  }

  .nav-link {
    padding: 8px 10px;
  }
}
</style>
