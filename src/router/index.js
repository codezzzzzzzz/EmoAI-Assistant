// 导入Vue Router
import { createRouter, createWebHistory } from 'vue-router'

// 路由配置
const backendroutes = [
  // 根路径重定向到仪表盘
  {
    path: '/',
  },
  // 后台管理路由
  {
    path: '/back',
    redirect: '/back/dashboard',
    name: 'Backend',
    component: () => import('../components/BackendLayout.vue'),
    children: [
      // 仪表盘
      {
        path: "dashboard",
        name: "Dashboard",
        meta: {
          title: "数据分析",
          icon: 'PieChart'
        },
        component: () => import('../views/Dashboard.vue')
      },
      // 知识库
      {
        path: 'knowledge',
        name: 'Knowledge',
        meta: {
          title: "知识库",
          icon: 'ChatLineSquare'
        },
        component: () => import('../views/Knowledge.vue')
      },
      // 咨询管理
      {
        path: 'consultation',
        name: 'Consultation',
        meta: {
          title: "咨询管理",
          icon: 'Message'
        },
        component: () => import('../views/Consultation.vue')
      },
      // 情感管理
      {
        path: "emotional",
        name: "Emotional",
        meta: {
          title: "情感管理",
          icon: 'User'
        },
        component: () => import('../views/Emotional.vue')
      }
    ]
  },
  // 认证路由
  {
    path: '/auth',
    component: () => import('../components/AuthLayout.vue'),
    children: [
      // 登录页面
      {
        path: 'login',
        name: 'Login',
        meta: {
          title: "登录",
        },
        component: () => import('../views/Login.vue')
      },
      // 注册页面
      {
        path: 'register',
        name: 'Register',
        meta: {
          title: "注册",
        },
        component: () => import('../views/Register.vue')
      }
    ]
  }
]
const frontendRoutes = [
  // 前端首页
  {
    path: '/',
    name: 'Frontend',
    meta: {
      title: "首页",
    },
    component: () => import('../components/FrontendLayout.vue'),
    children: [
      {
        path: '/',
        name: 'FrontendIndex',
        meta: {
          title: "首页",
        },
        component: () => import('../views/Home.vue')
      }, {
        path: 'consultation',
        name: 'FrontendConsultation',
        meta: {
          title: "咨询管理",
          icon: 'Message'
        },
        component: () => import('../views/Consultations.vue')
      }, {
        path: 'emotion-diary',
        name: 'EmotionDiary',
        meta: {
          title: "情感管理",
          icon: 'User'
        },
        component: () => import('../views/EmotionDiarty.vue')
      }, {
        path: 'knowledge',
        name: 'FrontendKnowledge',
        meta: {
          title: "知识库",
          icon: 'ChatLineSquare'
        },
        component: () => import('@/views/FrontendKnowledge.vue')
      }, {
        path: 'knowledge/article/:id',
        props: true,
        name: 'FrontendKnowledgeDetail',
        meta: {
          title: "知识库详情",
          icon: 'ChatLineSquare'
        },
        component: () => import('@/views/articleDetail.vue')
      }
    ]
  },
]
// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes: [...backendroutes, ...frontendRoutes]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  // 有token的情况
  if (token) {

    const userInfo = JSON.parse(localStorage.getItem('userInfo'))

    if (userInfo.userType == 2) {
      // 管理员用户
      if (to.path.startsWith('/back')) {
        next()
      } else {
        next('/back/dashboard')
      }
    } else if (userInfo.userType == 1) {
      if (to.path.startsWith('/back') || to.path.startsWith('/auth')) {
        // 普通用户访问后台页面，跳转到首页
        next('/')
      } else {
        // 普通用户访问前端页面，直接通过
        next()
      }
    } else {
      // 其他用户类型
      next()
    }

  } else {
    // 无token的情况
    if (to.path.startsWith('/back')) {
      // 访问后台页面，跳转到登录页
      next('/auth/login')
    } else {
      // 访问其他页面，直接通过
      next()
    }
  }
})

// 导出路由实例
export default router