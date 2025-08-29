import { createPromiseClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { CalculatorService } from "../../gen/proto/calculator/v1/calculator_connect";

// 创建传输层，连接到后端服务
const transport = createConnectTransport({
  baseUrl: "http://localhost:8080",
});

// 创建客户端
export const calculatorClient = createPromiseClient(CalculatorService, transport);

export default calculatorClient;
