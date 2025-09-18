# Auto Cargo Taro 项目开发规范

## 一、项目概述

本项目是基于 Taro 4.x + React 18 + TypeScript 的多端统一开发解决方案，用于汽车货运管理系统的移动端应用开发。

### 技术栈
- **框架**: Taro 4.0.6
- **UI框架**: React 18.x
- **语言**: TypeScript 4.x
- **样式**: Sass/SCSS
- **构建工具**: Webpack 5
- **包管理**: pnpm
- **代码规范**: ESLint + Stylelint
- **测试框架**: Jest + Testing Library

## 二、项目结构规范

```
auto-cargo-taro/
├── config/                # 构建配置
│   ├── dev.js            # 开发环境配置
│   ├── prod.js           # 生产环境配置
│   └── index.js          # 基础配置
├── src/                   # 源代码目录
│   ├── app.config.ts     # 应用配置
│   ├── app.tsx           # 应用入口
│   ├── app.scss          # 全局样式
│   ├── pages/            # 页面文件
│   │   └── [page]/       # 具体页面
│   │       ├── index.tsx
│   │       ├── index.config.ts
│   │       └── index.scss
│   ├── components/       # 组件
│   │   ├── common/       # 通用组件
│   │   └── business/     # 业务组件
│   ├── assets/           # 静态资源
│   │   ├── images/       # 图片
│   │   └── fonts/        # 字体
│   ├── utils/            # 工具函数
│   ├── services/         # API 服务
│   ├── stores/           # 状态管理
│   ├── hooks/            # 自定义 Hooks
│   ├── constants/        # 常量定义
│   └── types/            # TypeScript 类型定义
├── docs/                  # 项目文档
└── __tests__/            # 测试文件

```

### 文件命名规范
1. **组件文件**: 使用 PascalCase，如 `UserCard.tsx`
2. **页面文件**: 统一使用 `index.tsx` 作为入口
3. **工具函数**: 使用 camelCase，如 `formatDate.ts`
4. **常量文件**: 使用 UPPER_SNAKE_CASE，如 `API_ENDPOINTS.ts`
5. **类型定义**: 使用 PascalCase，如 `UserTypes.ts`

## 三、开发流程规范

### 1. 分支管理
```
main/master    # 主分支，保护分支
├── develop    # 开发分支
├── feature/*  # 功能分支
├── bugfix/*   # 修复分支
└── release/*  # 发布分支
```

### 2. 提交规范
遵循 Conventional Commits 规范：
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行的变动）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

示例：
```bash
feat(cargo): 添加货物追踪功能
fix(login): 修复微信登录失败问题
docs: 更新 README 安装说明
```

### 3. 开发命令
```bash
# 安装依赖
pnpm install

# 开发调试
pnpm dev:weapp     # 微信小程序
pnpm dev:h5        # H5
pnpm dev:alipay    # 支付宝小程序

# 构建打包
pnpm build:weapp   # 微信小程序
pnpm build:h5      # H5

# 代码检查
pnpm lint          # ESLint 检查
pnpm lint:fix      # ESLint 自动修复
pnpm stylelint     # 样式检查
pnpm type-check    # TypeScript 类型检查

# 测试
pnpm test          # 运行测试
pnpm test:watch    # 监听模式
pnpm test:coverage # 测试覆盖率
```

## 四、编码规范

### 1. TypeScript 规范
- 显式声明所有函数参数和返回值类型
- 避免使用 `any` 类型，必要时使用 `unknown`
- 优先使用 `interface` 定义对象类型
- 使用 `enum` 定义常量枚举

### 2. React/Taro 规范
- 使用函数组件和 Hooks
- 组件 props 必须定义 TypeScript 接口
- 使用 `memo` 优化组件性能
- 合理拆分组件，保持单一职责

### 3. 样式规范
- 使用 CSS Modules 或 CSS-in-JS 避免样式冲突
- 遵循 BEM 命名规范
- 使用 Sass 变量管理主题色彩
- 移动端使用 `rpx` 单位实现适配

### 4. API 服务规范
- 统一的请求拦截和响应处理
- 错误处理和重试机制
- 请求取消和防抖处理
- 接口类型定义完整

## 五、跨平台兼容规范

### 1. 条件编译
使用环境变量进行平台差异化处理：
```typescript
if (process.env.TARO_ENV === 'weapp') {
  // 微信小程序
} else if (process.env.TARO_ENV === 'h5') {
  // H5
}
```

### 2. API 兼容性
- 使用 Taro 提供的统一 API
- 平台特有功能做好降级处理
- 提供合理的 fallback 方案

### 3. 组件兼容性
- 使用 Taro 内置组件
- 自定义组件需测试多端兼容性
- 样式差异通过条件编译处理

## 六、性能优化规范

### 1. 代码分割
- 路由级别的代码分割
- 按需加载大型依赖库
- 图片等资源懒加载

### 2. 状态管理
- 合理使用全局状态
- 避免不必要的重渲染
- 使用 `useMemo` 和 `useCallback` 优化

### 3. 资源优化
- 图片压缩和格式选择
- 字体文件优化
- 减少 HTTP 请求

### 4. 渲染优化
- 虚拟列表处理长列表
- 避免深层嵌套
- 合理使用 `key` 属性

## 七、安全规范

### 1. 数据安全
- 敏感信息加密存储
- HTTPS 通信
- 防止 XSS 攻击

### 2. 权限控制
- 路由权限拦截
- 接口权限验证
- 数据脱敏处理

### 3. 输入验证
- 前端表单验证
- 防止 SQL 注入
- 文件上传限制

## 八、测试规范

### 1. 单元测试
- 工具函数 100% 覆盖
- 核心业务逻辑必须测试
- 使用 Jest + Testing Library

### 2. 集成测试
- API 接口测试
- 组件交互测试
- 关键流程测试

### 3. 测试文件组织
```typescript
// 测试文件与源文件同名
src/utils/formatDate.ts
src/utils/__tests__/formatDate.test.ts

// 或使用 __tests__ 目录
src/__tests__/
```

## 九、文档规范

### 1. 代码注释
- 复杂逻辑必须注释
- JSDoc 注释函数和组件
- TODO 注释标记待优化项

### 2. README 维护
- 项目介绍和快速开始
- 开发和部署说明
- 常见问题解答

### 3. CHANGELOG
- 记录版本更新内容
- 标记 Breaking Changes
- 提供升级指南

## 十、持续集成

### 1. Pre-commit
- 代码格式化
- ESLint 检查
- 类型检查

### 2. CI/CD
- 自动化测试
- 代码质量检查
- 自动化部署

## 十一、团队协作规范

### 1. Code Review
- PR 必须经过 review
- 关注代码质量和规范
- 提供建设性反馈

### 2. 知识分享
- 定期技术分享
- 维护最佳实践文档
- 问题和解决方案记录

### 3. 沟通规范
- 及时同步开发进度
- 问题及时反馈
- 保持文档更新

## 附录：常用资源

- [Taro 官方文档](https://docs.taro.zone/)
- [React 文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [项目 API 文档](./api-docs.md)
- [UI 设计规范](./ui-design-guide.md)