<template>
  <div class="workspace">
    <!-- 左侧导航 -->
    <aside class="sidebar">
      <!-- Logo / 品牌区域 -->
      <div class="sidebar-header">
        <div class="brand">
          <div class="logo-icon">
            <span class="logo-text">浙</span>
          </div>
          <div class="brand-info">
            <h1 class="brand-title">"创新浙江"<br/>科技管理平台</h1>
            <p class="brand-subtitle">管理端</p>
          </div>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav class="nav-menu">
        <div class="nav-item nav-item--active">
          <span class="nav-indicator"></span>
          <svg class="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2.5" y="2.5" width="5.83" height="7.5" rx="1" fill="#0366F1"/>
            <rect x="11.67" y="2.5" width="5.83" height="4.17" rx="1" fill="#0366F1"/>
            <rect x="11.67" y="10" width="5.83" height="7.5" rx="1" fill="#0366F1"/>
            <rect x="2.5" y="13.33" width="5.83" height="4.17" rx="1" fill="#0366F1"/>
          </svg>
          <span class="nav-label nav-label--active">工作台首页</span>
        </div>
        <div class="nav-item">
          <svg class="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="5" y="1.67" width="10" height="16.67" rx="1.67" stroke="#333" stroke-width="1.67" fill="none"/>
            <rect x="1.67" y="10" width="3.33" height="8.33" rx="0.83" fill="#333"/>
            <rect x="15" y="7.5" width="3.33" height="10.83" rx="0.83" fill="#333"/>
            <line x1="8.33" y1="5" x2="11.67" y2="5" stroke="#333" stroke-width="1.67"/>
            <line x1="8.33" y1="8.33" x2="11.67" y2="8.33" stroke="#333" stroke-width="1.67"/>
            <line x1="8.33" y1="11.67" x2="11.67" y2="11.67" stroke="#333" stroke-width="1.67"/>
            <line x1="8.33" y1="15" x2="11.67" y2="15" stroke="#333" stroke-width="1.67"/>
          </svg>
          <span class="nav-label">机构画像</span>
        </div>
        <div class="nav-item">
          <svg class="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="1.67" y="12.5" width="11.67" height="5" rx="1" fill="#333"/>
            <circle cx="7.5" cy="5.83" r="3.33" fill="#333"/>
            <rect x="15.83" y="12.61" width="2.5" height="4.89" rx="0.5" fill="#333"/>
            <rect x="13.33" y="2.61" width="2.51" height="6.46" rx="0.5" fill="#333"/>
          </svg>
          <span class="nav-label">科技人员画像</span>
        </div>
      </nav>

      <!-- 用户信息 -->
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-info">
            <div class="user-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 15C6.5 12.5 9 10 12 10C15 10 17.5 12.5 19 15" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="12" cy="6" r="3" stroke="white" stroke-width="1.5" fill="none"/>
              </svg>
            </div>
            <div class="user-text">
              <p class="user-name">系统管理员</p>
              <p class="user-role">管理账号</p>
            </div>
          </div>
          <button class="btn-settings">账号设置</button>
        </div>
      </div>
    </aside>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 顶部占位（搜索栏区域） -->
      <div class="top-bar"></div>

      <div class="content-wrapper">
        <!-- 面包屑 -->
        <div class="breadcrumb">
          <span class="breadcrumb-item breadcrumb-item--inactive">首页</span>
          <svg class="breadcrumb-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5.25 3.5L8.75 7L5.25 10.5" stroke="#999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="breadcrumb-item breadcrumb-item--active">工作台首页</span>
        </div>

        <!-- 待办卡片 -->
        <div class="todo-card">
          <div class="todo-card-inner">
            <div class="todo-info">
              <p class="todo-title">我的待办</p>
              <div class="todo-count">
                <span class="todo-number">5</span>
                <span class="todo-unit">项</span>
              </div>
            </div>
            <div class="todo-icon-wrapper">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M13.33 3.33H26.67L33.33 13.33V33.33C33.33 35.17 31.83 36.67 30 36.67H10C8.17 36.67 6.67 35.17 6.67 33.33V6.67C6.67 4.83 8.17 3.33 10 3.33H13.33Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13.33 3.33V13.33H23.33" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="13.33" y1="18.33" x2="26.67" y2="18.33" stroke="white" stroke-width="2" stroke-linecap="round"/>
                <line x1="13.33" y1="26.67" x2="20" y2="26.67" stroke="white" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- 筛选 / 搜索区域 -->
        <div class="filter-section">
          <div class="filter-bar">
            <!-- 待办类别 -->
            <div class="filter-field">
              <label class="filter-label">待办类别</label>
              <select class="filter-select">
                <option>全部</option>
              </select>
            </div>
            <!-- 计划类别 -->
            <div class="filter-field">
              <label class="filter-label">计划类别</label>
              <select class="filter-select">
                <option>全部</option>
              </select>
            </div>
            <!-- 搜索 -->
            <div class="filter-field">
              <label class="filter-label">搜索</label>
              <div class="search-box">
                <svg class="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="7.33" cy="7.33" r="4.33" stroke="#999" stroke-width="1.5"/>
                  <line x1="10.67" y1="10.67" x2="14" y2="14" stroke="#999" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <input type="text" class="search-input" placeholder="搜索名称或来源..." />
              </div>
            </div>
          </div>

          <!-- 数据表格 -->
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="col-index">序号</th>
                  <th class="col-category">待办类别</th>
                  <th class="col-name">待办名称</th>
                  <th class="col-time">提交时间</th>
                  <th class="col-plan">计划类别</th>
                  <th class="col-source">来源</th>
                  <th class="col-status">状态</th>
                  <th class="col-action">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in todoList" :key="item.id">
                  <td class="col-index">{{ item.id }}</td>
                  <td class="col-category">
                    <span class="tag tag--blue">{{ item.category }}</span>
                  </td>
                  <td class="col-name">{{ item.name }}</td>
                  <td class="col-time">{{ item.time }}</td>
                  <td class="col-plan">{{ item.plan }}</td>
                  <td class="col-source">{{ item.source }}</td>
                  <td class="col-status">
                    <span class="tag" :class="statusClass(item.status)">{{ item.status }}</span>
                  </td>
                  <td class="col-action">
                    <button class="btn-action btn-action--primary">审核</button>
                    <button class="btn-action btn-action--default">查看</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const todoList = ref([
  {
    id: 1,
    category: '立项环节',
    name: '省重大科技计划A项目立项申请',
    time: '2026-05-18 14:30',
    plan: '省重大科技计划',
    source: '浙江省科技厅',
    status: '待审核'
  },
  {
    id: 2,
    category: '任务书管理',
    name: '省基础研究计划B项目任务书审批',
    time: '2026-05-17 09:15',
    plan: '省基础研究计划',
    source: '之江实验室',
    status: '待审核'
  },
  {
    id: 3,
    category: '验收环节',
    name: '省重点行业领域C项目验收材料审核',
    time: '2026-05-16 16:45',
    plan: '省重点行业领域科技计划',
    source: '浙江大学',
    status: '待补充'
  },
  {
    id: 4,
    category: '立项环节',
    name: '省地协同D项目立项申请',
    time: '2026-05-15 11:20',
    plan: '省地协同项目',
    source: '杭州市科技局',
    status: '待审核'
  },
  {
    id: 5,
    category: '任务书管理',
    name: '省重大科技计划E项目任务书修订',
    time: '2026-05-14 13:55',
    plan: '省重大科技计划',
    source: '西湖大学',
    status: '待确认'
  }
])

const statusClass = (status) => {
  switch (status) {
    case '待审核': return 'tag--orange'
    case '待补充': return 'tag--red'
    case '待确认': return 'tag--blue'
    default: return ''
  }
}
</script>

<style lang="scss" scoped>
// ===== 颜色变量 =====
$color-white: #FFFFFF;
$color-bg: #F5F5F5;
$color-primary: #0366F1;
$color-primary-light: #F0F7FF;
$color-primary-10: rgba(3, 102, 241, 0.1);
$color-text-dark: #333333;
$color-text-secondary: #666666;
$color-text-muted: #999999;
$color-border: #EEEEEE;
$color-orange: #FA7312;
$color-orange-10: rgba(250, 115, 18, 0.1);
$color-red: #E63633;
$color-red-10: rgba(230, 54, 51, 0.1);
$sidebar-width: 256px;

// ===== 全局布局 =====
.workspace {
  display: flex;
  width: 100%;
  height: 100vh;
  background: $color-bg;
  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

// ===== 左侧导航 =====
.sidebar {
  width: $sidebar-width;
  height: 100vh;
  background: $color-white;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  border-right: 1px solid $color-border;
}

.sidebar-header {
  padding: 24px 24px 1px;
  border-bottom: 1px solid $color-border;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: $color-primary;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  .logo-text {
    color: $color-white;
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
  }
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-size: 16px;
  font-weight: 700;
  color: $color-text-dark;
  line-height: 24px;
  margin: 0;
}

.brand-subtitle {
  font-size: 12px;
  color: $color-text-muted;
  margin: 0;
  line-height: 18px;
}

// ===== 导航菜单 =====
.nav-menu {
  flex: 1;
  padding: 24px 16px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 4px;
  cursor: pointer;
  position: relative;
  margin-bottom: 8px;
  transition: background 0.2s;

  &:hover {
    background: $color-primary-light;
  }

  &--active {
    background: $color-primary-light;

    .nav-indicator {
      position: absolute;
      left: -16px;
      top: 0;
      width: 4px;
      height: 45px;
      background: $color-primary;
      border-radius: 0 4px 4px 0;
    }
  }
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.nav-label {
  font-size: 14px;
  font-weight: 500;
  color: $color-text-dark;
  line-height: 21px;

  &--active {
    color: $color-primary;
  }
}

// ===== 用户区域 =====
.sidebar-footer {
  padding: 17px 16px 0;
  border-top: 1px solid $color-border;
}

.user-card {
  background: $color-bg;
  border-radius: 4px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 48px;
  height: 48px;
  background: $color-primary;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-text {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: $color-text-dark;
  margin: 0;
  line-height: 21px;
}

.user-role {
  font-size: 12px;
  color: $color-text-muted;
  margin: 0;
  line-height: 18px;
}

.btn-settings {
  width: 100%;
  height: 32px;
  background: $color-primary;
  color: $color-white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
}

// ===== 主内容区 =====
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.top-bar {
  height: 1px;
  background: $color-border;
  flex-shrink: 0;
}

.content-wrapper {
  flex: 1;
  padding: 16px 24px 0;
  overflow-y: auto;
}

// ===== 面包屑 =====
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.breadcrumb-item {
  font-size: 14px;
  color: $color-text-secondary;
  line-height: 21px;

  &--inactive {
    color: $color-text-muted;
  }

  &--active {
    color: $color-text-dark;
  }
}

.breadcrumb-arrow {
  flex-shrink: 0;
}

// ===== 待办卡片 =====
.todo-card {
  background: $color-white;
  border: 1px solid $color-border;
  border-radius: 4px;
  padding: 25px;
  margin-bottom: 16px;
}

.todo-card-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.todo-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.todo-title {
  font-size: 14px;
  color: $color-text-secondary;
  margin: 0;
}

.todo-count {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.todo-number {
  font-size: 48px;
  font-weight: 700;
  color: $color-primary;
  line-height: 1;
}

.todo-unit {
  font-size: 16px;
  color: $color-text-muted;
}

.todo-icon-wrapper {
  width: 80px;
  height: 80px;
  background: $color-primary;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

// ===== 筛选区域 =====
.filter-section {
  background: $color-white;
  border: 1px solid $color-border;
  border-radius: 4px;
  padding: 25px;
}

.filter-bar {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-label {
  font-size: 12px;
  font-weight: 500;
  color: $color-text-secondary;
  line-height: 18px;
}

.filter-select {
  height: 37px;
  padding: 0 12px;
  border: 1px solid $color-border;
  border-radius: 4px;
  font-size: 14px;
  color: $color-text-dark;
  background: $color-white;
  outline: none;
  cursor: pointer;
  appearance: auto;

  &:focus {
    border-color: $color-primary;
  }
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 39px;
  padding: 8px 12px 8px 36px;
  border: 1px solid $color-border;
  border-radius: 4px;
  font-size: 14px;
  color: $color-text-dark;
  outline: none;
  background: $color-white;

  &::placeholder {
    color: rgba(51, 51, 51, 0.5);
  }

  &:focus {
    border-color: $color-primary;
  }
}

// ===== 数据表格 =====
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid $color-border;

  thead {
    background: $color-primary-light;
  }

  th {
    font-size: 13px;
    font-weight: 600;
    color: $color-text-secondary;
    text-align: left;
    padding: 13px 16px;
    border-bottom: 1px solid $color-border;
    white-space: nowrap;
  }

  td {
    font-size: 14px;
    color: $color-text-secondary;
    padding: 18px 16px;
    border-bottom: 1px solid $color-border;
    white-space: nowrap;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr:hover {
    background: $color-primary-light;
  }

  .col-index { width: 60px; }
  .col-category { width: 117px; }
  .col-name { 
    width: 255px; 
    color: $color-text-dark;
    font-weight: 500;
  }
  .col-time { width: 153px; }
  .col-plan { width: 188px; }
  .col-source { width: 117px; }
  .col-status { width: 93px; }
  .col-action { 
    width: 142px; 
    text-align: center;
    padding-right: 8px;
  }

  th.col-action {
    text-align: center;
  }
}

// ===== 标签 =====
.tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;

  &--blue {
    background: $color-primary-10;
    color: $color-primary;
  }

  &--orange {
    background: $color-orange-10;
    color: $color-orange;
  }

  &--red {
    background: $color-red-10;
    color: $color-red;
  }
}

// ===== 操作按钮 =====
.btn-action {
  height: 32px;
  width: 50px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;

  &--primary {
    background: $color-white;
    color: $color-primary;
    border: 1px solid $color-primary;

    &:hover {
      background: $color-primary-light;
    }
  }

  &--default {
    background: $color-white;
    color: $color-text-secondary;
    border: 1px solid $color-border;

    &:hover {
      border-color: $color-text-muted;
    }
  }

  & + & {
    margin-left: 8px;
  }
}
</style>
