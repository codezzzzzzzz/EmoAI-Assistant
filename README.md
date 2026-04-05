# Vue AI · 心理陪伴

基于 Vue 3 的前端项目，提供 **AI 心理咨询对话**、**情绪日志**、**心理健康知识库** 与 **后台运营管理**，界面采用 Element Plus，对话支持 SSE 流式输出，管理端集成数据可视化。

在线项目: http://101.201.213.200/

<p align="center">
  <img src="docs/images/home.png" alt="Vue AI 心理陪伴 项目横幅" width="100%" />
</p>

---


## 技术栈

| 类别 | 技术 |
| --- | --- |
| 框架 | [Vue 3](https://vuejs.org/)（Composition API + `<script setup>`） |
| 构建 | [Vite](https://vitejs.dev/) |
| 路由 | [Vue Router 4](https://router.vuejs.org/) |
| 状态 | [Pinia](https://pinia.vuejs.org/) |
| UI | [Element Plus](https://element-plus.org/) + [@element-plus/icons-vue](https://github.com/element-plus/element-plus-icons) |
| 网络 | [Axios](https://axios-http.com/)（统一封装于 `src/untils/request.js`） |
| 流式请求 | [@microsoft/fetch-event-source](https://github.com/Azure/fetch-event-source)（心理咨询 SSE） |
| 图表 | [ECharts](https://echarts.apache.org/)（后台看板） |
| 富文本 | [@wangeditor/editor](https://www.wangeditor.com/)（后台文章编辑） |
| 样式 | [Sass](https://sass-lang.com/) / 全局样式 |

---

## 项目特点

- **双端体验**：用户端（首页、咨询、情绪日记、知识库）与管理员后台（数据分析、内容与会话管理）共用工程，通过路由与登录角色区分。
- **流式 AI 对话**：心理咨询页使用 **Server-Sent Events** 拉流，回复逐字呈现，更接近真实对话节奏。
- **情感化交互**：咨询侧栏展示当前情绪识别、风险与建议、「情感花园」等可视化反馈，强化陪伴感。
- **知识沉淀**：前台文章列表与详情页，支持 Markdown 渲染（`MarkdownRenderer`），便于心理科普内容阅读。
- **数据驱动运营**：后台仪表盘提供用户、情绪日志、咨询会话等概览及 **ECharts** 趋势图，辅助运营分析。
- **权限与路由**：`localStorage` 中的 `token` 与 `userInfo.userType` 控制访问；管理员进入 `/back/*`，普通用户停留在前台页面。

---

## 界面预览

<p align="center">
  <img src="docs/images/home.png" alt="首页与品牌落地" width="720" />
  <br />
  <sub>首页 · 品牌落地与引导</sub>
</p>

<p align="center">
  <img src="docs/images/comsole.png" alt="咨询或控制台界面" width="720" />
  <br />
  <sub>咨询 / 控制台界面（文件名以仓库内实际为准）</sub>
</p>

<p align="center">
  <img src="docs/images/backend.png" alt="咨询或控制台界面" width="720" />
  <br />
  <sub>咨询 / 控制台界面（文件名以仓库内实际为准）</sub>
</p>


---

## 环境要求

- [Node.js](https://nodejs.org/) 18+（建议使用 LTS）
- 包管理器：**npm** / **pnpm** / **yarn** 均可

---

## 项目启动方式

在项目根目录 `vue-ai/` 下执行：

```bash
# 安装依赖
npm install

# 本地开发（默认 Vite 开发服务器）
npm run dev
```

浏览器访问终端输出的本地地址（一般为 `http://localhost:5173`）。

```bash
# 生产构建
npm run build

# 本地预览构建结果
npm run preview
```

---

## 接口与代理说明

开发环境下，`vite.config.js` 将 `/api` **代理**到后端服务（便于本地联调）：

```js
proxy: {
  '/api': {
    target: 'http://159.75.169.224:1235',
    changeOrigin: true,
  }
}
```

若你使用自己的后端，请修改 `target` 为实际 API 地址，并保证接口路径与前端 `src/api/` 中定义一致。

---

## 目录结构（简要）

```
vue-ai/
├── src/
│   ├── api/              # 前台 / 管理端接口封装
│   ├── components/       # 布局、导航、富文本、Markdown 等
│   ├── router/           # 路由与权限守卫
│   ├── views/            # 各业务页面
│   ├── untils/           # Axios 封装等
│   ├── assets/           # 静态资源
│   ├── App.vue
│   └── main.js
├── docs/images/          # README 配图
├── vite.config.js
└── package.json
```

---



---

**祝使用愉快。** 
