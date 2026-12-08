<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { isLoggedIn, nickname, login, logout } = useAuth()

// 固定测试验证码（教学演示用，见 README）
const TEST_CODE = '123456'
const COUNTDOWN_SECONDS = 60
const PHONE_REGEX = /^1[3-9]\d{9}$/

const phone = ref('')
const code = ref('')
const phoneError = ref('')
const codeError = ref('')
const showTestCode = ref(false)
const countdown = ref(0)
let timer = null

function validatePhone() {
  const value = phone.value.trim()
  if (!value) {
    phoneError.value = '请输入手机号'
    return false
  }
  if (!PHONE_REGEX.test(value)) {
    phoneError.value = '请输入正确的 11 位手机号'
    return false
  }
  return true
}

function startCountdown() {
  // 先清理旧计时任务，避免重复点击产生多个计时器
  if (timer) clearInterval(timer)
  countdown.value = COUNTDOWN_SECONDS
  timer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

function handleGetCode() {
  phoneError.value = ''
  if (!validatePhone()) return
  showTestCode.value = true
  startCountdown()
}

function handleLogin() {
  phoneError.value = ''
  codeError.value = ''

  const phoneOk = validatePhone()

  const codeValue = code.value.trim()
  let codeOk = true
  if (!codeValue) {
    codeError.value = '请输入验证码'
    codeOk = false
  } else if (codeValue !== TEST_CODE) {
    codeError.value = '验证码错误'
    codeOk = false
  }

  if (!phoneOk || !codeOk) return

  login()
  router.push('/')
}

function handleLogout() {
  logout()
}

// 用户修改输入后，及时清除对应的旧错误提示
watch(phone, () => {
  phoneError.value = ''
})

watch(code, () => {
  codeError.value = ''
})

// 离开页面时清理计时任务
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="container login-page">
    <div class="login-card">
      <!-- 已登录状态 -->
      <template v-if="isLoggedIn">
        <div class="logged-in">
          <div class="avatar">👋</div>
          <h1 class="login-title">你好，{{ nickname }}</h1>
          <p class="text-muted">你已处于模拟登录状态（仅前端演示，非真实身份认证）。</p>
          <div class="actions">
            <RouterLink to="/" class="btn btn-primary">进入首页</RouterLink>
            <button class="btn btn-outline" @click="handleLogout">退出登录</button>
          </div>
        </div>
      </template>

      <!-- 登录表单 -->
      <template v-else>
        <h1 class="login-title">模拟登录</h1>
        <p class="login-sub">登录后可体验完整功能，课程浏览无需登录。</p>

        <div class="notice">
          <strong>教学演示</strong>：本页面不发送真实短信，请勿输入真实敏感信息。
        </div>

        <form class="form" @submit.prevent="handleLogin">
          <div class="field">
            <label class="field-label" for="phone">手机号</label>
            <input
              id="phone"
              v-model="phone"
              type="tel"
              class="field-input"
              :class="{ invalid: phoneError }"
              placeholder="请输入 11 位手机号"
              maxlength="11"
              autocomplete="off"
            />
            <p v-if="phoneError" class="field-error">{{ phoneError }}</p>
          </div>

          <div class="field">
            <label class="field-label" for="code">验证码</label>
            <div class="code-row">
              <input
                id="code"
                v-model="code"
                type="text"
                class="field-input code-input"
                :class="{ invalid: codeError }"
                placeholder="请输入验证码"
                maxlength="6"
                autocomplete="off"
              />
              <button
                type="button"
                class="btn btn-outline code-btn"
                :disabled="countdown > 0"
                @click="handleGetCode"
              >
                {{ countdown > 0 ? `重新获取（${countdown}s）` : '获取模拟验证码' }}
              </button>
            </div>
            <p v-if="codeError" class="field-error">{{ codeError }}</p>
            <p v-if="showTestCode" class="test-code">
              模拟验证码已发送（教学演示）：<strong>{{ TEST_CODE }}</strong>
            </p>
          </div>

          <button type="submit" class="btn btn-primary btn-block">登录</button>
        </form>

        <p class="mock-hint">
          本登录仅为前端模拟状态，不涉及真实身份认证；验证码为固定测试值
          {{ TEST_CODE }}。
        </p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  padding: 40px 16px 56px;
  display: flex;
  justify-content: center;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow);
}

.login-title {
  font-size: 24px;
  font-weight: 800;
}

.login-sub {
  color: var(--text-muted);
  font-size: 14px;
  margin: 6px 0 16px;
}

.notice {
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #9a3412;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  margin-bottom: 20px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 14px;
  font-weight: 600;
}

.field-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.field-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.field-input.invalid {
  border-color: var(--danger);
}

.field-error {
  color: var(--danger);
  font-size: 13px;
}

.code-row {
  display: flex;
  gap: 10px;
}

.code-input {
  flex: 1;
  min-width: 0;
}

.code-btn {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 10px 14px;
  font-size: 14px;
}

.test-code {
  color: var(--success);
  font-size: 13px;
}

.mock-hint {
  margin-top: 18px;
  font-size: 12px;
  color: var(--text-muted);
  text-align: center;
}

/* 已登录 */
.logged-in {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.avatar {
  font-size: 48px;
  line-height: 1;
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

@media (max-width: 480px) {
  .code-row {
    flex-direction: column;
  }

  .code-btn {
    width: 100%;
  }
}
</style>
