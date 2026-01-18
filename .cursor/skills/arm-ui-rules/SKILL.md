---
name: arm-ui-rules
description: This is a new rule
---

# arm-ui 项目专属开发规则
## 1. 基础约定
- 完全遵循User Rules中的React/Next.js通用规范，冲突时以本规则为准
- 项目技术栈：React 18+ + React Router v6+（若为Next.js则用14+ App Router）
- 不使用TypeScript，纯JavaScript开发，关键变量/函数添加语义化注释

## 2. 技术栈约束
- UI组件库：固定使用Ant Design 5+，统一组件风格（按钮、表单、弹窗、卡片等）
- API请求：使用Axios封装，统一请求前缀（/api），添加请求/响应拦截器（处理token、错误提示、请求加载态）
- 样式方案：基础样式用Tailwind CSS，复杂组件样式用CSS Modules，禁止使用Styled Components
- 本地存储：配置参数用localStorage，敏感数据用sessionStorage，禁止使用cookie

## 3. 交互与逻辑规范
- 操作按钮/参数调整功能添加防抖/节流处理，防抖默认300ms，节流默认500ms
- 状态更新：实时数据更新频率控制在100ms/次，避免频繁重渲染
- 权限控制：区分「管理员」「操作员」角色，不同角色展示不同操作权限（如参数修改、功能启停）
- 操作确认：关键参数修改、功能启停操作添加二次确认弹窗，防止误操作

## 4. 项目结构规范
src/
├── components/ # 通用组件（如ControlButtonGroup、StatusCard、ConfigForm）
├── hooks/ # 自定义Hooks（如useDataFetch、useStatusUpdate）
├── api/ # API请求封装（如apiClient.ts、requestHelper.ts）
├── utils/ # 工具函数（如formatUtils.ts、debounceUtils.ts）
├── pages/ # 页面组件（如ControlPage、MonitorPage）（Next.js项目可替换为app/目录）
├── assets/ # 静态资源（图标、样式、静态文件）
├── store/ # 状态管理（如zustand配置）
- 禁止跨目录乱导入，pages/app下组件仅可导入components/hooks/api/utils目录文件

## 5. 部署与兼容
- 兼容Chrome 90+、Edge 90+浏览器，无需兼容IE
- 打包构建：使用Vite（React）/Next.js内置打包工具，开启tree-shaking，单个chunk体积≤200KB
- 环境区分：开发/测试/生产环境配置分离，禁止硬编码环境变量
