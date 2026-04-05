<template>
  <div>
    <PageHead title="知识文章">
      <template #buttons>
        <el-button type="primary" @click="handleEdit({})">新增</el-button>
      </template>
    </PageHead>
    <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
    <el-table :data="tableData" style="margin-top: 25px; width:100%;">
      <el-table-column label="文章标题" width="200" fixed="left">
        <template #default="scope">
          <div style="display:flex;align-items: center;">
            <el-icon>
              <timer />
            </el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="分类" width="200">
        <template #default="scope">
          <div style="display:flex;align-items: center;">
            <el-icon>
              <timer />
            </el-icon>
            <span>{{ categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width='150' />
      <el-table-column prop="readCount" label="阅读量" width='150' />
      <el-table-column prop="publishedAt" label="发布时间" width='150' />
      <el-table-column label="操作" width="240" fixed="right">
        <template #default="scope">
          <div style="display:flex;align-items: center;">
            <el-button type="primary" text @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="success" text
              v-if="scope.row.status == 0 || scope.row.status == 2 && scope.row.publishedAt == null"
              @click="handlePublish(scope.row)">发布</el-button>
            <el-button type="warning" text v-if="scope.row.status == 1"
              @click="handleUnpublish(scope.row)">下线</el-button>
            <el-button type="danger" text @click="handleDelete(scope.row)">删除</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination :page-size="pagination.size" :total="pagination.total" layout=" prev, pager, next"
      @change="handleChange" style="margin-top: 25px;" />
    <ArticleDialog v-model:modelValue="dialogVisible" :article="currentArticle" :categories="categories"
      @success="handleSuccess"></ArticleDialog>
  </div>
</template>
<script setup>
import { onMounted, reactive, ref, computed } from 'vue'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue';
import { categoryTree, articlePage, getArticle, changeArticleStatus, deleteArticle } from '@/api/admin'
import ArticleDialog from '@/components/ArticleDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'

const categoryMap = reactive({})
const categories = ref([])
const tableData = ref([])
const dialogVisible = ref(false)
const formItem = [
  {
    label: '标题',
    prop: 'title',
    type: 'input',
    placeholder: '请输入标题'
  }, {
    label: '分类',
    prop: 'categoryId',
    type: 'select',
    placeholder: '请选择分类',
  }, {
    label: '状态',
    prop: 'status',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      {
        label: '草稿',
        value: '0'
      },
      {
        label: '已发布',
        value: '1'
      },
      {
        label: '已下线',
        value: '2'
      }
    ]
  }

]

const pagination = reactive({
  total: 0,
  currentPage: 1,
  size: 10
})
const handleSearch = async (formData) => {
  const params = {
    ...formData,
    ...pagination
  }

  const { records, total } = await articlePage(params)

  tableData.value = records
  pagination.total = total
}
const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}

onMounted(
  async () => {
    try {
      const data = await categoryTree()
      categories.value = data.map(item => {
        categoryMap[item.id] = item.categoryName
        return {
          label: item.categoryName,
          value: item.id
        }
      })
      formItem[1].options = categories.value
      handleSearch()
    } catch (error) {
      console.error('Failed to get categories:', error)
    }

  })
const handleSuccess = () => {
  dialogVisible.value = false
  handleSearch()
}
const currentArticle = ref(null)
const handleEdit = (row) => {

  if (row.id) {
    getArticle(row.id).then(res => {
      console.log(res)
      currentArticle.value = res
      dialogVisible.value = true
    })
  } else {
    currentArticle.value = null
    dialogVisible.value = true
  }
}
const handlePublish = async (row) => {
  ElMessageBox.confirm(
    `确认发布${row.title}吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'info'
    }
  ).then(async () => {
    await changeArticleStatus(row.id, {
      status: 1
    })
    ElMessage.success('发布成功')
    handleSearch()
  })
}
const handleUnpublish = async (row) => {
  ElMessageBox.confirm(
    `确认下线${row.title}吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'info'
    }
  ).then(async () => {
    await changeArticleStatus(row.id, {
      status: 2
    })
    ElMessage.success('下线成功')
    handleSearch()
  })
}
const handleDelete = async (row) => {
  ElMessageBox.confirm(
    `确认删除${row.title}吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'info'
    }
  ).then(async () => {
    await deleteArticle(row.id)
    ElMessage.success('删除成功')
    handleSearch()
  })
} 
</script>