<script setup>
const instruments = [
  {
    icon: '📊',
    title: 'Forex',
    desc: 'Trade 70 major, minor & exotic currency pairs with competitive trading conditions.',
  },
  {
    icon: '🪙',
    title: 'Metals',
    desc: 'Trade metal commodities such as Gold, Silver & Platinum.',
  },
  {
    icon: '📈',
    title: 'Indices',
    desc: 'Trade Major and Minor Index CFDs Spot and Futures from around the globe.',
  },
  {
    icon: '🔗',
    title: 'Cryptocurrencies',
    desc: 'Trade Bitcoin, Ether, Doge & more crypto & altcoin CFDs.',
  },
  {
    icon: '📉',
    title: 'Shares',
    desc: 'Hundreds of public companies from the US, UK, France & Germany available to trade.',
  },
  {
    icon: '⚡',
    title: 'Energies',
    desc: 'Discover opportunities on UK & US Crude Oil, as well as Natural Gas Spot and Future CFDs.',
  },
]
</script>

<template>
  <section id="instruments" class="bg-[#0D100F] py-16 text-white">
    <div class="mx-auto max-w-6xl px-6">
      <h2 class="mb-12 text-center text-3xl font-extrabold md:text-4xl">
        Большой выбор инструментов
      </h2>

      <!-- Белая карточка-витрина с синей рамкой как в макете -->
      <div class="rounded-lg border-2 border-sky-500 bg-white px-8 py-14 text-black shadow-2xl md:px-16">
        <div class="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="item in instruments"
            :key="item.title"
            class="flex flex-col items-center text-center"
          >
            <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-md border border-neutral-400 text-xl">
              {{ item.icon }}
            </div>
            <h3 class="mb-2 text-sm font-bold text-neutral-900">{{ item.title }}</h3>
            <p class="max-w-57.5 text-[11px] leading-relaxed text-neutral-500">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
