<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const manageMode = ref('self') // 'self' | 'trust'
const sliderPercent = ref(35)

const displayYield = computed(() => {
  return manageMode.value === 'self' ? 'до 5%' : 'до 18%'
})

const riskBadge = computed(() => {
  return manageMode.value === 'self' ? 'Низкий риск' : 'Умеренный риск'
})

const platforms = [
  { badge: 'FxPro', title: 'FxPro Trading Platform', desc: 'Level up with our proprietary' },
  { badge: 'MT4', title: 'FxPro MetaTrader 4', desc: 'The popular, classic solution' },
  { badge: 'MT5', title: 'FxPro MetaTrader 5', desc: 'A step-up in trading' },
  { badge: 'cT', title: 'FxPro cTrader', desc: 'A seamless, feature-rich' },
]
</script>

<template>
  <div class="bg-[#0D100F] text-white">
    <!-- Блок 1: Индивидуальный инвестиционный портфель -->
    <section id="calculator" class="mx-auto max-w-6xl px-6 py-20">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <!-- Левая часть: полукруглая шкала + переключатель режима -->
        <div class="flex flex-col items-center">
          <div class="relative flex h-44 w-72 flex-col items-center justify-end pb-4">
            <!-- Полукруглая SVG-дуга -->
            <svg class="absolute top-0 left-0 h-full w-full overflow-visible" viewBox="0 0 280 150">
              <path
                d="M 20 140 A 120 120 0 0 1 260 140"
                fill="none"
                stroke="#1F2422"
                stroke-width="10"
                stroke-linecap="round"
              />
              <path
                d="M 20 140 A 120 120 0 0 1 130 22"
                fill="none"
                stroke="#00D285"
                stroke-width="10"
                stroke-linecap="round"
              />
            </svg>

            <span class="text-xs text-neutral-400">Доходность</span>
            <p class="my-1 text-4xl font-black text-white">{{ displayYield }}</p>
            <span class="rounded-md bg-[#00D285]/15 px-3 py-0.5 text-[10px] font-bold text-[#00D285]">
              {{ riskBadge }}
            </span>
          </div>

          <!-- Зелёный ползунок -->
          <div class="mt-4 w-64">
            <input
              v-model.number="sliderPercent"
              type="range"
              min="10"
              max="100"
              class="w-full accent-[#00D285]"
            />
          </div>

          <!-- Радио-переключатели как в макете -->
          <div class="mt-5 flex flex-col gap-2.5 text-xs">
            <label
              @click="manageMode = 'self'"
              class="flex cursor-pointer items-center gap-2.5"
            >
              <span
                :class="manageMode === 'self' ? 'border-[#00D285] bg-[#00D285]/20' : 'border-neutral-600'"
                class="flex h-4 w-4 items-center justify-center rounded-full border"
              >
                <span v-if="manageMode === 'self'" class="h-2 w-2 rounded-full bg-[#00D285]"></span>
              </span>
              <span :class="manageMode === 'self' ? 'text-white font-semibold' : 'text-neutral-400'">
                Управляю деньгами сам
              </span>
            </label>

            <label
              @click="manageMode = 'trust'"
              class="flex cursor-pointer items-center gap-2.5"
            >
              <span
                :class="manageMode === 'trust' ? 'border-[#00D285] bg-[#00D285]/20' : 'border-neutral-600'"
                class="flex h-4 w-4 items-center justify-center rounded-full border"
              >
                <span v-if="manageMode === 'trust'" class="h-2 w-2 rounded-full bg-[#00D285]"></span>
              </span>
              <span :class="manageMode === 'trust' ? 'text-white font-semibold' : 'text-neutral-400'">
                Доверяю управление
              </span>
            </label>
          </div>
        </div>

        <!-- Правая часть: заголовок, текст и оранжевая кнопка -->
        <div>
          <h2 class="mb-4 text-3xl leading-tight font-extrabold md:text-4xl">
            Подберите<br />индивидуальный<br />инвестиционный<br />портфель
          </h2>
          <p class="mb-8 max-w-md text-xs leading-relaxed text-neutral-400">
            Покупайте российские и иностранные акции, облигации, валюту и другие продукты в простом и удобном мобильном приложении для iOS и Android
          </p>
          <RouterLink
            to="/cabinet"
            class="inline-block rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-9 py-3.5 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
          >
            Получить портфель
          </RouterLink>
        </div>
      </div>

      <!-- 3 крупных изумрудных показателя -->
      <div class="mt-20 grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
        <div>
          <p class="text-3xl font-black text-[#00D285] md:text-4xl">60 000</p>
          <p class="mt-1.5 text-xs text-neutral-300">Активных инвесторов</p>
        </div>
        <div>
          <p class="text-3xl font-black text-[#00D285] md:text-4xl">150+</p>
          <p class="mt-1.5 text-xs text-neutral-300">Торговых инструментов</p>
        </div>
        <div>
          <p class="text-3xl font-black text-[#00D285] md:text-4xl">183 000 USD</p>
          <p class="mt-1.5 text-xs text-neutral-300">Финансовый результат<br />одного из инвесторов</p>
        </div>
      </div>
    </section>

    <!-- Блок 2: Инвестируйте с телефона (ноутбук + 4 платформы) -->
    <section class="mx-auto max-w-6xl px-6 py-16">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="mb-4 text-3xl leading-tight font-extrabold md:text-4xl">
            Инвестируйте<br />с телефона
          </h2>
          <p class="max-w-sm text-xs leading-relaxed text-neutral-400">
            Покупайте российские и иностранные акции, облигации, валюту и другие продукты в простом и удобном мобильном приложении для iOS и Android.
          </p>
        </div>

        <!-- Визуальный мокап торгового терминала со свечами -->
        <div class="lg:col-span-7">
          <div class="rounded-2xl border border-white/15 bg-[#141817] p-5 shadow-2xl">
            <div class="mb-4 flex items-center justify-between border-b border-white/10 pb-3 text-[11px] text-neutral-400">
              <span>USD/JPY • M15 Terminal</span>
              <span class="font-bold text-[#00D285]">BUY 1.4820 • +$420.50</span>
            </div>
            <div class="flex h-44 items-end justify-between gap-2 px-2 pt-6">
              <div class="h-16 w-3 rounded-sm bg-red-500/80"></div>
              <div class="h-24 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-20 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-14 w-3 rounded-sm bg-red-500/80"></div>
              <div class="h-28 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-32 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-24 w-3 rounded-sm bg-red-500/80"></div>
              <div class="h-36 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-28 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-40 w-3 rounded-sm bg-[#00D285]"></div>
              <div class="h-32 w-3 rounded-sm bg-red-500/80"></div>
              <div class="h-36 w-3 rounded-sm bg-[#00D285]"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 4 карточки платформ снизу -->
      <div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="p in platforms"
          :key="p.title"
          class="rounded-xl border border-white/5 bg-[#151817] p-5 text-center transition hover:border-white/15"
        >
          <span class="mb-2 inline-block rounded border border-white/20 px-2 py-0.5 text-[10px] font-bold text-neutral-300">
            {{ p.badge }}
          </span>
          <h4 class="text-xs font-bold text-white">{{ p.title }}</h4>
          <p class="mt-1 text-[10px] text-neutral-500">{{ p.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Блок 3: Зеркальный блок с кнопками iOS / Android -->
    <section class="relative overflow-hidden py-24">
      <div class="pointer-events-none absolute top-1/2 left-1/4 h-72 w-72 -translate-y-1/2 rounded-full bg-[#00D285]/15 blur-[120px]"></div>

      <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div class="hidden lg:block"></div>

        <div>
          <h2 class="mb-4 text-3xl leading-tight font-extrabold md:text-4xl">
            Инвестируйте<br />с телефона
          </h2>
          <p class="mb-7 max-w-sm text-xs leading-relaxed text-neutral-400">
            Покупайте российские и иностранные акции, облигации, валюту и другие продукты в простом и удобном мобильном приложении для iOS и Android.
          </p>
          <div class="flex flex-wrap gap-3">
            <a
              href="#open-account"
              class="flex items-center gap-2 rounded-xl border border-white/15 bg-[#151817] px-5 py-3 text-xs font-semibold text-white transition hover:border-white/40"
            >
              <span></span> Скачать для iOS
            </a>
            <a
              href="#open-account"
              class="flex items-center gap-2 rounded-xl border border-white/15 bg-[#151817] px-5 py-3 text-xs font-semibold text-white transition hover:border-white/40"
            >
              <span>▶</span> Скачать для Android
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
