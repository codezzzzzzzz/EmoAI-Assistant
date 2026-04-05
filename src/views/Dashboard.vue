<template>
  <div class="dashboard-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="avatar users">
              <el-image :src="iconUrl1" alt="用户头像" style="width: 40px; height: 40px;"></el-image>
            </div>
            <div class="info">
              <p class="title">用户总数</p>
              <p class="value">{{ aiData.systemOverview?.totalUsers || 0 }}</p>
              <p class="subtitle-title">活跃用户:{{ aiData.systemOverview?.activeUsers || 0 }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="avatar like">
              <el-image :src="iconUrl2" alt="情绪日志" style="width: 40px; height: 40px;"></el-image>
            </div>
            <div class="info">
              <p class="title">情绪日志总数</p>
              <p class="value">{{ aiData.systemOverview?.totalDiaries || 0 }}</p>
              <p class="subtitle-title">今日新增:{{ aiData.systemOverview?.todayNewDiaries || 0 }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="avatar comments">
              <el-image :src="iconUrl3" alt="咨询会话" style="width: 40px; height: 40px;"></el-image>
            </div>
            <div class="info">
              <p class="title">咨询会话</p>
              <p class="value">{{ aiData.systemOverview?.totalSessions || 0 }}</p>
              <p class="subtitle-title">今日新增:{{ aiData.systemOverview?.todayNewSessions || 0 }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="card-content">
            <div class="avatar smile">
              <el-image :src="iconUrl4" alt="平均情绪" style="width: 40px; height: 40px;"></el-image>
            </div>
            <div class="info">
              <p class="title">平均情绪</p>
              <p class="value">{{ aiData.systemOverview?.avgMoodScore || 0 }}/10</p>
              <p class="subtitle-title">情绪健康指数</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card style="width:100%;">
          <template #header>
            <div class="card-content">
              情绪趋势分析
            </div>
          </template>
          <div class="chart-container">
            <!-- 图表将在这里渲染 -->
            <div ref="emotionChartRef" style="height: 300px;width:100%;"></div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card style="width:100%;">
          <template #header>
            <div class="card-content">
              咨询会话统计
            </div>
          </template>
          <div class="chart-container">
            <!-- 图表将在这里渲染 -->
            <div ref="consultationChartRef" style="height: 300px;width:100%;"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row style="margin-top:20px">
      <el-card style="width:100%;">
        <template #header>
          <div class="card-content">
            用户活跃度趋势
          </div>
        </template>
        <div class="chart-container">
          <!-- 图表将在这里渲染 -->
          <div ref="userActivityChartRef" style="height: 300px;width:100%;"></div>
        </div>
      </el-card>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAnalyticsOverview } from '@/api/admin'
import * as echarts from 'echarts'

const iconUrl1 = new URL('@/assets/images/users.png', import.meta.url).href
const iconUrl2 = new URL('@/assets/images/like.png', import.meta.url).href
const iconUrl3 = new URL('@/assets/images/comments.png', import.meta.url).href
const iconUrl4 = new URL('@/assets/images/smile.png', import.meta.url).href

// 图表引用
const emotionChartRef = ref(null)
let emotionChart = null

// 初始化aiData，包含默认结构
const aiData = ref({
  systemOverview: {
    totalUsers: 0,
    activeUsers: 0,
    totalDiaries: 0,
    todayNewDiaries: 0,
    totalSessions: 0,
    todayNewSessions: 0,
    avgMoodScore: 0,
    emotionTrend: []
  }
})

onMounted(() => {
  getAnalyticsOverview().then(res => {
    console.log('API response:', res)
    // 合并返回的数据
    aiData.value = {
      ...aiData.value,
      ...res
    }
    console.log('Updated aiData:', aiData.value)
    // 数据加载完成后初始化图表
    initCharts()
  }).catch(error => {
    console.error('Failed to get analytics data:', error)
    // 即使数据加载失败，也初始化图表（显示空数据）
    initCharts()
  })
})

//初始化图表
const initCharts = () => {
  initEmotionChart()
  initConsultationChart()
  initUserActivityChart()
}
const consultationChartRef = ref(null)
let consultationChart = null
const initEmotionChart = () => {

  if (!emotionChartRef.value) return
  if (emotionChart) emotionChart.dispose()// dispose()方法用于销毁图表实例，释放资源
  //创建实例
  emotionChart = echarts.init(emotionChartRef.value)

  //获取情绪趋势的数据
  const TrendData = aiData.value.emotionTrend
  console.log('TrendData:', TrendData)

  //配置项
  const option = {
    title: {
      text: '情绪趋势分析',
      color: '#333',
      fontSize: 16,
      fontWeight: 600,
      left: 'center',
      top: 10,
      marginBottom: 20
    },
    tooltip: {
      trigger: 'axis',
      borderWidth: 1,
      borderColor: '#e5e5e5',
      padding: 10,
      textStyle: {
        color: '#333',
        fontSize: 12
      }
    },
    legend: {
      data: ['平均情绪评分', '记录数量'],
      top: 40
    },
    xAxis: {
      type: 'category',
      data: TrendData.map(item => item.date),
      axisLine: {
        lineStyle: {
          color: '#333'
        }
      },
      axisLabel: {
        color: '#333',
        fontSize: 12
      }
    },
    yAxis: [{
      type: 'value',
      name: '情绪评分',
      position: 'left',
      axisLabel: {
        color: '#333',
        fontSize: 12
      },
    }, {
      type: 'value',
      name: '记录数量',
      position: 'right',
      axisLabel: {
        color: "#333",
        fontSize: 12
      }
    }],
    series: [{
      name: '平均情绪评分',
      type: 'line',
      data: TrendData.map(item => item.avgMoodScore),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#43e97b'
      },
      itemStyle: {
        color: '#43e97b'
      }
    }, {
      name: '记录数量',
      type: 'line',
      data: TrendData.map(item => item.recordCount),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#f093fb'
      },
      itemStyle: {
        color: '#f093fb'
      }
    }],
    grid: {
      left: '3%',
      right: '3%',
      top: 80,
      bottom: '3%'
    }
  }
  emotionChart.setOption(option)
}
const initConsultationChart = () => {

  if (!consultationChartRef.value) return
  if (consultationChart) consultationChart.dispose()// dispose()方法用于销毁图表实例，释放资源
  //创建实例
  consultationChart = echarts.init(consultationChartRef.value)
  //获取咨询会话统计数据
  const dailyTrend = aiData.value.consultationStats.dailyTrend
  console.log('dailyTrend:', dailyTrend)
  const option = {
    title: {
      text: '咨询活动统计',
      textStyle: {
        fontSize: 16,
        fontWeight: 600,
        color: '#2d3436'
      },
      left: 'center',
      top: 10
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#fab1a0',
      borderWidth: 1,
      textStyle: {
        color: '#2d3436'
      }
    },
    legend: {
      data: ['会话数量', '参与用户数'],
      top: 40,
      textStyle: {
        color: '#636e72'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: 80,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dailyTrend.map(item => item.date),
      axisLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.3)'
        }
      },
      axisLabel: {
        color: '#636e72'
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#636e72'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.1)'
        }
      }
    },
    series: [
      {
        name: '会话数量',
        type: 'bar',
        data: dailyTrend.map(item => item.sessionCount),
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#74b9ff' },
              { offset: 1, color: '#0984e3' }
            ]
          }
        },
        barWidth: '40%'
      },
      {
        name: '参与用户数',
        type: 'bar',
        data: dailyTrend.map(item => item.userCount),
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#fdcb6e' },
              { offset: 1, color: '#f39c12' }
            ]
          }
        },
        barWidth: '40%'
      }
    ]
  }
  consultationChart.setOption(option)
}
const userActivityChartRef = ref(null)
let userActivityChart = null
const initUserActivityChart = () => {
  if (!userActivityChartRef.value) return
  if (userActivityChart) userActivityChart.dispose()// dispose()方法用于销毁图表实例，释放资源
  //创建实例
  userActivityChart = echarts.init(userActivityChartRef.value)
  //获取用户活跃度趋势数据
  const activityData = aiData.value.userActivity
  console.log('activityData:', activityData)
  const option = {
    title: {
      text: '用户活跃度趋势',
      textStyle: {
        fontSize: 16,
        fontWeight: 600,
        color: '#2d3436'
      },
      left: 'center',
      top: 10
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#fab1a0',
      borderWidth: 1,
      textStyle: {
        color: '#2d3436'
      }
    },
    legend: {
      data: ['活跃用户', '新增用户', '日记用户', '咨询用户'],
      top: 40,
      textStyle: {
        color: '#636e72'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: 80,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: activityData.map(item => item.date),
      axisLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.3)'
        }
      },
      axisLabel: {
        color: '#636e72'
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#636e72'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(244, 162, 97, 0.1)'
        }
      }
    },
    series: [
      {
        name: '活跃用户',
        type: 'line',
        data: activityData.map(item => item.activeUsers),
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#a29bfe'
        },
        itemStyle: {
          color: '#a29bfe'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(162, 155, 254, 0.4)' },
              { offset: 1, color: 'rgba(162, 155, 254, 0.1)' }
            ]
          }
        }
      },
      {
        name: '新增用户',
        type: 'line',
        data: activityData.map(item => item.newUsers),
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#fdcb6e'
        },
        itemStyle: {
          color: '#fdcb6e'
        }
      },
      {
        name: '日记用户',
        type: 'line',
        data: activityData.map(item => item.diaryUsers),
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#00b894'
        },
        itemStyle: {
          color: '#00b894'
        }
      },
      {
        name: '咨询用户',
        type: 'line',
        data: activityData.map(item => item.consultationUsers),
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#fab1a0'
        },
        itemStyle: {
          color: '#fab1a0'
        }
      }
    ]
  }
  userActivityChart.setOption(option)
}
</script>
<style lang="scss" scoped>
.dashboard-container {
  .card-content {
    display: flex;
    align-items: center;

    .avatar {
      margin-right: 12px;
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;

      &.users {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }

      &.like {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      }

      &.comments {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      }

      &.smile {
        background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      }
    }

    .info {
      .title {
        font-size: 14px;
        color: #7f8c8d;
        margin-bottom: 4px;
      }

      .value {
        font-size: 24px;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 4px
      }

      .subtitle-title {
        font-size: 12px;
        color: #95a5a6;
      }
    }
  }

  .chart-content {
    padding: 20px;
    height: 300px;
    position: relative;

    canvas {
      width: 100% !important;
      height: 100% !important;
    }

    .consultation-stats {
      display: flex;
      justify-content: space-around;
      margin-bottom: 20px;

      .stat-item {
        text-align: center;

        .stat-label {
          font-size: 12px;
          color: #7f8c8d;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
        }
      }
    }
  }
}
</style>