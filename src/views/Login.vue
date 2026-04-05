<template>
  <div class="container">
    <div class="title">
      <div class="back-home" @click="handleBackHome">
        <el-icon>
          <Back />
        </el-icon>
        <span>返回首页</span>
      </div>
      <div class="title-text">
        <h2>登录您的账户</h2>
        <p>请输入登入信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form ref="ruleForm" :model="formData" :rules="rules" label-position="top">
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" size="large"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" placeholder="请输入密码" type="password" size="large"
            show-password></el-input>
        </el-form-item>
        <el-button class="btn" size="large" type="primary" @click="submitForm">登录</el-button>
      </el-form>

      <div class="form-footer">
        <p>还没有账户？<router-link to="/Auth/register">去注册</router-link></p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { Back } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/admin'

const router = useRouter()

const ruleForm = ref(null)
const formData = reactive({
  username: '',
  password: ''
})
const handleBackHome = () => {
  router.push('/')
}
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
})
const submitForm = async () => {
  if (!ruleForm.value) return
  await ruleForm.value.validate((valid) => {
    if (valid) {
      login(formData).then((data) => {
        if (!data.token) {
          return console.log('登录失败')
        }
        localStorage.setItem('token', data.token)
        localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
        if (data.userInfo.userType == 2) {
          router.push('/back/dashboard')
        } else {
          router.push('/')
        }

      }).catch((error) => {
        console.error('登录失败:', error)
      })
    }
  })
}
</script>
<style lang="scss" scoped>
.container {
  width: 264px;

  .title {
    .back-home {
      margin-bottom: 60px;
    }

    .title-text {
      text-align: center;

      h2 {
        font-size: 36px;
        margin-bottom: 10px;
      }

      p {
        font-size: 20px;
      }
    }
  }

  .form-container {
    .btn {
      width: 100%;
      margin-top: 40px;
    }

    .form-footer {
      text-align: center;
      margin: 30px;
    }
  }


}
</style>