<script setup lang="ts">
// useRoute 返回当前激活的路由信息（含 path、name、params 等），它是响应式的
import { useRoute } from 'vue-router'

const route = useRoute()

// 顶部导航的链接配置。用数组 + v-for 生成，改动只改这里
const links = [
  { to: '/', label: '首页' },
  { to: '/todos', label: '待办' },
  { to: '/about', label: '关于' },
]
</script>

<template>
  <div
    class="min-h-screen flex flex-col bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-neutral-200"
  >
    <!-- ========== 顶部导航栏 ========== -->
    <!-- sticky top-0 让导航栏在滚动时一直吸附顶部；backdrop-blur 做半透明毛玻璃 -->
    <header
      class="sticky top-0 z-10 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800"
    >
      <nav
        class="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between"
      >
        <!-- 品牌 Logo：点它等于回到首页 -->
        <RouterLink
          to="/"
          class="font-bold text-white text-lg flex items-center gap-2"
        >
          <span class="text-emerald-500">▲</span>
          My Vue App
        </RouterLink>

        <!-- 导航链接：当前路由高亮 -->
        <div class="flex items-center gap-1">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors"
            :class="
              route.path === link.to
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            "
          >
            {{ link.label }}
          </RouterLink>
        </div>
      </nav>
    </header>

    <!-- ========== 页面主体 ========== -->
    <!--
      <RouterView /> 是一个"占位符"：当前 URL 对应的页面组件会被渲染到这里。
      访问 /       → 渲染 HomeView
      访问 /todos  → 渲染 TodosView
      访问 /about  → 渲染 AboutView
    -->
    <main class="flex-1 py-10 px-4">
      <RouterView />
    </main>

    <!-- ========== 页脚 ========== -->
    <footer
      class="border-t border-neutral-800 py-6 text-center text-xs text-neutral-500"
    >
      Made with <span class="text-emerald-500">▲</span> using Vue 3 · Vite · Tailwind · Vue Router
    </footer>
  </div>
</template>
