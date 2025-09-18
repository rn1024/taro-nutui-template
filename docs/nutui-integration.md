# NutUI 集成指南

## 一、安装配置

### 1. 安装依赖

```bash
# 使用 pnpm 安装
pnpm add @nutui/nutui-react-taro @nutui/icons-react-taro
```

### 2. 配置文件修改

在 `config/index.ts` 中添加以下配置：

```typescript
// mini 和 h5 配置中都需要添加
{
  sass: {
    resource: [
      path.resolve(__dirname, '..', 'src/styles/variables.scss'),
      path.resolve(__dirname, '..', 'src/styles/mixins.scss')
    ],
    data: `@import "@nutui/nutui-react-taro/dist/styles/variables.scss";`
  },
  postcss: {
    pxtransform: {
      enable: true,
      config: {
        selectorBlackList: ['nut-'] // 避免转换 NutUI 组件的单位
      }
    }
  },
  compile: {
    include: [path.resolve(__dirname, '..', 'node_modules/@nutui')] // 确保 NutUI 被编译
  }
}
```

### 3. 引入样式

在 `src/app.scss` 中引入 NutUI 样式：

```scss
// 引入 NutUI 样式
@import "@nutui/nutui-react-taro/dist/style.css";
// 引入自定义主题
@import "./styles/nutui-theme.scss";
```

## 二、主题定制

创建 `src/styles/nutui-theme.scss` 文件，覆盖 NutUI 默认变量：

```scss
// 品牌色
$nutui-brand-color: #1890ff !default;
$nutui-color-primary: #1890ff !default;

// 辅助色
$nutui-color-success: #52c41a !default;
$nutui-color-danger: #f5222d !default;
$nutui-color-warning: #faad14 !default;

// 字体大小
$nutui-font-size-base: 28rpx !default;
$nutui-font-size-md: 32rpx !default;
$nutui-font-size-lg: 36rpx !default;
```

## 三、组件封装最佳实践

### 1. 封装 NutUI 按钮组件

```typescript
// src/components/common/NutButton/index.tsx
import { FC, memo } from 'react'
import { Button, ButtonProps } from '@nutui/nutui-react-taro'

interface NutButtonProps extends ButtonProps {
  loading?: boolean
  loadingText?: string
  block?: boolean
}

const NutButton: FC<NutButtonProps> = memo(({ ...props }) => {
  // 组件逻辑
  return <Button {...props} />
})
```

### 2. 表单字段组件

```typescript
// src/components/common/FormField/index.tsx
import { Cell, Input } from '@nutui/nutui-react-taro'

const FormField = ({ label, required, error, ...props }) => {
  return (
    <div className="form-field">
      <Cell title={label}>
        <Input {...props} />
      </Cell>
      {error && <div className="error">{error}</div>}
    </div>
  )
}
```

### 3. 空状态组件

```typescript
// src/components/common/EmptyState/index.tsx
import { Empty } from '@nutui/nutui-react-taro'

const EmptyState = ({ type = 'empty', title, description }) => {
  return (
    <Empty description={
      <View>
        <Text>{title}</Text>
        <Text>{description}</Text>
      </View>
    } />
  )
}
```

## 四、业务组件示例

### 1. 订单卡片组件

```typescript
// src/components/business/OrderCard/index.tsx
import { Cell, Tag, Price } from '@nutui/nutui-react-taro'
import { Right, Location } from '@nutui/icons-react-taro'

const OrderCard = ({ order }) => {
  return (
    <View className="order-card">
      <Tag color={statusColor}>{statusText}</Tag>
      <Cell>
        <View>{order.cargoName}</View>
        <Price price={order.freight} />
      </Cell>
      <View>
        <Location /> {order.startLocation}
      </View>
    </View>
  )
}
```

### 2. 货物列表组件

```typescript
// src/components/business/CargoList/index.tsx
import { PullToRefresh, VirtualList, Skeleton } from '@nutui/nutui-react-taro'

const CargoList = ({ data, loading, onRefresh }) => {
  if (loading) {
    return <Skeleton rows={3} title animated />
  }

  return (
    <PullToRefresh onRefresh={onRefresh}>
      <VirtualList itemData={data}>
        {(item) => <OrderCard order={item} />}
      </VirtualList>
    </PullToRefresh>
  )
}
```

## 五、常用 NutUI 组件

### 基础组件
- **Button** - 按钮
- **Cell** - 单元格
- **Icon** - 图标
- **Overlay** - 遮罩层
- **Popup** - 弹出层

### 表单组件
- **Input** - 输入框
- **Radio** - 单选框
- **Checkbox** - 复选框
- **Switch** - 开关
- **Picker** - 选择器
- **DatePicker** - 日期选择器
- **Uploader** - 上传

### 反馈组件
- **Toast** - 轻提示
- **Notify** - 通知栏
- **Dialog** - 对话框
- **Loading** - 加载

### 展示组件
- **Badge** - 徽标
- **Tag** - 标签
- **Price** - 价格
- **Progress** - 进度条
- **Avatar** - 头像
- **Empty** - 空状态
- **Skeleton** - 骨架屏

### 导航组件
- **Tabs** - 标签页
- **Tabbar** - 标签栏
- **Navbar** - 导航栏
- **Menu** - 菜单
- **Sticky** - 吸顶

### 布局组件
- **Layout** - 布局
- **Row/Col** - 栅格
- **Space** - 间距
- **Divider** - 分割线

### 业务组件
- **Card** - 卡片
- **List** - 列表
- **VirtualList** - 虚拟列表
- **PullToRefresh** - 下拉刷新
- **InfiniteScroll** - 无限滚动

## 六、性能优化

### 1. 按需引入

```typescript
// 推荐：按需引入
import { Button } from '@nutui/nutui-react-taro'

// 避免：全量引入
import * as NutUI from '@nutui/nutui-react-taro'
```

### 2. 虚拟列表

对于大量数据展示，使用 VirtualList 组件：

```typescript
<VirtualList
  itemData={data}
  itemSize={100}
  overscan={5}
>
  {renderItem}
</VirtualList>
```

### 3. 图片优化

使用 NutUI 的图片组件，支持懒加载：

```typescript
import { Image } from '@nutui/nutui-react-taro'

<Image
  src={url}
  lazy
  placeholder="加载中..."
  error="加载失败"
/>
```

## 七、注意事项

### 1. 单位问题
- NutUI 组件内部使用 `px` 单位
- 配置 `pxtransform` 的 `selectorBlackList` 避免转换

### 2. 样式覆盖
- 使用 CSS 变量覆盖主题
- 通过类名覆盖组件样式
- 注意样式权重问题

### 3. 平台兼容
- 部分组件在不同平台表现可能有差异
- 测试时需要在多个平台验证
- 使用条件编译处理平台差异

### 4. TypeScript 支持
- NutUI 提供完整的 TypeScript 类型定义
- 使用时注意导入对应的类型接口

## 八、调试技巧

### 1. 样式调试
```scss
// 开启 NutUI 调试模式
$nutui-debug: true;
```

### 2. 组件调试
```typescript
// 查看组件 props
console.log('Component props:', props)

// 查看组件状态
console.log('Component state:', state)
```

### 3. 性能调试
使用 React DevTools 分析组件渲染性能。

## 九、升级维护

### 1. 版本升级
```bash
# 检查最新版本
pnpm outdated @nutui/nutui-react-taro

# 升级到最新版本
pnpm update @nutui/nutui-react-taro
```

### 2. Breaking Changes
升级前查看[官方更新日志](https://nutui.jd.com/#/zh-CN/guide/changelog)，了解破坏性更新。

### 3. 问题反馈
- [GitHub Issues](https://github.com/jdf2e/nutui-react/issues)
- [官方文档](https://nutui.jd.com/taro/react/#/zh-CN)

## 十、相关资源

- [NutUI React Taro 官方文档](https://nutui.jd.com/taro/react/)
- [NutUI 设计资源](https://nutui.jd.com/#/resource)
- [Taro 官方文档](https://docs.taro.zone/)
- [项目示例代码](./examples/)