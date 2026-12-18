<script setup>
import { ref } from 'vue'

const props = defineProps({
  points: Array, // [{ label: '2026-01', value: 50000, deals: 2 }, ...]
})

const hoveredIndex = ref(1)
</script>

<template>
  <div class="relative rounded-2xl border border-white/10 bg-[#151817] p-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-sm font-bold text-white">Динамика инвестиционного портфеля</h3>
        <p class="text-[11px] text-neutral-400">Наведите на точку графика для детализации по периоду</p>
      </div>
      <span class="rounded-lg bg-[#00D285]/15 px-3 py-1 text-xs font-bold text-[#00D285]">
        Интерактивная аналитика
      </span>
    </div>

    <div class="relative h-64 w-full select-none">
      <svg class="h-full w-full overflow-visible" viewBox="0 0 800 220" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#00D285" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#00D285" stop-opacity="0.0" />
          </linearGradient>
        </defs>

        <!-- Горизонтальные линии сетки -->
        <line x1="0" y1="40" x2="800" y2="40" stroke="rgba(255,255,255,0.05)" />
        <line x1="0" y1="95" x2="800" y2="95" stroke="rgba(255,255,255,0.05)" />
        <line x1="0" y1="150" x2="800" y2="150" stroke="rgba(255,255,255,0.05)" />
        <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(255,255,255,0.08)" />

        <!-- Заливка под линией -->
        <polygon
          :points="`0,200 ${points.map((p, i) => `${i * (800 / (points.length - 1))},${p.y}`).join(' ')} 800,200`"
          fill="url(#chartGrad)"
        />

        <!-- Ломаная линия графика -->
        <polyline
          fill="none"
          stroke="#ffffff"
          stroke-width="2.5"
          :points="points.map((p, i) => `${i * (800 / (points.length - 1))},${p.y}`).join(' ')"
        />

        <!-- Интерактивные точки -->
        <g
          v-for="(p, i) in points"
          :key="p.label"
          @mouseenter="hoveredIndex = i"
          class="cursor-pointer"
        >
          <line
            v-if="hoveredIndex === i"
            :x1="i * (800 / (points.length - 1))"
            :y1="p.y"
            :x2="i * (800 / (points.length - 1))"
            y2="200"
            stroke="#00D285"
            stroke-dasharray="4 4"
          />
          <circle
            :cx="i * (800 / (points.length - 1))"
            :cy="p.y"
            :r="hoveredIndex === i ? 6 : 4"
            :fill="hoveredIndex === i ? '#00D285' : '#ffffff'"
          />
        </g>
      </svg>

      <!-- Белая всплывающая карточка как на 1-м скриншоте -->
      <div
        v-if="points[hoveredIndex]"
        :style="{ left: `${Math.min(82, Math.max(4, (hoveredIndex / (points.length - 1)) * 85))}%` }"
        class="pointer-events-none absolute top-4 rounded-xl bg-white px-4 py-2 text-xs text-black shadow-xl transition-all duration-200"
      >
        <p class="text-[10px] text-neutral-400">{{ points[hoveredIndex].label }}</p>
        <p class="font-extrabold">Капитал: {{ points[hoveredIndex].value.toLocaleString('ru-RU') }} ₽</p>
        <p class="text-[10px] font-semibold text-emerald-600">Сделок: {{ points[hoveredIndex].deals }}</p>
      </div>
    </div>

    <!-- Подписи дат снизу -->
    <div class="mt-2 flex justify-between text-[11px] text-neutral-500">
      <span v-for="p in points" :key="p.label">{{ p.label }}</span>
    </div>
  </div>
</template>
