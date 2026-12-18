<script setup>
import { ref } from 'vue'

defineProps({
  portfolio: Array,
  portfolioValue: Number,
  totalCapital: Number,
  balance: Number,
  dealsCount: Number,
})

const emit = defineEmits(['openMarket', 'deposit'])

const newGoal = ref('')
const goals = ref([
  { id: 1, text: 'Накопить подушку 100 000 ₽', done: true },
  { id: 2, text: 'Купить акции Сбербанка и Яндекса', done: false },
  { id: 3, text: 'Собрать портфель из ETF', done: false },
])

const addGoal = () => {
  if (!newGoal.value.trim()) return
  goals.value.unshift({ id: Date.now(), text: newGoal.value.trim(), done: false })
  newGoal.value = ''
}

const removeGoal = (id) => {
  goals.value = goals.value.filter((g) => g.id !== id)
}
</script>

<template>
  <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
    <!-- Колонка 1: Мои активы -->
    <div>
      <p class="mb-2.5 text-[11px] text-neutral-400">Мои активы</p>
      <div class="space-y-3">
        <div
          v-for="item in portfolio.slice(0, 2)"
          :key="item.ticker"
          class="flex items-center gap-3 rounded-2xl border border-white/5 bg-[#151817] p-3.5"
        >
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-xs font-black text-amber-400">
            {{ item.ticker.slice(0, 3) }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-xs font-bold text-white">{{ item.name }}</p>
            <p class="text-[11px] text-neutral-400">{{ item.quantity }} шт. • {{ item.avgPrice }} ₽</p>
          </div>
        </div>

        <div
          v-if="!portfolio.length"
          class="rounded-2xl border border-white/5 bg-[#151817] p-4 text-xs text-neutral-400"
        >
          Портфель пуст — купите первые акции на бирже
        </div>

        <button
          @click="emit('openMarket')"
          class="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-white/5 bg-[#151817] p-3.5 text-xs font-semibold text-white transition hover:border-white/20"
        >
          <span class="flex items-center gap-3">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">▲</span>
            Все акции
          </span>
          <span>→</span>
        </button>
      </div>
    </div>

    <!-- Колонка 2: Мятная карточка активности -->
    <div>
      <p class="mb-2.5 text-[11px] text-neutral-400">Активность сделок</p>
      <div class="flex h-212px flex-col justify-between rounded-2xl bg-linear-to-br from-[#98F5CE] to-[#6EE7B7] p-5 text-black">
        <div class="flex items-start justify-between">
          <div>
            <span class="text-[11px] font-medium text-emerald-950/70">Всего операций</span>
            <p class="text-2xl font-black">{{ dealsCount }}</p>
          </div>
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-black shadow">✓</span>
        </div>

        <div>
          <span class="text-[11px] font-medium text-emerald-950/70">Позиций в портфеле</span>
          <p class="text-base font-extrabold">{{ portfolio.length }}</p>
        </div>

        <div class="border-t border-black/10 pt-2">
          <span class="text-[11px] font-medium text-emerald-950/70">Стоимость бумаг</span>
          <p class="text-xl font-black">{{ portfolioValue.toLocaleString('ru-RU') }} ₽</p>
        </div>
      </div>
    </div>

    <!-- Колонка 3: Светло-бирюзовая карточка бюджета -->
    <div>
      <p class="mb-2.5 text-[11px] text-neutral-400">Всего бюджет</p>
      <div class="flex h-212px flex-col justify-between rounded-2xl bg-linear-to-br from-[#DCF7EE] to-[#B8ECE0] p-5 text-black">
        <div class="flex items-start justify-between">
          <div>
            <span class="text-[11px] font-medium text-teal-950/70">Общий капитал</span>
            <p class="text-2xl font-black">{{ totalCapital.toLocaleString('ru-RU') }} ₽</p>
          </div>
          <button
            @click="emit('deposit')"
            title="Пополнить на 10 000 ₽"
            class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-xs font-black shadow transition hover:scale-105"
          >
            +₽
          </button>
        </div>

        <div>
          <span class="text-[11px] font-medium text-teal-950/70">Инвестировано</span>
          <p class="text-base font-extrabold">{{ portfolioValue.toLocaleString('ru-RU') }} ₽</p>
        </div>

        <div class="border-t border-black/10 pt-2">
          <span class="text-[11px] font-medium text-teal-950/70">Свободно в работе</span>
          <p class="text-xl font-black">{{ balance.toLocaleString('ru-RU') }} ₽</p>
        </div>
      </div>
    </div>

    <!-- Колонка 4: Задачи инвестора -->
    <div>
      <p class="mb-2.5 text-[11px] text-neutral-400">Задачи инвестора</p>
      <div class="flex h-212px flex-col rounded-2xl border border-white/5 bg-[#151817] p-4">
        <form @submit.prevent="addGoal" class="mb-3">
          <input
            v-model="newGoal"
            placeholder="Введите название..."
            class="w-full rounded-xl bg-white/5 px-3 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:bg-white/10"
          />
        </form>

        <div class="flex-1 space-y-2 overflow-y-auto pr-1 text-xs">
          <div v-for="g in goals" :key="g.id" class="flex items-center justify-between gap-2">
            <label class="flex cursor-pointer items-center gap-2 truncate">
              <input v-model="g.done" type="checkbox" class="accent-[#00D285]" />
              <span :class="g.done ? 'line-through text-neutral-500' : 'text-neutral-200'" class="truncate">
                {{ g.text }}
              </span>
            </label>
            <button @click="removeGoal(g.id)" class="text-neutral-600 hover:text-red-400">✕</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
