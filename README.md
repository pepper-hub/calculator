# 智能计算器 - 全栈应用

这是一个使用 Go + ConnectRPC 后端和 Next.js 前端构建的现代计算器应用。

## 项目概览

### 架构特点
- **后端**: Go + ConnectRPC，提供高性能的计算服务
- **前端**: Next.js + TypeScript，现代化的用户界面
- **通信**: 基于 ConnectRPC 的类型安全 API 通信
- **测试**: 前后端完整的单元测试覆盖

### 功能特性
- ✨ 支持基础四则运算（加、减、乘、除）
- 🔄 实时后端计算，无客户端计算逻辑
- 📱 响应式设计，支持多种设备
- 📊 计算历史记录
- 🚨 完善的错误处理
- ⚡ 高性能并发处理
- 🧪 全面的测试覆盖

## 项目结构

```
calculator/
├── backend/                 # Go 后端服务
│   ├── cmd/server/         # 服务器入口
│   ├── internal/service/   # 业务逻辑
│   ├── proto/             # Protocol Buffers 定义
│   ├── gen/               # 生成的代码
│   ├── go.mod             # Go 模块
│   ├── Makefile           # 构建脚本
│   └── README.md          # 后端说明
├── frontend/               # Next.js 前端应用
│   ├── src/
│   │   ├── app/           # Next.js App Router
│   │   ├── components/    # React 组件
│   │   ├── lib/           # 工具库
│   │   └── types/         # TypeScript 类型
│   ├── proto/             # Protocol Buffers 定义（同步）
│   ├── gen/               # 生成的客户端代码
│   ├── package.json       # 前端依赖
│   └── README.md          # 前端说明
└── README.md              # 总体说明（本文件）
```

## 快速开始

### 前置要求

**后端:**
- Go 1.21+
- Protocol Buffers 编译器 (protoc)
- protoc-gen-go 和 protoc-gen-connect-go

**前端:**
- Node.js 18+
- npm 或 yarn

### 启动后端服务

```bash
cd backend

# 安装依赖
make deps

# 生成 protobuf 代码
make gen

# 运行测试
make test

# 启动服务器
make run
```

后端服务将在 `http://localhost:8080` 启动。

### 启动前端应用

```bash
cd frontend

# 安装依赖
npm install

# 生成 ConnectRPC 客户端代码
npm run gen

# 运行测试
npm test

# 启动开发服务器
npm run dev
```

前端应用将在 `http://localhost:3000` 启动。

## API 接口

### ConnectRPC 服务定义

```protobuf
service CalculatorService {
  rpc Add(CalculateRequest) returns (CalculateResponse);
  rpc Subtract(CalculateRequest) returns (CalculateResponse);
  rpc Multiply(CalculateRequest) returns (CalculateResponse);
  rpc Divide(CalculateRequest) returns (CalculateResponse);
}

message CalculateRequest {
  double a = 1;
  double b = 2;
}

message CalculateResponse {
  double result = 1;
  string error = 2;
}
```

### 使用示例

**后端调用:**
```go
resp, err := service.Add(ctx, &calculatorv1.CalculateRequest{
    A: 10.0,
    B: 5.0,
})
```

**前端调用:**
```typescript
const response = await calculatorClient.add({ a: 10, b: 5 });
```

## 测试

### 后端测试

```bash
cd backend
make test
```

测试覆盖:
- 单元测试：所有计算操作的功能测试
- 边界测试：除零、溢出等边界情况
- 错误处理：各种异常情况的处理

### 前端测试

```bash
cd frontend
npm test
```

测试覆盖:
- 组件测试：Calculator 组件的所有交互
- 集成测试：完整的计算工作流程
- 类型测试：TypeScript 类型定义验证
- 错误处理：网络错误和业务错误处理

## 开发指南

### 添加新的计算操作

1. **更新 Protocol Buffers 定义**
```protobuf
// backend/proto/calculator/v1/calculator.proto
// frontend/proto/calculator/v1/calculator.proto
service CalculatorService {
  rpc Power(CalculateRequest) returns (CalculateResponse);
}
```

2. **实现后端逻辑**
```go
// backend/internal/service/calculator.go
func (s *CalculatorService) Power(
    ctx context.Context,
    req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
    result := math.Pow(req.Msg.A, req.Msg.B)
    // 实现逻辑...
}
```

3. **更新前端界面**
```typescript
// frontend/src/components/Calculator.tsx
const performPower = async () => {
    const result = await calculatorClient.power({ a, b });
    // 更新UI...
}
```

4. **添加测试**
```go
// backend/internal/service/calculator_test.go
func TestCalculatorService_Power(t *testing.T) {
    // 测试逻辑...
}
```

```typescript
// frontend/src/components/__tests__/Calculator.test.tsx
test('应该能执行幂运算', async () => {
    // 测试逻辑...
});
```

### 代码生成工作流

1. 修改 proto 文件后，需要重新生成代码：
```bash
# 后端
cd backend && make gen

# 前端  
cd frontend && npm run gen
```

2. 确保前后端的 proto 文件保持同步

### 调试技巧

**后端调试:**
- 使用 Go 的内置调试工具
- 查看服务器日志输出
- 使用 `curl` 或 Postman 测试 API

**前端调试:**
- 使用浏览器开发者工具
- 检查网络请求和响应
- 使用 React Developer Tools

## 部署

### 生产环境部署

**后端部署:**
```bash
cd backend
make build
./main
```

**前端部署:**
```bash
cd frontend
npm run build
npm start
```

### Docker 容器化

**后端 Dockerfile:**
```dockerfile
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY . .
RUN make gen && make build

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/main .
EXPOSE 8080
CMD ["./main"]
```

**前端 Dockerfile:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run gen && npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "start"]
```

### Docker Compose

```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8080
```

## 性能优化

### 后端优化
- 使用 Go 的高并发特性
- ConnectRPC 的高效序列化
- 合理的错误处理避免崩溃

### 前端优化
- Next.js 的 SSR 和代码分割
- React 的状态优化
- 组件级的 CSS 模块化

## 监控和日志

### 后端监控
- 添加 Prometheus 指标
- 结构化日志记录
- 健康检查端点

### 前端监控
- 错误边界处理
- 性能指标收集
- 用户行为追踪

## 贡献指南

1. Fork 项目仓库
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'Add amazing feature'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 开启 Pull Request

### 代码规范
- Go: 遵循官方 Go 代码规范
- TypeScript: 使用 ESLint 和 Prettier
- 提交信息: 使用约定式提交规范

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 技术支持

如有问题或建议，请：
1. 查看相关的 README 文档
2. 检查 Issues 页面
3. 创建新的 Issue 描述问题

---

**项目维护者**: 全栈开发团队  
**最后更新**: 2024年12月
