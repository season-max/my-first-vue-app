import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TodosView from '../views/TodosView.vue'
import AboutView from '../views/AboutView.vue'

// 创建路由器。history 模式决定 URL 长啥样：
//   createWebHistory()      → https://site.com/todos   （干净，推荐）
//   createWebHashHistory()  → https://site.com/#/todos （带 #，用于静态托管）
const router = createRouter({
  history: createWebHistory(),
  routes: [
    // 一条路由描述"当 URL 长这样时，显示哪个组件"
    { path: '/', name: 'home', component: HomeView },
    { path: '/todos', name: 'todos', component: TodosView },
    { path: '/about', name: 'about', component: AboutView },
    // 兜底：访问未知路径时，跳回首页
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
