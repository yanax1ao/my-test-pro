# Workspace Page - 创新浙江政务服务平台工作台首页

## 1. 需求概述

根据 Figma 设计稿实现"创新浙江政务服务平台"的工作台首页，路由为 `/workspace`。页面包含左侧导航栏、我的待办统计、筛选搜索栏和待办事项数据表格。

## 2. 架构与技术方案

### 技术栈
- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite 8
- **CSS**: 纯 CSS（将设计稿中的 Tailwind CDN 类转换为等效的纯 CSS）
- **路由**: vue-router 4（需要安装）

### 组件树
```
App.vue
  └── <router-view>
        └── WorkspacePage.vue (路由: /workspace)
              ├── SidebarNav.vue (左侧导航栏)
              ├── BreadCrumb.vue (面包屑导航)
              ├── TodoStats.vue (我的待办统计卡片)
              ├── FilterSection.vue (筛选搜索栏)
              └── TodoTable.vue (待办事项数据表格)
```

### 路由配置
- 安装 `vue-router@4`
- 创建 `src/router/index.js`，配置 `/workspace` 路由
- 更新 `src/main.js` 使用 router
- 更新 `src/App.vue` 使用 `<router-view>`

## 3. 影响文件

### 新建文件
| 文件路径 | 类型 | 说明 |
|---------|------|------|
| `src/router/index.js` | 路由配置 | 创建 Vue Router 实例，配置/workspace路由 |
| `src/views/WorkspacePage.vue` | 页面组件 | 工作台首页主页面 |
| `src/components/workspace/SidebarNav.vue` | 组件 | 左侧导航栏 |
| `src/components/workspace/BreadCrumb.vue` | 组件 | 面包屑导航 |
| `src/components/workspace/TodoStats.vue` | 组件 | 待办统计卡片 |
| `src/components/workspace/FilterSection.vue` | 组件 | 筛选搜索区域 |
| `src/components/workspace/TodoTable.vue` | 组件 | 数据表格 |
| `src/assets/workspace/` | 图片目录 | 存放从 Figma 资产复制过来的图片 |

### 修改文件
| 文件路径 | 修改内容 |
|---------|---------|
| `package.json` | 添加 `vue-router` 依赖 |
| `src/main.js` | 引入并使用 router |
| `src/App.vue` | 替换为 `<router-view />` |
| `src/style.css` | 添加 workspace 页面全局样式 |

## 4. 实现细节

### 4.1 设计稿分析

页面布局为左右结构：
- **左侧栏 (256px)**：白底，包含 logo、导航菜单、用户信息卡片
- **右侧主内容区 (1224px)**：灰色背景，包含面包屑、待办统计卡片、筛选区和数据表格

#### 左侧导航栏
- Logo: 蓝色底 `#0366F1` 圆角方块 + "浙" 字 + "创新浙江" 科技管理平台文字
- 导航项 3 个：
  - 工作台首页（选中态：蓝底高亮 `#F0F7FF` + 蓝色左边框 4px + 蓝色文字 `#0366F1`）
  - 事项办理（正常态：灰色文字 `#333`）
  - 服务专区（正常态：灰色文字 `#333`）
- 用户卡片: 头像圆形 + "张三" + "单位信息" + "切换角色"蓝色按钮

#### 面包屑
- 首页 > 工作台首页（灰色箭头分隔）

#### 待办统计
- "我的待办" 标签 + 数字 "5"（蓝色大号）+ "项"
- 右侧蓝色圆形按钮带图标

#### 筛选区域
- 待办类别（空选择框）+ 计划类别（空选择框）+ 搜索（带搜索图标输入框，placeholder: "搜索名称或来源..."）

#### 数据表格
- 表头：序号、待办类别、待办名称、提交时间、计划类别、来源、状态、操作
- 5 条数据行
- 状态标签：待审核（橙色）、待补充（红色）、待确认（蓝色）
- 操作：审核（蓝色边框按钮）+ 查看（灰色边框按钮）

### 4.2 CSS 实现策略

将设计稿中的 Tailwind CDN 类转换为等效的纯 CSS：

| Tailwind 类 | CSS 等效 |
|------------|---------|
| `w-[1480px]` | `width: 1480px` |
| `h-[852px]` | `height: 852px` |
| `flex` | `display: flex` |
| `flex-col` | `flex-direction: column` |
| `justify-center` | `justify-content: center` |
| `items-center` | `align-items: center` |
| `bg-[rgba(255,255,255,1)]` | `background-color: rgba(255,255,255,1)` |
| `rounded-[4px]` | `border-radius: 4px` |
| `font-[Inter]` | `font-family: 'Inter', sans-serif` |
| `font-bold` | `font-weight: 700` |
| `font-medium` | `font-weight: 500` |
| `font-semibold` | `font-weight: 600` |
| `whitespace-nowrap` | `white-space: nowrap` |
| `leading-[21px]` | `line-height: 21px` |
| `tracking-[-0.15px]` | `letter-spacing: -0.15px` |
| `text-[rgba(51,51,51,1)]` | `color: rgba(51,51,51,1)` |
| `gap` | `gap` |

### 4.3 组件实现详情

#### SidebarNav.vue
- 接收 props: 无（静态数据）
- 导航菜单数据使用 reactive/ref 定义
- 当前选中项使用 `ref('workspace')` 管理高亮状态
- 语义化标记：`<nav>`、`<header>`
- 用户卡片区域使用 `<section>` 标签

#### BreadCrumb.vue
- 接收 props: `items` 数组
- 使用 `v-for` 渲染面包屑项，最后一项为当前页（灰色文字），其余为链接样式

#### TodoStats.vue
- 纯展示组件，接收 `count` prop（默认 5）
- 包含蓝色跳转按钮图标

#### FilterSection.vue
- 包含三个输入控件：待办类别 select、计划类别 select、搜索 input
- 搜索框带搜索图标
- 使用 `v-model` 绑定筛选条件

#### TodoTable.vue
- 接收 `data` prop（表格数据数组）
- 使用 `v-for` 循环渲染表格行
- 状态标签根据类型动态渲染不同颜色（待审核/待补充/待确认）
- 语义化 `<table>` 标签

### 4.4 数据流
```
WorkspacePage.vue
  ├── 静态数据定义（导航菜单、表格数据、面包屑数据）
  ├── 传递给各子组件作为 props
  └── 筛选状态管理（filterCategory, filterPlan, searchQuery）
```

### 4.5 表格数据示例
```js
const tableData = [
  { id: 1, category: '立项环节', name: '省重大科技计划A项目立项申请', time: '2026-05-18 14:30', plan: '省重大科技计划', source: '浙江省科技厅', status: 'pending' },
  { id: 2, category: '任务书管理', name: '省基础研究计划B项目任务书审批', time: '2026-05-17 09:15', plan: '省基础研究计划', source: '之江实验室', status: 'pending' },
  { id: 3, category: '验收环节', name: '省重点行业领域C项目验收材料审核', time: '2026-05-16 16:45', plan: '省重点行业领域科技计划', source: '浙江大学', status: 'supplement' },
  { id: 4, category: '立项环节', name: '省地协同D项目立项申请', time: '2026-05-15 11:20', plan: '省地协同项目', source: '杭州市科技局', status: 'pending' },
  { id: 5, category: '任务书管理', name: '省重大科技计划E项目任务书修订', time: '2026-05-14 13:55', plan: '省重大科技计划', source: '西湖大学', status: 'confirmed' },
]
```

## 5. 边界条件与异常处理

- 表格数据为空时显示空状态提示
- 长文本名称使用 text-overflow: ellipsis 处理
- 页面在不同屏幕尺寸下保持可读性，sidebar 折叠

## 6. 图片资源管理

从 Figma 资产目录复制 10 个图片到 `src/assets/workspace/`：
- `image_1.png` ~ `image_10.png`

## 7. 预期结果

1. 访问 `/workspace` 路由时显示完整工作台页面
2. 页面精确还原设计稿视觉效果（尺寸、颜色、间距、字体）
3. 左侧导航栏有高亮选中态
4. 待办统计数字正确显示
5. 筛选控件功能正常
6. 表格数据完整展示 5 条记录
7. 状态标签颜色正确（待审核-橙色、待补充-红色、待确认-蓝色）
8. 操作按钮样式正确