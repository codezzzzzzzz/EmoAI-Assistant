// 导入Vue核心
import { createApp } from 'vue'
// 导入状态管理
import { createPinia } from 'pinia'
// 导入Element Plus组件库
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 导入Element Plus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 导入路由
import router from './router'
// 导入样式
import './style.css'
// 导入根组件
import App from './App.vue'

// 创建Pinia实例
const pinia = createPinia()
// 创建Vue应用实例
const app = createApp(App)

// 注册Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 使用插件
app.use(pinia)      // 状态管理
app.use(ElementPlus)  // UI组件库
app.use(router)      // 路由

// 挂载应用
app.mount('#app')