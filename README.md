# Auto Cargo Taro 小程序

## 项目介绍

Auto Cargo Taro 是无人车货运系统的微信小程序客户端，基于 Taro 4.x 框架开发，支持多端编译。

## 技术栈

- **框架**: Taro 4.0.6
- **UI框架**: React 18
- **语言**: TypeScript 5.4
- **样式**: Less
- **构建**: Webpack 5

## 项目结构

```
auto-cargo-taro/
├── config/                 # Taro 配置文件
│   ├── index.ts           # 主配置
│   ├── dev.ts            # 开发环境配置
│   └── prod.ts           # 生产环境配置
├── src/
│   ├── app.tsx           # 应用入口
│   ├── app.config.ts     # 小程序配置
│   ├── app.less          # 全局样式
│   └── pages/            # 页面目录
│       └── index/        # 首页
├── babel.config.js       # Babel 配置
├── tsconfig.json        # TypeScript 配置
└── project.config.json  # 小程序项目配置
```

## 快速开始

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 开发模式

```bash
# 微信小程序
npm run dev:weapp

# H5
npm run dev:h5

# 支付宝小程序
npm run dev:alipay

# 百度小程序
npm run dev:swan

# 字节跳动小程序
npm run dev:tt
```

### 构建发布

```bash
# 微信小程序
npm run build:weapp

# H5
npm run build:h5

# 支付宝小程序
npm run build:alipay
```

构建产物会生成在 `dist` 目录下。

## 开发说明

### 目录规范

- `pages/` - 页面组件，每个页面一个文件夹
- `components/` - 公共组件
- `utils/` - 工具函数
- `services/` - API 服务
- `assets/` - 静态资源

### 页面配置

每个页面需要包含以下文件：
- `index.tsx` - 页面组件
- `index.config.ts` - 页面配置
- `index.less` - 页面样式

### 环境变量

不同环境的配置文件：
- `.env.development` - 开发环境
- `.env.production` - 生产环境

### API 接口

小程序通过 `mini-bff` 服务访问后端：

```typescript
// 开发环境
const API_BASE = 'http://localhost:3001/api'

// 生产环境
const API_BASE = 'https://api.auto-cargo.com/mini-bff/api'
```

## 小程序发布

### 微信小程序

1. 构建项目：`npm run build:weapp`
2. 使用微信开发者工具打开 `dist` 目录
3. 上传代码到微信公众平台
4. 提交审核并发布

### 配置说明

在 `project.config.json` 中配置：
- `appid`: 小程序 AppID
- `projectname`: 项目名称
- `description`: 项目描述

## 功能模块

- 🚗 **车辆追踪**: 实时查看无人车位置
- 📦 **订单管理**: 创建、查看、取消订单
- 🗺️ **路线规划**: 查看配送路线
- 👤 **个人中心**: 用户信息管理
- 📱 **消息通知**: 订单状态推送

## 相关项目

- **auto-cargo-fe**: 管理后台 Monorepo 项目
- **mini-bff**: 小程序 BFF 服务

## 注意事项

1. 开发前需要配置微信开发者工具
2. 需要在微信公众平台配置服务器域名
3. 真机调试需要 HTTPS 协议
4. 注意小程序包大小限制（主包 2MB）

## License

MIT