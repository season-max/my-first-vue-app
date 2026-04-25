<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="max-w-3xl mx-auto text-center py-8">
    <h1 class="text-5xl md:text-6xl font-bold text-white mb-4">
      Hello 👋
    </h1>
    <p class="text-lg text-neutral-400 mb-8">
      这是我用 Vue 3 + TypeScript + Vite + Tailwind CSS + Vue Router
      <br />
      做的第一个多页面小应用。
    </p>

    <div class="flex gap-4 justify-center flex-wrap">
      <RouterLink
        to="/todos"
        class="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
      >
        开始使用待办清单
      </RouterLink>
      <RouterLink
        to="/about"
        class="px-6 py-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-medium transition-colors border border-neutral-700"
      >
        了解项目
      </RouterLink>
    </div>

    <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
        <div class="text-2xl mb-2">⚡️</div>
        <div class="text-white font-semibold mb-1">Vite</div>
        <div class="text-sm text-neutral-400">秒级冷启动的构建工具</div>
      </div>
      <div class="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
        <div class="text-2xl mb-2">🧩</div>
        <div class="text-white font-semibold mb-1">组件化</div>
        <div class="text-sm text-neutral-400">每个 .vue 就是一个小积木</div>
      </div>
      <div class="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
        <div class="text-2xl mb-2">🎨</div>
        <div class="text-white font-semibold mb-1">Tailwind</div>
        <div class="text-sm text-neutral-400">用工具类优雅写样式</div>
      </div>
    </div>
  </div>
</template>
