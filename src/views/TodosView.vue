<script setup lang="ts">
import TodoApp from '../components/TodoApp.vue'
</script>

<template>
  <div class="py-4">
    <h1 class="text-3xl font-bold text-white text-center mb-2">我的待办清单</h1>
    <p class="text-neutral-400 text-center mb-6 text-sm">
      数据已自动保存在本地，刷新也不丢
    </p>
    <TodoApp />
  </div>
</template>
