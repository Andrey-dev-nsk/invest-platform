<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const isLogin = ref(false)
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')

const handleSubmit = async () => {
  error.value = ''
  try {
    const url = isLogin.value
      ? 'http://localhost:4000/api/auth/login'
      : 'http://localhost:4000/api/auth/register'

    const payload = isLogin.value
      ? { email: email.value, password: password.value }
      : { name: name.value, email: email.value, password: password.value }

    const { data } = await axios.post(url, payload)
    localStorage.setItem('invest_user', JSON.stringify(data.user))
    router.push('/cabinet')
  } catch (err) {
    error.value = err.response?.data?.message || 'Ошибка авторизации'
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-[#0B0D0E] px-6 text-white">
    <div class="w-full max-w-md rounded-3xl border border-white/10 bg-[#14171A] p-8 shadow-2xl">
      <RouterLink to="/" class="mb-6 inline-block text-xs text-neutral-400 hover:text-white">
        ← На главную
      </RouterLink>

      <h1 class="mb-2 text-2xl font-black">
        {{ isLogin ? 'Вход в кабинет инвестора' : 'Открытие брокерского счёта' }}
      </h1>
      <p class="mb-6 text-xs text-neutral-400">
        {{ isLogin ? 'Введите данные вашего аккаунта' : 'Начислим 50 000 ₽ на стартовый демо-счёт сразу после регистрации' }}
      </p>

      <p v-if="error" class="mb-4 rounded-xl bg-red-500/15 p-3 text-xs font-bold text-red-400">
        {{ error }}
      </p>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <input
          v-if="!isLogin"
          v-model="name"
          type="text"
          required
          placeholder="Ваше имя"
          class="w-full rounded-xl border border-white/10 bg-[#0B0D0E] px-4 py-3 text-sm outline-none focus:border-[#00D285]"
        />
        <input
          v-model="email"
          type="email"
          required
          placeholder="Email"
          class="w-full rounded-xl border border-white/10 bg-[#0B0D0E] px-4 py-3 text-sm outline-none focus:border-[#00D285]"
        />
        <input
          v-model="password"
          type="password"
          required
          placeholder="Пароль"
          class="w-full rounded-xl border border-white/10 bg-[#0B0D0E] px-4 py-3 text-sm outline-none focus:border-[#00D285]"
        />
        <button
          type="submit"
          class="w-full rounded-xl bg-[#00D285] py-3.5 text-sm font-black text-black transition hover:bg-[#00b874]"
        >
          {{ isLogin ? 'Войти' : 'Открыть счёт и получить 50 000 ₽' }}
        </button>
      </form>

      <button
        @click="isLogin = !isLogin"
        class="mt-6 w-full text-center text-xs text-neutral-400 hover:text-white"
      >
        {{ isLogin ? 'Нет счёта? Зарегистрироваться' : 'Уже есть счёт? Войти' }}
      </button>
    </div>
  </div>
</template>
