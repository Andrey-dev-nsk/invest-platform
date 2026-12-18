<script setup>
import { RouterLink } from 'vue-router'

const steps = [
  {
    num: '1',
    label: 'ШАГ 1',
    title: 'Заполнить регистрационную анкету',
    desc: 'Нужно указать основные данные о себе: имя, номер телефона, e-mail и пароль для входа',
  },
  {
    num: '2',
    label: 'ШАГ 2',
    title: 'Внести деньги на счет',
    desc: 'Вы можете использовать несколько платежных систем для пополнения депозита, включая систему MidexPay и кошелек Bitcoin',
  },
  {
    num: '3',
    label: 'ШАГ 3',
    title: 'Приступить к онлайн-трейдингу',
    desc: 'Сразу после пополнения депозита торговля через веб-терминал или мобильную платформу будет доступна',
  },
]

const features = [
  {
    icon: '🌐',
    title: 'Представительство компании в Европе',
    desc: 'В разных странах мира компания открывает собственные представительства',
  },
  {
    icon: '💳',
    title: 'Мгновенный ввод и вывод средств',
    desc: '0% комиссия с депозита',
  },
  {
    icon: '👤',
    title: 'Кредитное плечо до 1:1000',
    desc: 'Гибкие условия торговли для любых стратегий',
  },
  {
    icon: '🕒',
    title: 'Время выполнения заказа - 30 мс',
    desc: 'Средний показатель по отрасли - 500 мс',
  },
  {
    icon: '📊',
    title: '250 торговых инструментов',
    desc: 'Валютные пары, акции, металлы, индексы, облигации',
  },
  {
    icon: '💲',
    title: 'Счета в евро, рублях, долларах США',
    desc: 'Пополните свой счет и сэкономьте на сборах за конвертацию',
  },
  {
    icon: '🎁',
    title: '15% бонус на первый депозит',
    desc: 'Может использоваться в торговле и во время просадки',
  },
  {
    icon: '📱',
    title: 'Инновационная торговая платформа MT5',
    desc: 'Доступно на iOS и Android',
  },
]
</script>

<template>
  <div class="bg-[#0D100F] text-white">
    <!-- Секция 1: Инвестиции доступны каждому -->
    <section class="mx-auto max-w-6xl px-6 py-20">
      <div class="mb-16 text-center">
        <h2 class="mb-3 text-3xl font-extrabold md:text-4xl">
          Инвестиции доступные каждому
        </h2>
        <p class="text-xs text-neutral-400">
          Простой сервис с подсказками и<br />поддержкой 24/7 на каждом этапе
        </p>
      </div>

      <div class="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div
          v-for="s in steps"
          :key="s.num"
          class="relative flex items-start justify-between pt-2"
        >
          <div class="z-10 max-w-230px">
            <span class="mb-2 block text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
              {{ s.label }}
            </span>
            <h3 class="mb-3 text-lg leading-snug font-bold text-white">
              {{ s.title }}
            </h3>
            <p class="text-xs leading-relaxed text-neutral-400">
              {{ s.desc }}
            </p>
          </div>

          <span class="pointer-events-none -mt-6 select-none text-[130px] leading-none font-black text-white/0.04">
            {{ s.num }}
          </span>
        </div>
      </div>
    </section>

    <!-- Секция 2: БОНУС — Каждый достоин второго шанса -->
    <section id="bonus" class="relative overflow-hidden py-24 text-center">
      <!-- Изумрудное свечение на фоне -->
      <div class="pointer-events-none absolute top-1/2 left-1/2 h-80 w-600px -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D285]/15 blur-[120px]"></div>

      <!-- Декоративные подарки по краям -->
      <span class="pointer-events-none absolute top-10 left-10 hidden -rotate-12 text-5xl opacity-35 blur-[1px] md:block">🎁</span>
      <span class="pointer-events-none absolute bottom-8 left-24 hidden rotate-12 text-6xl opacity-45 md:block">🎁</span>
      <span class="pointer-events-none absolute top-14 right-16 hidden rotate-12 text-6xl opacity-40 md:block">🎁</span>
      <span class="pointer-events-none absolute right-24 bottom-10 hidden -rotate-12 text-5xl opacity-30 blur-[1px] md:block">🎁</span>

      <div class="relative z-10 mx-auto max-w-2xl px-6">
        <!-- Крупная фоновая надпись БОНУС -->
        <p class="pointer-events-none -mb-9 select-none text-6xl font-black tracking-[0.2em] text-white/[0.07] uppercase sm:text-8xl">
          БОНУС
        </p>

        <h2 class="mb-4 text-3xl leading-tight font-extrabold md:text-4xl">
          Каждый достоин<br />второго шанса
        </h2>
        <p class="mx-auto mb-8 max-w-md text-xs leading-relaxed text-neutral-300">
          Купите свои первые акции без риска, мы вернём вам 100$ на счёт в случае проигрыша
        </p>

        <div class="flex flex-wrap items-center justify-center gap-4">
          <RouterLink
            to="/auth"
            class="rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
          >
            Получить бонус
          </RouterLink>
          <RouterLink
            to="/cabinet"
            class="rounded-xl border border-amber-500/40 bg-black/30 px-8 py-3.5 text-xs font-bold text-white transition hover:border-amber-400 hover:bg-white/5"
          >
            Открыть демо-счёт
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Секция 3: 100 000+ клиентов уже инвестируют с нами (сетка 4x2) -->
    <section class="mx-auto max-w-6xl px-6 py-20">
      <h2 class="mb-12 text-center text-3xl leading-tight font-extrabold md:text-4xl">
        100 000+ клиентов уже<br />инвестируют с нами
      </h2>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in features"
          :key="item.title"
          class="flex min-h-52.5 flex-col justify-between rounded-xl border border-white/5 bg-[#151817] p-6 transition hover:border-white/15"
        >
          <div>
            <div class="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D285]/10 text-base text-[#00D285]">
              {{ item.icon }}
            </div>
            <h3 class="mb-2.5 text-sm leading-snug font-bold text-white">
              {{ item.title }}
            </h3>
            <p class="text-[11px] leading-relaxed text-neutral-400">
              {{ item.desc }}
            </p>
          </div>

          <div class="mt-4 text-right">
            <RouterLink
              to="/cabinet"
              class="text-[11px] text-neutral-400 transition hover:text-[#00D285]"
            >
              Подробнее →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
