<template>
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h2>注册账号</h2>
        <p>请填写以下信息注册账号</p>
      </div>
    </div>

    <div class="form-container">
      <el-form :model="formData" :rules="rules" ref="formRef">
        <el-form-item label="用户名或邮箱" prop="username" label-position="top">
          <el-input v-model="formData.username" placeholder="请输入用户名" size="large"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email" label-position="top">
          <el-input v-model="formData.email" placeholder="请输入邮箱" size="large"></el-input>
        </el-form-item>
        <el-form-item label="昵称" prop="nickname" label-position="top">
          <el-input v-model="formData.nickname" placeholder="请输入昵称" size="large"></el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="phone" label-position="top">
          <el-input v-model="formData.phone" placeholder="请输入手机号" size="large"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password" size="large" show-password label-position="top">
          <el-input v-model="formData.password" placeholder="请输入密码" size="large"></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword" size="large" show-password label-position="top">
          <el-input v-model="formData.confirmPassword" placeholder="请确认密码" size="large"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button class="btn" type="primary" size="large" @click="submitForm">注册</el-button>
        </el-form-item>
      </el-form>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from "vue"
import { register } from "@/api/frontend"
import { ElMessage } from "element-plus"
import { useRouter } from "vue-router"

const formData = reactive({
  "username": "",
  "email": "",
  "nickname": "",
  "phone": "",
  "password": "",
  "confirmPassword": "",
  "gender": 0,
  "userType": 1
})

const formRef = ref(null)

const rules = reactive({
  "username": [
    { required: true, message: "请输入用户名", trigger: "blur" }
  ],
  "email": [
    { required: true, message: "请输入邮箱", trigger: "blur" }
  ],
  "password": [
    { required: true, message: "请输入密码", trigger: "blur" }
  ],
  "confirmPassword": [
    { required: true, message: "请确认密码", trigger: "blur" },
    {
      validator: (rule, value, callback) => {
        if (value !== formData.password) {
          callback(new Error("两次输入的密码不一致"))
        } else {
          callback()
        }
      },
      trigger: "blur"
    }
  ],
})

const router = useRouter()

const submitForm = async () => {
  if (!formRef.value) return

  formRef.value.validate(async (valid) => {
    if (!valid) return

    const submitData = { ...formData }

    console.log('注册数据:', submitData)

    try {
      console.log('开始注册请求...')
      const res = await register(submitData)
      console.log('注册响应:', res)


      ElMessage.success("注册成功")
      router.push("/auth/login")

    } catch (error) {
      console.error('注册错误:', error)
      ElMessage.error("注册失败，请重试")
    }
  })
}

</script>

<style lang="scss" scoped>
.container {
  width: 384px;

  .flex-box {
    display: flex;
    align-items: center;
  }

  .title {
    .title-text {
      text-align: center;

      h2 {
        font-size: 36px;
        margin-bottom: 10px;
      }

      p {
        font-size: 18px;
        color: #6b7280;
      }
    }
  }

  .form-container {
    margin-top: 30px;

    .btn {
      margin-top: 40px;
      width: 100%;
    }

    .footer {
      padding: 30px;
      text-align: center;
    }
  }
}
</style>