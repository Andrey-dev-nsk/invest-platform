<script setup>
import { ref } from 'vue'
import axios from 'axios'

const openFaq = ref(3) // 4-й вопрос «Где хранятся деньги?» открыт по умолчанию, как в макете

const faqs = [
  {
    q: 'Есть ли плата за обслуживание?',
    a: 'Открытие и обслуживание брокерского счёта полностью бесплатны — вы платите только минимальную биржевую комиссию при совершении сделок.',
  },
  {
    q: 'Как вывести деньги со счёта?',
    a: 'Вывести свободные средства можно на любую банковскую карту в личном кабинете в два клика без ожидания.',
  },
  {
    q: 'Какие налоги?',
    a: 'Брокер выступает налоговым агентом и автоматически рассчитывает НДФЛ 13% только с зафиксированной прибыли при выводе средств.',
  },
  {
    q: 'Где хранятся деньги?',
    a: 'Все денежные средства и ценные бумаги учитываются на индивидуальных сегрегированных счетах в Национальном расчётном депозитарии.',
  },
  {
    q: 'Как открыть счёт?',
    a: 'Заполните короткую заявку ниже или пройдите онлайн-регистрацию за 2 минуты — сразу после этого вам станет доступен личный кабинет.',
  },
  {
    q: 'Как пополнить счёт?',
    a: 'Мгновенным переводом с карты любого банка, по СБП или через электронные платёжные системы с 0% комиссией.',
  },
  {
    q: 'Что купить?',
    a: 'Начните с готовых биржевых фондов (ETF), облигаций федерального займа или акций крупнейших компаний из нашей подборки ТОП-5.',
  },
]

const leadSteps = [
  {
    num: '1',
    icon: '📄',
    title: 'Заполните заявку онлайн',
    desc: 'Необходимо: имя, номер телефона, e-mail и пароль для входа',
  },
  {
    num: '2',
    icon: '💳',
    title: 'Откроем счет за 5 минут',
    desc: 'Вы можете использовать несколько платежных систем для пополнения депозита, включая систему MidexPay и кошелек Bitcoin',
  },
  {
    num: '3',
    icon: '$',
    title: 'Пополните счёт и начните инвестировать',
    desc: 'Сразу после пополнения депозита торговля через веб-терминал или мобильную платформу будет доступна',
  },
]

const leadForm = ref({
  fullName: '',
  phone: '',
  email: '',
})
const leadSuccess = ref(false)

const submitLead = async () => {
  try {
    await axios.post('http://localhost:4000/api/leads', leadForm.value)
    leadSuccess.value = true
    leadForm.value = { fullName: '', phone: '', email: '' }
  } catch (err) {
    alert('Ошибка при отправке заявки')
  }
}
</script>

<template>
  <div class="relative overflow-hidden bg-[#0D100F] text-white">
    <!-- Секция 1: Мне только спросить (2 колонки) -->
    <section id="faq" class="mx-auto max-w-6xl px-6 py-20">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <!-- Левая колонка -->
        <div class="flex flex-col justify-between lg:col-span-4">
          <div>
            <h2 class="mb-4 text-3xl leading-tight font-extrabold md:text-4xl">
              Мне только<br />спросить
            </h2>
            <p class="max-w-xs text-xs leading-relaxed text-neutral-400">
              Собрали в подсказках ответы на популярные вопросы об инвестициях и сервисе
            </p>
          </div>

          <div class="mt-8">
            <a
              href="#open-account"
              class="inline-block rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
            >
              Получить консультацию
            </a>
          </div>
        </div>

        <!-- Правая колонка: 7 вопросов -->
        <div class="space-y-3 lg:col-span-8">
          <div
            v-for="(item, idx) in faqs"
            :key="idx"
            class="border-b border-white/5 pb-3"
          >
            <button
              @click="openFaq = openFaq === idx ? -1 : idx"
              class="flex w-full cursor-pointer items-center justify-between py-2 text-left"
            >
              <div class="flex items-center gap-4">
                <span
                  :class="openFaq === idx ? 'bg-[#00D285] text-black' : 'bg-white/10 text-neutral-400'"
                  class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition"
                >
                  ?
                </span>
                <span class="text-sm font-semibold text-white">{{ item.q }}</span>
              </div>

              <span
                :class="openFaq === idx ? 'rotate-180 text-white' : 'text-neutral-500'"
                class="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-xs transition"
              >
                ⌄
              </span>
            </button>

            <p v-if="openFaq === idx" class="mt-2 pl-10 text-xs leading-relaxed text-neutral-400">
              {{ item.a }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Секция 2: Оставьте заявку на открытие счёта -->
    <section id="open-account" class="mx-auto max-w-6xl px-6 py-20">
      <h2 class="mb-14 text-center text-3xl font-extrabold md:text-4xl">
        Оставьте заявку на открытие счёта
      </h2>

      <!-- 3 шага с пунктирной линией -->
      <div class="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div v-for="(step, idx) in leadSteps" :key="step.num" class="relative">
          <div class="mb-5 flex items-center">
            <div class="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D285]/30 bg-linear-to-br from-[#192822] to-[#111614] text-lg font-bold text-[#00D285]">
              {{ step.icon }}
              <span class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-10px font-black text-black">
                {{ step.num }}
              </span>
            </div>

            <!-- Пунктирная соединительная линия до следующего шага -->
            <div
              v-if="idx < 2"
              class="ml-4 hidden flex-1 border-t border-dashed border-white/15 md:block"
            ></div>
          </div>

          <h3 class="mb-2 text-base font-bold text-white">{{ step.title }}</h3>
          <p class="max-w-xs text-xs leading-relaxed text-neutral-400">{{ step.desc }}</p>
        </div>
      </div>

      <!-- Нижняя форма из 4 колонок в одну строчку -->
      <div v-if="leadSuccess" class="rounded-2xl border border-[#00D285]/30 bg-[#00D285]/10 p-6 text-center text-sm font-bold text-[#00D285]">
        ✅ Заявка успешно отправлена! Менеджер свяжется с вами в течение 5 минут.
      </div>

      <form v-else @submit.prevent="submitLead" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          v-model="leadForm.fullName"
          type="text"
          required
          placeholder="Ваше имя:"
          class="rounded-xl border border-white/10 bg-[#151817] px-5 py-4 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#00D285]"
        />
        <input
          v-model="leadForm.phone"
          type="tel"
          required
          placeholder="+7 --- --- -- --"
          class="rounded-xl border border-white/10 bg-[#151817] px-5 py-4 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#00D285]"
        />
        <input
          v-model="leadForm.email"
          type="email"
          required
          placeholder="Email:"
          class="rounded-xl border border-white/10 bg-[#151817] px-5 py-4 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#00D285]"
        />
        <button
          type="submit"
          class="cursor-pointer rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-6 py-4 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
        >
          Оставить заявку
        </button>
      </form>
    </section>

    <!-- Футер с нижним изумрудным свечением -->
    <footer class="relative border-t border-white/5 pt-12 pb-16">
      <div class="pointer-events-none absolute bottom-0 left-1/2 h-40 w-700px -translate-x-1/2 rounded-full bg-[#00D285]/10 blur-[100px]"></div>

      <div class="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6">
        <div>
          <div class="mb-4 flex items-center gap-2.5">
            <div class="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/10 text-xs font-black text-amber-400">
              LC
            </div>
            <div class="leading-none">
              <p class="text-xs font-black tracking-wider text-amber-400">LEADER</p>
              <p class="text-xs font-bold tracking-wider text-white">CLASSIC</p>
            </div>
          </div>

          <div class="mb-3 flex items-center gap-2.5 text-xs text-neutral-400">
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">f</span>
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">vk</span>
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">in</span>
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">tg</span>
          </div>

          <a href="#open-account" class="text-[11px] text-neutral-500 underline hover:text-neutral-300">
            Политика передачи данных
          </a>
        </div>

        <div class="text-right">
          <p class="text-[11px] text-neutral-400">Звонок по России бесплатный</p>
          <p class="my-1.5 text-base font-extrabold text-white">8 (495) 212-16-71</p>
          <a
            href="#open-account"
            class="mt-1 inline-block rounded-xl bg-linear-to-r from-[#FF8A00] to-[#FF5C00] px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:opacity-90"
          >
            Перезвоните мне
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
