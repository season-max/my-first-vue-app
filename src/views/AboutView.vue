<script setup lang="ts"></script>

<template>
  <div class="max-w-2xl mx-auto py-8 text-neutral-200">
    <h1 class="text-4xl font-bold text-white mb-6">关于这个项目</h1>

    <section class="mb-8">
      <h2 class="text-xl font-semibold text-emerald-400 mb-3">技术栈</h2>
      <ul class="space-y-2 text-neutral-300">
        <li>
          <span class="text-white font-medium">Vue 3</span> — 响应式 UI 框架
        </li>
        <li>
          <span class="text-white font-medium">TypeScript</span> — 类型安全的 JS
        </li>
        <li>
          <span class="text-white font-medium">Vite</span> — 现代前端构建工具
        </li>
        <li>
          <span class="text-white font-medium">Tailwind CSS</span> — 工具类优先的样式方案
        </li>
        <li>
          <span class="text-white font-medium">Vue Router</span> — 前端路由
        </li>
      </ul>
    </section>

    <section class="mb-8">
      <h2 class="text-xl font-semibold text-emerald-400 mb-3">学到的知识点</h2>
      <ul class="space-y-2 text-neutral-300 list-disc list-inside">
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">ref</code> 创建响应式数据</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">v-model</code> 做输入框双向绑定</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">v-for</code> 渲染列表</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">v-if / v-else</code> 条件渲染</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">:class</code> 动态绑定样式</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">watch + localStorage</code> 做数据持久化</li>
        <li>用 <code class="px-1.5 py-0.5 bg-neutral-800 rounded text-sm">vue-router</code> 做前端多页面</li>
      </ul>
    </section>

    <section>
      <h2 class="text-xl font-semibold text-emerald-400 mb-3">作者</h2>
      <p class="text-neutral-300">由 姚欣欣 在学习 Vue 的路上制作 🚀</p>
    </section>
  </div>
</template>
