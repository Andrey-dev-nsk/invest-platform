<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import axios from 'axios'
import PortfolioChart from '../components/cabinet/PortfolioChart.vue'
import CabinetTopGrid from '../components/cabinet/CabinetTopGrid.vue'

const router = useRouter()
const sidebarOpen = ref(false)
const activeTab = ref('overview')
const user = ref(null)
const assets = ref([])
const leads = ref([])
const depositAmount = ref(10000)

const portfolioValue = computed(() => {
  if (!user.value) return 0
  return user.value.portfolio.reduce((sum, item) => {
    const current = assets.value.find((a) => a.ticker === item.ticker)
    return sum + (current ? current.price : item.avgPrice) * item.quantity
  }, 0)
})

const totalCapital = computed(() => (user.value ? Number((user.value.balance + portfolioValue.value).toFixed(2)) : 0))

const chartPoints = computed(() => {
  const cap = totalCapital.value || 50000
  return [
    { label: '2026-01', y: 165, value: Math.round(cap * 0.72), deals: 1 },
    { label: '2026-02', y: 145, value: Math.round(cap * 0.81), deals: 3 },
    { label: '2026-03', y: 55, value: Math.round(cap * 1.06), deals: 6 },
    { label: '2026-04', y: 105, value: Math.round(cap * 0.94), deals: 4 },
    { label: '2026-05', y: 75, value: Math.round(cap * 1.02), deals: 5 },
    { label: '2026-06', y: 85, value: Math.round(cap), deals: user.value ? user.value.transactions.length : 0 },
  ]
})

const handleDeposit = async () => {
  const { data } = await axios.post(`http://localhost:4000/api/investor/${user.value._id}/deposit`, { amount: depositAmount.value })
  user.value = data
  localStorage.setItem('invest_user', JSON.stringify(data))
}

const handleTrade = async (asset, action, quantity = 1) => {
  try {
    const { data } = await axios.post(`http://localhost:4000/api/investor/${user.value._id}/trade`, {
      ticker: asset.ticker,
      name: asset.name,
      price: asset.price,
      quantity,
      action,
    })
    user.value = data
    localStorage.setItem('invest_user', JSON.stringify(data))
  } catch (err) {
    alert(err.response?.data?.message || 'Ошибка сделки')
  }
}

const autoBuildPortfolio = async () => {
  const sber = assets.value.find((a) => a.ticker === 'SBER')
  const ofz = assets.value.find((a) => a.ticker === 'OFZ26238')
  const etf = assets.value.find((a) => a.ticker === 'TMOS')
  if (sber) await handleTrade(sber, 'buy', 2)
  if (ofz) await handleTrade(ofz, 'buy', 2)
  if (etf) await handleTrade(etf, 'buy', 20)
  activeTab.value = 'overview'
}

const simulateMarketDay = async () => {
  const { data } = await axios.post('http://localhost:4000/api/assets/simulate')
  assets.value = data
}

const getOwnedQty = (ticker) => user.value?.portfolio.find((p) => p.ticker === ticker)?.quantity || 0

const logout = () => {
  localStorage.removeItem('invest_user')
  router.push('/')
}

onMounted(async () => {
  const saved = localStorage.getItem('invest_user')
  if (!saved) return router.push('/auth')
  const parsed = JSON.parse(saved)
  const [u, a, l] = await Promise.all([
    axios.get(`http://localhost:4000/api/investor/${parsed._id}`),
    axios.get('http://localhost:4000/api/assets'),
    axios.get('http://localhost:4000/api/leads'),
  ])
  user.value = u.data
  assets.value = a.data
  leads.value = l.data
})
</script>

<template>
  <div v-if="user" class="flex min-h-screen bg-[#0D100F] text-white">
    <aside :class="sidebarOpen ? 'w-56' : 'w-16'" class="flex shrink-0 flex-col justify-between border-r border-white/10 bg-[#0A0C0B] py-5 transition-all">
      <div class="space-y-2 px-2.5 text-xs">
        <button @click="sidebarOpen = !sidebarOpen" class="mb-6 flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/10">☰</button>
        <button @click="activeTab = 'overview'" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5">
          <span>📊</span><span v-if="sidebarOpen">Обзор</span>
        </button>
        <button @click="activeTab = 'market'" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5">
          <span>📈</span><span v-if="sidebarOpen">Биржа</span>
        </button>
        <button @click="activeTab = 'advisor'" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5">
          <span>🧠</span><span v-if="sidebarOpen">Советник</span>
        </button>
        <button @click="activeTab = 'leads'" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5">
          <span>📥</span><span v-if="sidebarOpen">Заявки ({{ leads.length }})</span>
        </button>
      </div>
      <button @click="logout" class="mx-2.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-neutral-500 hover:text-red-400">
        <span>🚪</span><span v-if="sidebarOpen">Выйти</span>
      </button>
    </aside>

    <div class="flex-1">
      <header class="flex items-center justify-between border-b border-white/5 px-8 py-4">
        <div class="flex items-center gap-4">
          <RouterLink to="/" class="text-xs font-black text-amber-400">LEADER CLASSIC</RouterLink>
          <button @click="activeTab = 'market'" class="rounded-xl bg-white/5 px-4 py-2 text-xs font-semibold">+ Купить активы</button>
        </div>
        <div class="flex items-center gap-4">
          <button @click="simulateMarketDay" class="rounded-xl border border-[#00D285]/40 bg-[#00D285]/10 px-4 py-2 text-xs font-bold text-[#00D285]">
            ⚡ Новый день
          </button>
          <span class="text-xs font-bold">{{ user.name }}</span>
        </div>
      </header>

      <main class="mx-auto max-w-6xl space-y-8 px-8 py-8">
        <template v-if="activeTab === 'overview'">
          <CabinetTopGrid
            :portfolio="user.portfolio"
            :portfolioValue="portfolioValue"
            :totalCapital="totalCapital"
            :balance="user.balance"
            :dealsCount="user.transactions.length"
            @openMarket="activeTab = 'market'"
            @deposit="handleDeposit"
          />
          <PortfolioChart :points="chartPoints" />
        </template>

        <div v-else-if="activeTab === 'market'" class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-black">Биржевой терминал</h2>
            <div class="flex gap-2">
              <input v-model.number="depositAmount" type="number" class="w-28 rounded-xl border border-white/10 bg-[#151817] px-3 py-2 text-xs" />
              <button @click="handleDeposit" class="rounded-xl bg-[#00D285] px-4 py-2 text-xs font-black text-black">Пополнить</button>
            </div>
          </div>
          <div v-for="a in assets" :key="a._id" class="flex items-center justify-between rounded-2xl border border-white/5 bg-[#151817] p-4">
            <div>
              <p class="text-sm font-bold"><span class="text-[#00D285]">{{ a.ticker }}</span> — {{ a.name }}</p>
              <p class="text-xs text-neutral-400">Цена: {{ a.price }} ₽ • В портфеле: {{ getOwnedQty(a.ticker) }} шт.</p>
            </div>
            <div class="flex gap-2">
              <button @click="handleTrade(a, 'buy', 1)" class="rounded-xl bg-[#00D285] px-4 py-2 text-xs font-black text-black">Купить</button>
              <button v-if="getOwnedQty(a.ticker) > 0" @click="handleTrade(a, 'sell', 1)" class="rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold">Продать</button>
            </div>
          </div>
        </div>

        <div v-else-if="activeTab === 'advisor'" class="rounded-3xl border border-white/10 bg-[#151817] p-8">
          <h2 class="text-2xl font-black">Автосборка сбалансированного портфеля</h2>
          <p class="mt-2 text-xs text-neutral-400">Свободно на счёте: <b>{{ user.balance.toLocaleString('ru-RU') }} ₽</b></p>
          <button @click="autoBuildPortfolio" class="mt-6 rounded-xl bg-[#FF6B00] px-8 py-3.5 text-xs font-bold text-white">
            Собрать портфель в один клик
          </button>
        </div>

        <div v-else class="space-y-3">
          <h2 class="text-xl font-black">Заявки с сайта ({{ leads.length }})</h2>
          <div v-for="l in leads" :key="l._id" class="flex justify-between rounded-2xl border border-white/5 bg-[#151817] p-4 text-xs">
            <span><b>{{ l.fullName }}</b> • {{ l.phone }} • {{ l.email }}</span>
            <span class="text-neutral-400">{{ new Date(l.createdAt).toLocaleDateString('ru-RU') }}</span>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
