<template>
  <el-form :model="formData" ref="ruleFormRef">
    <el-row :gutter="24">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6">
          <el-form-item :label="item.label" :prop="item.prop">
            <component :is="isType(item.type)" v-model="formData[item.prop]" :placeholder="item.placeholder">
              <template v-if="item.type == 'select'">
                <el-option class="option" label="全部" value=""></el-option>
                <el-option v-for="opt in (item.options || [])" :label="opt.label" :value="opt.value"
                  :key="opt.value"></el-option>
              </template>
            </component>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row>
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button @click="handleReset(ruleFormRef)">重置</el-button>
    </el-row>
  </el-form>
</template>
<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { defineProps, defineEmits } from 'vue'

// 定义组件属性
const props = defineProps({
  formItem: {
    type: Array,
    default: () => []
  }
})

// 计算属性：处理表单项目属性
const formItemAttrs = computed(() => {
  return props.formItem
})

// 表单引用
const ruleFormRef = ref(null)

// 定义组件事件
const emit = defineEmits(["search"])

// 表单数据
const formData = reactive({})

// 初始化表单数据
onMounted(() => {
  // 为每个表单项目初始化默认值
  props.formItem.forEach(item => {
    formData[item.prop] = ''
  })
})

// 处理搜索
const handleSearch = () => {
  emit("search", formData)
}

// 处理重置
const handleReset = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
  // 重置后重新触发搜索
  emit("search", formData)
}

// 根据类型返回对应的组件
const isType = (type) => {
  return {
    input: 'el-input',
    select: 'el-select'
  }[type] || 'el-input'
}
</script>