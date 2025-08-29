# Calculator Frontend

这是一个使用 Next.js 和 ConnectRPC 构建的现代计算器前端应用。

## 功能特性

- ✨ 现代化的用户界面
- 🔢 支持基础四则运算（加、减、乘、除）
- 🌐 通过 ConnectRPC 与后端实时通信
- 📱 响应式设计，支持移动设备
- 📊 计算历史记录（显示最近5条）
- ⚡ 实时显示计算结果
- 🚨 完善的错误处理
- 🧪 全面的单元测试和集成测试

## 技术栈

- **Next.js 14** - React 框架
- **TypeScript** - 类型安全
- **ConnectRPC** - gRPC-Web 兼容的 RPC 框架
- **CSS Modules** - 组件级样式
- **Jest** - 测试框架
- **Testing Library** - React 组件测试

## 快速开始

### 前置要求

- Node.js 18 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 生成 ConnectRPC 客户端代码

```bash
npm run gen
# 或
yarn gen
```

### 开发模式运行

```bash
npm run dev
# 或
yarn dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 构建生产版本

```bash
npm run build
npm run start
# 或
yarn build
yarn start
```

## 测试

### 运行所有测试

```bash
npm test
# 或
yarn test
```

### 监视模式运行测试

```bash
npm run test:watch
# 或
yarn test:watch
```

### 生成测试覆盖率报告

```bash
npm test -- --coverage
# 或
yarn test --coverage
```

## 项目结构

```
frontend/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # 全局样式
│   │   ├── layout.tsx       # 根布局
│   │   ├── page.tsx         # 主页面
│   │   └── __tests__/       # 页面测试
│   ├── components/          # React 组件
│   │   ├── Calculator.tsx   # 计算器主组件
│   │   ├── Calculator.module.css # 组件样式
│   │   └── __tests__/       # 组件测试
│   ├── lib/                 # 工具库
│   │   ├── client.ts        # ConnectRPC 客户端
│   │   └── __tests__/       # 库测试
│   ├── types/               # TypeScript 类型定义
│   │   ├── calculator.ts    # 计算器类型
│   │   └── __tests__/       # 类型测试
│   └── __tests__/           # 集成测试
├── proto/                   # Protocol Buffers 定义
├── gen/                     # 生成的代码 (gitignore)
├── jest.config.js           # Jest 配置
├── jest.setup.js            # Jest 设置
├── next.config.js           # Next.js 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 项目依赖
```

## API 接口

计算器前端通过 ConnectRPC 与后端通信，支持以下操作：

- `Add(a, b)` - 加法运算
- `Subtract(a, b)` - 减法运算
- `Multiply(a, b)` - 乘法运算
- `Divide(a, b)` - 除法运算

所有操作都是异步的，支持错误处理和加载状态显示。

## 测试策略

### 单元测试
- **组件测试**: 测试 Calculator 组件的所有功能
- **工具库测试**: 测试 ConnectRPC 客户端
- **类型测试**: 验证 TypeScript 类型定义
- **页面测试**: 测试页面组件的渲染

### 集成测试
- **完整工作流程**: 测试从输入到结果的完整计算流程
- **错误处理**: 测试各种错误情况的处理
- **网络异常**: 测试网络错误的处理
- **边界情况**: 测试小数、退格等边界功能

### 测试覆盖率目标
- 分支覆盖率: 70%+
- 函数覆盖率: 70%+
- 行覆盖率: 70%+
- 语句覆盖率: 70%+

## 特性说明

### 用户界面
- **现代设计**: 采用深色主题和渐变背景
- **响应式布局**: 适配桌面和移动设备
- **直观操作**: 类似原生计算器的操作体验
- **实时反馈**: 显示当前操作和计算状态

### 功能特性
- **连续计算**: 支持链式计算操作
- **历史记录**: 自动保存最近5条计算历史
- **错误处理**: 友好的错误信息显示
- **加载状态**: 网络请求时的加载提示

### 技术特性
- **类型安全**: 完整的 TypeScript 支持
- **异步通信**: 基于 Promise 的 API 调用
- **模块化设计**: 组件化和可复用的代码结构
- **测试覆盖**: 全面的测试用例

## 开发指南

### 添加新功能
1. 在 `src/types/calculator.ts` 中定义新的类型
2. 在 `src/components/Calculator.tsx` 中实现功能
3. 在 `src/components/__tests__/Calculator.test.tsx` 中添加测试
4. 更新相关的集成测试

### 样式修改
- 修改 `src/components/Calculator.module.css` 更新组件样式
- 修改 `src/app/globals.css` 更新全局样式
- 修改 `src/app/page.module.css` 更新页面样式

### API 变更
- 更新 `proto/calculator/v1/calculator.proto`
- 运行 `npm run gen` 重新生成客户端代码
- 更新 `src/lib/client.ts` 中的客户端逻辑

## 部署

### Vercel 部署
1. 连接 GitHub 仓库到 Vercel
2. 设置构建命令: `npm run build`
3. 设置输出目录: `.next`
4. 部署会自动进行

### Docker 部署
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

## 故障排除

### 常见问题

**Q: 生成的代码找不到？**
A: 运行 `npm run gen` 生成 ConnectRPC 客户端代码

**Q: 测试失败？**
A: 确保后端服务运行在 `http://localhost:8080`

**Q: 样式不显示？**
A: 检查 CSS Modules 的导入路径

**Q: 类型错误？**
A: 运行 `npm run type-check` 检查 TypeScript 类型

### 调试技巧
- 使用浏览器开发者工具查看网络请求
- 检查控制台的错误信息
- 使用 React Developer Tools 调试组件状态
