<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

// Живой таймер промо-акции (27д : 07ч : 40м : 49с)
const timeLeft = ref({ days: 27, hours: 7, minutes: 40, seconds: 49 })
const mobileMenuOpen = ref(false)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    if (timeLeft.value.seconds > 0) {
      timeLeft.value.seconds--
    } else {
      timeLeft.value.seconds = 59
      if (timeLeft.value.minutes > 0) timeLeft.value.minutes--
    }
  }, 1000)
})

onUnmounted(() => clearInterval(timer))

const brands = [
  { name: 'TESLA', logo: 'TESLA', percent: '+83.97%', profit: '+72.000₽', offset: 'mt-6' },
  { name: 'amazon', logo: 'amazon', percent: '+4.11%', profit: '+72.000₽', offset: 'mt-0' },
  { name: 'Apple', logo: '', percent: '+26.36%', profit: '+72.000₽', offset: 'mt-6' },
  { name: 'Yandex', logo: 'Yandex', percent: '+17.19%', profit: '+72.000₽', offset: 'mt-0' },
  { name: 'facebook', logo: 'f facebook', percent: '+31.32%', profit: '+72.000₽', offset: 'mt-6' },
  { name: 'Microsoft', logo: '⊞ Microsoft', percent: '+38.99%', profit: '+72.000₽', offset: 'mt-0' },
]
</script>

<template>
  <div class="relative overflow-hidden bg-[#0D100F] text-white"></div>
    <!-- Мягкое изумрудное свечение на фоне -->
    <div class="pointer-events-none absolute top-20 right-10 h-500px w-500px rounded-full bg-[#00D285]/10 blur-[140px]"></div>

      <!-- Шапка с мобильным бургером ≡ как в макете -->
    <header class="relative border-b border-white/5">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div class="flex items-center gap-3">
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-white hover:bg-white/10 md:hidden"
          >
            {{ mobileMenuOpen ? '✕' : '☰' }}
          </button>

          <div class="flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/10 text-xs font-black text-amber-400">
              LC
            </div>
            <div class="leading-none">
              <p class="text-[11px] font-black tracking-wider text-amber-400">LEADER</p>
              <p class="text-[11px] font-bold tracking-wider text-white">CLASSIC</p>
            </div>
          </div>
          <span class="hidden text-xs text-neutral-400 lg:inline">🇷🇺 RU ▾</span>
        </div>

        <nav class="hidden items-center gap-7 text-xs text-neutral-300 md:flex">
          <a href="#instruments" class="hover:text-white">Тарифы</a>
          <a href="#bonus" class="hover:text-white">Бонус</a>
          <a href="#calculator" class="hover:text-white">Реферальная</a>
          <a href="#open-account" class="hover:text-white">Контакты</a>
        </nav>

        <div class="flex items-center gap-2">
          <RouterLink to="/cabinet" class="rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white">
            Войти
          </RouterLink>
          <RouterLink to="/auth" class="rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-3.5 py-2 text-xs font-bold text-white">
            Открыть счёт
          </RouterLink>
        </div>
      </div>

      <!-- Выпадающее мобильное меню -->
      <div v-if="mobileMenuOpen" class="border-t border-white/10 bg-[#14171A] px-6 py-4 md:hidden">
        <nav class="flex flex-col gap-3 text-sm text-neutral-300">
          <a @click="mobileMenuOpen = false" href="#instruments">Тарифы</a>
          <a @click="mobileMenuOpen = false" href="#bonus">Бонус</a>
          <a @click="mobileMenuOpen = false" href="#calculator">Реферальная</a>
          <a @click="mobileMenuOpen = false" href="#open-account">Контакты</a>
        </nav>
      </div>
    </header>

    <!-- Промо-плашка (на телефоне таймер сверху, как в макете) -->
    <div class="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <div class="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#161A18]/90 px-5 py-3.5 md:flex-row md:items-center">
        <div class="order-2 flex items-center justify-between gap-3 md:order-1">
          <div>
            <p class="text-xs font-bold text-white">Станьте миллионером с Leader Classic</p>
            <p class="mt-0.5 text-[11px] text-neutral-400">
              Откройте счёт, инвестируйте в фонды Leader Classic и получите шанс выиграть один из 100 000 000 ₽
            </p>
          </div>
          <span class="text-2xl md:hidden">🎁</span>
        </div>

        <div class="order-1 font-mono text-sm font-bold tracking-wider text-white md:order-2">
          {{ String(timeLeft.days).padStart(2, '0') }} <span class="text-xs font-normal text-neutral-400">д :</span>
          {{ String(timeLeft.hours).padStart(2, '0') }} <span class="text-xs font-normal text-neutral-400">ч :</span>
          {{ String(timeLeft.minutes).padStart(2, '0') }} <span class="text-xs font-normal text-neutral-400">м :</span>
          {{ String(timeLeft.seconds).padStart(2, '0') }} <span class="text-xs font-normal text-neutral-400">с</span>
        </div>
      </div>
    </div>


    <!-- Hero-секция -->
    <section class="mx-auto max-w-6xl px-6 pt-14 pb-20">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <h1 class="mb-6 text-4xl leading-[1.15] font-extrabold md:text-5xl">
            ТОП-5 акций<br />
            с доходностью до 10-30%<br />
            уже в 2026 году
          </h1>

          <ul class="mb-9 space-y-2.5 text-sm text-neutral-300">
            <li class="flex items-center gap-2.5">
              <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
              Открытие брокерского счёта за 5 минут без визита в офис
            </li>
            <li class="flex items-center gap-2.5">
              <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
              Доступ к ценным бумагам с любого устройства
            </li>
            <li class="flex items-center gap-2.5">
              <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
              Поддержка в чате 24/7
            </li>
          </ul>

          <div class="mb-10 flex flex-wrap items-center gap-4">
            <a
              href="#open-account"
              class="rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-8 py-4 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
            >
              Скачать ТОП-5 акций
            </a>
            <RouterLink
              to="/auth"
              class="rounded-xl border border-amber-500/40 bg-transparent px-9 py-4 text-xs font-bold text-white transition hover:border-amber-400 hover:bg-white/5"
            >
              Открыть счёт
            </RouterLink>
          </div>

          <div class="flex items-center gap-3.5">
            <div class="flex -space-x-2.5">
              <div class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D100F] bg-amber-500 text-xs font-bold text-black">АМ</div>
              <div class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D100F] bg-emerald-500 text-xs font-bold text-black">ЕК</div>
              <div class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0D100F] bg-sky-500 text-xs font-bold text-black">ДВ</div>
            </div>
            <p class="text-xs leading-tight text-neutral-400">
              Сейчас инвестируют<br />
              <b class="text-white">100 000+ пользователей</b>
            </p>
          </div>
        </div>

        <!-- Мокап мобильного приложения справа -->
        <div class="flex justify-center lg:col-span-5">
          <div class="w-72 -rotate-6 rounded-[36px] border-4 border-neutral-800 bg-[#151817] p-5 shadow-2xl">
            <div class="mb-4 flex items-center justify-between text-[10px] text-neutral-400">
              <span>Welcome, Andrey</span>
              <span class="h-2 w-2 rounded-full bg-[#00D285]"></span>
            </div>

            <div class="mb-5 rounded-2xl bg-linear-to-br from-[#232826] to-[#171A19] p-4 border border-white/10">
              <span class="text-[10px] text-neutral-400">Balance</span>
              <p class="mt-1 text-2xl font-black text-white">$220,48</p>
              <p class="mt-3 text-[10px] tracking-widest text-neutral-500">5643 •••• •••• 7629</p>
            </div>

            <div class="mb-5 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div class="rounded-xl bg-white/5 py-2.5">Top Up</div>
              <div class="rounded-xl bg-white/5 py-2.5">Send</div>
              <div class="rounded-xl bg-white/5 py-2.5">Save</div>
            </div>

            <div class="space-y-2.5 text-xs">
              <p class="text-[10px] font-bold text-neutral-400">Transaction history</p>
              <div class="flex items-center justify-between rounded-xl bg-white/5 p-2.5">
                <span>Apple Inc.</span>
                <span class="font-bold text-[#00D285]">+$220,98</span>
              </div>
              <div class="flex items-center justify-between rounded-xl bg-white/5 p-2.5">
                <span>Tesla Motors</span>
                <span class="font-bold text-[#00D285]">+$60,55</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

        <!-- Блок: Ваши деньги способны на большее -->
    <section class="mx-auto max-w-6xl px-6 py-16 text-center">
      <h2 class="mb-3 text-3xl font-extrabold md:text-4xl">
        Ваши деньги<br />способны на большее
      </h2>
      <p class="mb-14 text-xs text-neutral-400">
        Сколько бы вы заработали, инвестируй <b class="text-white">100 000 ₽</b><br />год назад?
      </p>

      <div class="grid grid-cols-2 items-start gap-5 sm:grid-cols-3 lg:grid-cols-6">
        <div
          v-for="b in brands"
          :key="b.name"
          :class="b.offset"
          class="flex flex-col items-center"
        >
          <div class="mb-3 flex h-24 w-24 items-center justify-center rounded-2xl bg-white px-2 text-center text-sm font-black text-black shadow-lg transition hover:-translate-y-1">
            <span :class="b.name === 'TESLA' ? 'text-red-600 tracking-widest' : b.name === 'Yandex' ? 'text-red-500 text-base' : b.name === 'facebook' ? 'text-blue-600 text-xs' : ''">
              {{ b.logo }}
            </span>
          </div>
          <span class="text-sm font-bold text-[#00D285]">{{ b.percent }}</span>
          <span class="mt-0.5 text-[11px] text-neutral-400">{{ b.profit }}</span>
        </div>
      </div>

      <p class="mt-14 mb-6 text-xs text-neutral-400">
        И это далеко не все компании, в которые можно инвестировать с <b class="text-white">Leader Classic</b>
      </p>

      <a
        href="#instruments"
        class="inline-block rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-9 py-3.5 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
      >
        Получить каталог
      </a>
    </section>
 
</template>
