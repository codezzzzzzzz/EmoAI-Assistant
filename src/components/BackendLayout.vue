<template>
  <div class="backend-layout">
    <el-container class="main-container">
      <Sidebar></Sidebar>
      <el-container>
        <el-header>
          <Navbar></Navbar>
        </el-header>
        <el-main class="min-content">
          <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<style lang="scss" scoped>
.backend-layout {
  height: 100vh;

  .main-container {
    height: 100%;

    .el-header {
      height: 74px !important;
    }

    .content-container {
      padding: 20px;
      background: #fff;
      min-height: calc(100% - 74px);
    }
  }

  :deep(.el-header) {
    padding: 0;
    margin: 0;
    height: 64px;
  }
}
</style>
<script>
import Sidebar from "@/components/Sidebar.vue"
import Navbar from "@/components/Navbar.vue"

export default {
  components: {
    Sidebar,
    Navbar
  }
}
</script>