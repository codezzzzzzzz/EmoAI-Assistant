<template>
  <el-dialog :title="isEdit ? '编辑文章' : '创建文章'" v-model="dialogVisible" width="50%" @close="handleClose">
    <el-form :model="formData" ref="formRef" :rules="rules" label-width="120px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable></el-input>
      </el-form-item>
      <el-form-item label="所属分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择分类">
          <el-option v-for="item in categories" :key="item.value" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input type="textarea" v-model="formData.summary" placeholder="请输入文章摘要" maxlength="1000" show-word-limit
          :rows="4"></el-input>
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <el-select v-model="formData.tags" placeholder="请输入文章标签，多个标签用逗号隔开" multiple filterable allow-create
          style="width: 100%">
          <el-option v-for="item in commonTags" :key="item" :label="item" :value="item"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-upload class="avatar-uploader" action="#" :show-file-list="false" :before-upload="beforeAvatarUpload"
            :http-request="handleUploadRequest" accept="image/*">
            <div class="cover-placeholder" v-if="!imgUrl">
              <p>点击上传封面</p>
            </div>
            <img :src="imgUrl" alt="封面图片" class="cover-image" v-else>
          </el-upload>
          <div class="cover-remove" v-if="imgUrl" @click="imgUrl = ''">
            <el-button type="danger" size="mini" @click="handleRemove">删除</el-button>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor v-model="formData.content" :placeholder="'请输入文章内容, 支持富文本输入'" :maxCharCount="5000"
          @change="handleContentChange" @created="handleContentCreated" :min-height="'400px'">
        </RichTextEditor>
      </el-form-item>
    </el-form>
    <div v-if="btnpreview">
      <h3>内容预览</h3>
      <div v-html="formData.content"></div>
    </div>
    <template #footer>
      <el-button type="primary" @click="btnpreview = !btnpreview">{{ btnpreview ? '关闭预览' : '预览效果' }}</el-button>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit" :loading="loading">{{ isEdit ? '更新文章' : '创建文章' }}</el-button>
    </template>
  </el-dialog>
</template>
<script setup>
// 导入必要的依赖
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile, createArticle, updateArticle } from '@/api/admin'
import { fileBaseUrl } from '@/config/index'
import RichTextEditor from '@/components/RichTextEditor.vue'

// 定义组件属性
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  categories: {
    type: Array,
    default: () => []
  },
  article: {
    type: Object,
    default: null
  }
})

// 定义组件事件
const emit = defineEmits(['update:modelValue', 'success'])

// 定义响应式数据
const formRef = ref(null) // 表单引用
const businessId = ref(null) // 业务ID，用于上传文件
const imgUrl = ref('') // 封面图片URL
const btnpreview = ref(false) // 预览状态
const loading = ref(false) // 加载状态
const editorInstance = ref(null) // 富文本编辑器实例

// 计算属性
const isEdit = computed(() => !!props.article?.id) // 判断是否为编辑模式

// 对话框可见性双向绑定
const dialogVisible = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})

// 表单验证规则
const rules = reactive({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { max: 200, message: '文章标题最多200个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { max: 5000, message: '文章内容最多5000个字符', trigger: 'blur' }
  ],
})

// 表单数据
const formData = reactive({
  title: "",
  content: "",
  coverImage: "",
  categoryId: 1,
  summary: "",
  tags: [],
  id: ""
})

// 常用标签列表
const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠', '冥想',
  '正念', '放松', '心理健康', '自我成长', '人际关系',
  '工作压力', '学习方法', '生活技巧'
]

// 监听文章数据变化，用于编辑模式
watch(() => props.article, (newVal) => {
  if (newVal) {
    nextTick(() => {
      // 复制文章数据到表单
      Object.assign(formData, newVal)
      businessId.value = newVal.id

      // 处理标签：将字符串转换为数组
      if (newVal.tags) {
        formData.tags = typeof newVal.tags === 'string' ? newVal.tags.split(',') : newVal.tags
      } else {
        formData.tags = []
      }
    })
  }
})

// 方法：关闭对话框
const handleClose = () => {
  if (formRef.value) {
    formRef.value.resetFields()
  }
  businessId.value = null
  handleRemove()
  formData.tags = []
  emit('update:modelValue', false)
}

// 方法：图片上传前验证
const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('上传图片只能是图片格式!')
    return false
  }

  if (!isLt5M) {
    ElMessage.error('上传图片大小不能超过5MB!')
    return false
  }

  return true
}

// 方法：处理图片上传
const handleUploadRequest = async ({ file }) => {
  // 使用现有的businessId或生成新的
  const uploadBusinessId = businessId.value || crypto.randomUUID()
  const fileRes = await uploadFile(file, { businessId: uploadBusinessId })

  imgUrl.value = `${fileBaseUrl}${fileRes.filePath}`
  formData.coverImage = fileRes.filePath
}

// 方法：删除封面图片
const handleRemove = () => {
  imgUrl.value = ''
  formData.coverImage = ''
}

// 方法：处理富文本内容变化
const handleContentChange = (data) => {
  if (data && data.html) {
    formData.content = data.html
  }
}

// 方法：处理富文本编辑器创建
const handleContentCreated = (editor) => {
  editorInstance.value = editor
  if (formData.content && editor) {
    nextTick(() => {
      editor.setHtml(formData.content)
    })
  }
}

// 方法：提交表单
const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid, fields) => {
    if (valid) {
      loading.value = true

      try {
        // 准备提交数据
        const submitData = {
          ...formData,
          tags: formData.tags.join(',') // 将标签数组转换为逗号分隔的字符串
        }

        if (!isEdit.value) {
          // 创建新文章
          const response = await createArticle(submitData)
          loading.value = false
          ElMessage.success('文章创建成功')
          emit('success')
          handleClose()
        } else {
          // 更新现有文章
          submitData.id = businessId.value
          const response = await updateArticle(submitData.id, submitData)
          loading.value = false
          ElMessage.success('文章更新成功')
          emit('success')
          handleClose()
        }
      } catch (error) {
        console.error('提交失败:', error)
        loading.value = false
        ElMessage.error(isEdit.value ? '文章更新失败，请重试' : '文章创建失败，请重试')
      }
    } else {
      console.log('表单验证失败:', fields)
      ElMessage.error('请检查表单填写是否正确')
    }
  })
}
</script>
<style less="scss" scoped>
.cover-placeholder {
  width: 200px;
  height: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #909399;
  background-color: #f5f7fa;
}

.cover-image {
  width: 200px;
  height: 120px;
  display: block;
}
</style>