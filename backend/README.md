# Calculator Backend

这是一个使用 Go 和 ConnectRPC 实现的计算器后端服务。

## 功能特性

- 支持基础四则运算（加、减、乘、除）
- 使用 ConnectRPC 提供 gRPC-Web 兼容的 API
- 包含完整的单元测试
- 支持 CORS 以便浏览器访问

## 快速开始

### 前置要求

- Go 1.21 或更高版本
- Protocol Buffers 编译器 (protoc)
- Connect for Go 插件

### 安装依赖

```bash
# 安装 protoc-gen-go 和 protoc-gen-connect-go
go install google.golang.org/protobuf/cmd/protoc-gen-go@latest
go install connectrpc.com/connect/cmd/protoc-gen-connect-go@latest

# 安装项目依赖
make deps
```

### 生成代码

```bash
make gen
```

### 运行服务器

```bash
make run
```

服务器将在 `http://localhost:8080` 启动。

### 运行测试

```bash
make test
```

## API 端点

服务提供以下 RPC 方法：

- `Add(a, b)` - 加法运算
- `Subtract(a, b)` - 减法运算  
- `Multiply(a, b)` - 乘法运算
- `Divide(a, b)` - 除法运算

所有方法都接受两个 `double` 类型的参数，并返回计算结果或错误信息。

## 项目结构

```
backend/
├── cmd/server/          # 服务器入口
├── internal/service/    # 业务逻辑
├── proto/              # Protocol Buffers 定义
├── gen/                # 生成的代码 (gitignore)
├── go.mod              # Go 模块文件
├── Makefile            # 构建脚本
└── README.md           # 说明文档
```
