// 导入axios实例
import service from '@/untils/request'

/**
 * 登录接口
 * @param {Object} data - 登录数据
 * @returns {Promise} - 登录请求结果
 */
export function login(data) {
  return service.post('/user/login', data)
}

/**
 * 获取分类树接口
 * @returns {Promise} - 分类树数据
 */
export function categoryTree() {
  return service.get('/knowledge/category/tree')
}

/**
 * 获取文章列表接口
 * @param {Object} params - 分页参数
 * @returns {Promise} - 文章列表数据
 */
export function articlePage(params) {
  return service.get('/knowledge/article/page', { params })
}

/**
 * 上传文件接口
 * @param {File} file - 要上传的文件
 * @param {Object} businessInfo - 业务信息
 * @returns {Promise} - 上传结果
 */
export function uploadFile(file, businessInfo) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', "ARTICLE")
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', "cover")
  return service.post('/file/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

/**
 * 创建文章接口
 * @param {Object} data - 文章数据
 * @returns {Promise} - 创建结果
 */
export function createArticle(data) {
  return service.post('/knowledge/article', data)
}

/**
 * 获取文章详情接口
 * @param {string} id - 文章ID
 * @returns {Promise} - 文章详情数据
 */
export function getArticle(id) {
  return service.get(`/knowledge/article/${id}`)
}

/**
 * 更新文章接口
 * @param {string} id - 文章ID
 * @param {Object} data - 文章数据
 * @returns {Promise} - 更新结果
 */
export function updateArticle(id, data) {
  return service.put(`/knowledge/article/${id}`, data)
}

/**
 * 修改文章状态接口
 * @param {string} id - 文章ID
 * @param {Object} data - 状态数据
 * @returns {Promise} - 修改结果
 */
export function changeArticleStatus(id, data) {
  return service.put(`/knowledge/article/${id}/status`, data)
}

/**
 * 删除文章接口
 * @param {string} id - 文章ID
 * @returns {Promise} - 删除结果
 */
export function deleteArticle(id) {
  return service.delete(`/knowledge/article/${id}`)
}

export function getConsultationPage(params) {
  return service.get('/psychological-chat/sessions', { params })
}

export function getSessionDetail(sessionId) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
export function getEmotionalPage(params) {
  return service.get('/emotion-diary/admin/page', { params })
}
export function deleteEmotional(id) {
  return service.delete(`/emotion-diary/admin/${id}`)
}
export function getAnalyticsOverview() {
  return service.get(`/data-analytics/overview`)

}
export function logout() {
  return service.post('/user/logout')
}
export function getRegisterPage(data) {
  return service.post('/user/add', data)
}