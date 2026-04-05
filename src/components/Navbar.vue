<template>
  <div class="navbar">
    <div class="flex-box">
      <el-button @click=handleCollapse><el-icon>
          <Expand />
        </el-icon></el-button>
      <p class="page-title">{{ route.meta.title }}</p>
    </div>
    <div class="flex-box">
      <el-dropdown @command="handleCommand">
        <div class="flex-box">
          <el-avatar :src="iconUrl" />
          <p class="user-name">用户姓名</p>
          <el-icon>
            <ArrowDown />
          </el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="logout" @click="handleLogout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<script setup>
import { ArrowDown } from '@element-plus/icons-vue'
import useAdminStore from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { logout } from '@/api/admin'
const router = useRouter()
const route = useRoute()


const iconUrl = new URL('@/assets/images/user.jpg', import.meta.url).href

const handleCommand = (command) => {
  console.log(command)
}
const handleCollapse = () => {
  useAdminStore().toggleCollapse()
}
const handleLogout = () => {
  ElMessageBox.confirm('确定退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    logout().then(() => {
      localStorage.removeItem('token')
      router.push("/Auth/login")
    })
  })
}
</script>
<style lang="scss" scoped>
.navbar {
  height: 100%;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  .flex-box {
    display: flex;
    align-items: center;
  }

  .page-title {
    margin: 0;
    font-size: 26px;
    margin-left: 20px;
    font-weight: bold;
    color: #333;
  }

  .user-name {
    margin: 0;
    margin-left: 10px;
    font-size: 16px;
    color: #333;
  }
}
</style>
