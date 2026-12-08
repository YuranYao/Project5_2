import { ref } from 'vue'

// 模拟登录状态：仅保存一个布尔标记，不保存手机号、验证码等任何敏感信息。
const STORAGE_KEY = 'course-learning-site-login'
const DEMO_NICKNAME = '演示同学'

function readInitial() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

const isLoggedIn = ref(readInitial())
const nickname = DEMO_NICKNAME

function login() {
  isLoggedIn.value = true
  try {
    localStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // localStorage 不可用时忽略，登录状态仅在当前页面生效
  }
}

function logout() {
  isLoggedIn.value = false
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // 忽略
  }
}

export function useAuth() {
  return { isLoggedIn, nickname, login, logout }
}
