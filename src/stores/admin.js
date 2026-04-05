// 导入Pinia和Vue的ref
import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * 管理后台状态存储
 * @returns {Object} - 状态和方法
 */
const useAdminStore = defineStore('admin', () => {
  // 侧边栏折叠状态
  const isCollapse = ref(false)

  /**
   * 切换侧边栏折叠状态
   */
  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }

  // 导出状态和方法
  return {
    isCollapse,
    toggleCollapse
  }
})

export default useAdminStore
