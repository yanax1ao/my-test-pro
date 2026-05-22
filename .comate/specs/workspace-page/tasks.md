# Workspace Page - 创新浙江政务服务平台工作台首页 实现任务

- [ ] Task 1: 安装 vue-router 并创建路由配置
    - 1.1: 运行 npm install vue-router@4 安装依赖
    - 1.2: 创建 src/router/index.js 路由配置文件
    - 1.3: 配置 /workspace 路由指向 WorkspacePage 组件
    - 1.4: 更新 src/main.js 使用 router
    - 1.5: 更新 src/App.vue 替换为 <router-view />

- [ ] Task 2: 复制 Figma 设计稿图片资源到项目
    - 2.1: 创建 src/assets/workspace/ 目录
    - 2.2: 将 image_1.png ~ image_10.png 复制到项目目录

- [ ] Task 3: 创建 SidebarNav.vue 左侧导航栏组件
    - 3.1: 创建组件结构：logo区域、导航菜单列表、用户信息卡片
    - 3.2: 使用 v-for 循环渲染导航菜单
    - 3.3: 实现选中态高亮逻辑（当前选中项蓝色高亮）
    - 3.4: 添加组件样式（纯CSS）

- [ ] Task 4: 创建 BreadCrumb.vue 面包屑组件
    - 4.1: 创建组件接收 items prop
    - 4.2: 使用 v-for 渲染面包屑项和分隔符
    - 4.3: 添加组件样式

- [ ] Task 5: 创建 TodoStats.vue 待办统计卡片组件
    - 5.1: 创建组件接收 count prop
    - 5.2: 渲染数字、文字和跳转按钮
    - 5.3: 添加组件样式

- [ ] Task 6: 创建 FilterSection.vue 筛选搜索组件
    - 6.1: 创建三个筛选项：待办类别、计划类别、搜索
    - 6.2: 使用 v-model 绑定筛选条件
    - 6.3: 搜索框带搜索图标和 placeholder
    - 6.4: 添加组件样式

- [ ] Task 7: 创建 TodoTable.vue 数据表格组件
    - 7.1: 创建表格结构，包含表头和表体
    - 7.2: 使用 v-for 循环渲染数据行
    - 7.3: 状态标签根据不同状态渲染不同颜色
    - 7.4: 操作列包含审核和查看按钮
    - 7.5: 添加空数据状态处理
    - 7.6: 添加组件样式

- [ ] Task 8: 创建 WorkspacePage.vue 主页面组件
    - 8.1: 引入所有子组件并组合布局
    - 8.2: 定义页面数据（导航菜单、表格数据、筛选状态）
    - 8.3: 实现左右两栏布局
    - 8.4: 添加页面级样式

- [ ] Task 9: 添加全局样式并验证
    - 9.1: 在 src/style.css 中添加 workspace 相关全局样式
    - 9.2: 运行 npm run dev 验证页面正常渲染
