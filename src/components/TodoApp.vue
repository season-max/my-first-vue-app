<script setup lang="ts">
import { ref, watch } from 'vue'

interface Todo {
  id: number
  text: string
  done: boolean
}

// localStorage 中存储任务的键名（相当于"数据的名字"，别处要取到同一份数据就用这个名字）
const STORAGE_KEY = 'my-todos'

// 从 localStorage 读取任务；如果没存过，就给一份默认任务
function loadTodos(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) {
    return [
      { id: 1, text: '学习 Vue 基础', done: true },
      { id: 2, text: '做出我的第一个小应用', done: false },
    ]
  }
  try {
    // localStorage 只能存字符串，所以要 JSON.parse 还原成数组
    return JSON.parse(raw) as Todo[]
  } catch {
    // 存的内容坏了，返回空数组防止程序崩溃
    return []
  }
}

const todos = ref<Todo[]>(loadTodos())

// watch 侦听器：todos 发生任何变化时，自动把最新值存回 localStorage
// deep: true 表示连数组里每一项的属性变化（比如 todo.done 从 false 变 true）也能侦测到
watch(
  todos,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true },
)

const newTodo = ref('')

function addTodo() {
  const text = newTodo.value.trim()
  if (!text) return
  todos.value.push({ id: Date.now(), text, done: false })
  newTodo.value = ''
}

function toggle(todo: Todo) {
  todo.done = !todo.done
}

function remove(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id)
}

function clearCompleted() {
  todos.value = todos.value.filter((t) => !t.done)
}
</script>

<template>
  <!--
    ========== Tailwind CSS 版本 ==========
    ⚠️ 注意：这份文件没有 <style> 块！所有样式都写在 class 属性里。
    这就是 Tailwind 的哲学：utility-first（工具类优先）。
  -->
  <div
    class="max-w-lg mx-auto my-10 p-7 rounded-2xl bg-neutral-900 text-neutral-100 shadow-2xl"
  >
    <h2 class="mb-5 text-[22px] font-semibold text-emerald-500">
      📝 我的待办清单
    </h2>

    <!-- 输入区 -->
    <div class="flex gap-2 mb-4">
      <input
        v-model="newTodo"
        placeholder="输入任务内容，按回车或点添加"
        class="flex-1 px-4 py-2.5 rounded-lg bg-neutral-800 border border-neutral-700 text-sm text-neutral-100 outline-none transition-colors focus:border-emerald-500 placeholder:text-neutral-500"
        @keyup.enter="addTodo"
      />
      <button
        class="px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium transition-colors cursor-pointer"
        @click="addTodo"
      >
        添加
      </button>
    </div>

    <!-- 空状态 -->
    <p
      v-if="todos.length === 0"
      class="mt-4 text-sm text-neutral-500 text-center"
    >
      暂无任务，添加一个吧 ✨
    </p>

    <!-- 任务列表 -->
    <ul v-else class="space-y-1.5">
      <li
        v-for="todo in todos"
        :key="todo.id"
        :class="[
          'flex items-center px-3.5 py-2.5 rounded-lg bg-neutral-800 transition-opacity',
          { 'opacity-60': todo.done },
        ]"
      >
        <span
          :class="[
            'flex-1 cursor-pointer select-none',
            todo.done ? 'line-through text-neutral-500' : '',
          ]"
          @click="toggle(todo)"
        >
          {{ todo.text }}
        </span>
        <button
          class="bg-transparent text-red-400 hover:bg-red-950 hover:text-red-300 px-3 py-1 rounded text-xs transition-colors cursor-pointer"
          @click="remove(todo.id)"
        >
          删除
        </button>
      </li>
    </ul>

    <!-- 统计信息 -->
    <p
      v-if="todos.length > 0"
      class="mt-4 text-xs text-neutral-500 text-center"
    >
      共 {{ todos.length }} 项，已完成
      {{ todos.filter((t) => t.done).length }} 项
    </p>

    <!-- 清空已完成按钮 -->
    <button
      v-if="todos.some((t) => t.done)"
      class="block mx-auto mt-3 px-3.5 py-1.5 bg-transparent text-neutral-500 border border-neutral-700 rounded-full text-xs transition-colors cursor-pointer hover:bg-neutral-800 hover:text-red-400 hover:border-red-900"
      @click="clearCompleted"
    >
      清空已完成
    </button>
  </div>
</template>
