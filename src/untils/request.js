// 导入axios和Element Plus消息组件
import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建axios实例
const service = axios.create({
  baseURL: "/api",  // API基础路径
  timeout: 5000,     // 请求超时时间
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 从本地存储获取token
    const token = localStorage.getItem("token")
    // 如果存在token，添加到请求头
    if (token) {
      config.headers["token"] = token
    }
    return config
  },
  (error) => {
    // 处理请求错误
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const { data, config } = response
    
    // 处理成功响应
    if (data.code === 200 || data.code === '200') {
      return data.data
    } else {
      // 处理登录过期或未授权
      if (data.code === '-1' || data.code === -1) {
        // 非登录和注册请求的未授权处理
        if (!config.url?.includes('/login') && !config.url?.includes('/user/add')) {
          console.error('登录过期或未授权:', {
            url: config.url,
            msg: data.msg,
            response: data
          })
          ElMessage.error(data.msg || '登录过期，请重新登录')
          // 清除本地存储的token和用户信息
          localStorage.removeItem("token")
          localStorage.removeItem('userInfo')
          // 延迟跳转登录页面，让控制台有时间显示错误信息
          setTimeout(() => {
            window.location.href = '/auth/login'
          }, 3000)
        } else {
          // 登录或注册请求失败处理
          ElMessage.error(data.msg || '操作失败')
          return Promise.reject(data.msg || '操作失败')
        }
      } else {
        // 其他错误处理
        ElMessage.error(data.msg || '操作失败')
        return Promise.reject(data.msg || '操作失败')
      }
    }
    return response
  },
  (error) => {
    // 处理响应错误
    return Promise.reject(error)
  }
)

// 导出axios实例
export default service