import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calculator from '@/components/Calculator';
import { calculatorClient } from '@/lib/client';

// Mock the calculator client
jest.mock('@/lib/client', () => ({
  calculatorClient: {
    add: jest.fn(),
    subtract: jest.fn(),
    multiply: jest.fn(),
    divide: jest.fn(),
  },
}));

const mockCalculatorClient = calculatorClient as jest.Mocked<typeof calculatorClient>;

describe('计算器集成测试', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('完整的计算工作流程', async () => {
    const user = userEvent.setup();
    
    // 模拟后端响应
    mockCalculatorClient.add.mockResolvedValue({ result: 15, error: '' });
    mockCalculatorClient.multiply.mockResolvedValue({ result: 45, error: '' });
    mockCalculatorClient.subtract.mockResolvedValue({ result: 40, error: '' });
    
    render(<Calculator />);
    
    // 1. 输入第一个数字: 10
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('0'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('10');
    
    // 2. 选择加法
    await user.click(screen.getByText('+'));
    expect(screen.getByText('10 +')).toBeInTheDocument();
    
    // 3. 输入第二个数字: 5
    await user.click(screen.getByText('5'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('5');
    
    // 4. 执行计算
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.add).toHaveBeenCalledWith({ a: 10, b: 5 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('15');
    });
    
    // 5. 继续计算: × 3
    await user.click(screen.getByText('×'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.multiply).toHaveBeenCalledWith({ a: 15, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('45');
    });
    
    // 6. 再次计算: - 5
    await user.click(screen.getByText('-'));
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.subtract).toHaveBeenCalledWith({ a: 45, b: 5 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('40');
    });
    
    // 7. 检查历史记录
    await waitFor(() => {
      expect(screen.getByText('计算历史')).toBeInTheDocument();
      expect(screen.getByText('10 + 5 = 15')).toBeInTheDocument();
      expect(screen.getByText('15 × 3 = 45')).toBeInTheDocument();
      expect(screen.getByText('45 - 5 = 40')).toBeInTheDocument();
    });
  });

  test('错误处理工作流程', async () => {
    const user = userEvent.setup();
    
    // 模拟除零错误
    mockCalculatorClient.divide.mockResolvedValue({ result: 0, error: '除数不能为零' });
    
    render(<Calculator />);
    
    // 1. 输入 10 ÷ 0
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('0'));
    await user.click(screen.getByText('÷'));
    await user.click(screen.getByText('0'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.divide).toHaveBeenCalledWith({ a: 10, b: 0 });
    });
    
    // 2. 检查错误显示
    await waitFor(() => {
      expect(screen.getByText('除数不能为零')).toBeInTheDocument();
    });
    
    // 3. 清除错误状态
    await user.click(screen.getByText('C'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
    
    // 4. 错误信息应该消失
    expect(screen.queryByText('除数不能为零')).not.toBeInTheDocument();
  });

  test('网络错误处理工作流程', async () => {
    const user = userEvent.setup();
    
    // 模拟网络错误
    mockCalculatorClient.add.mockRejectedValue(new Error('网络连接失败'));
    
    render(<Calculator />);
    
    // 1. 尝试执行计算
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    // 2. 等待错误出现
    await waitFor(() => {
      expect(screen.getByText('网络连接失败')).toBeInTheDocument();
    });
    
    // 3. 加载状态应该消失
    expect(screen.queryByText('计算中...')).not.toBeInTheDocument();
  });

  test('小数计算工作流程', async () => {
    const user = userEvent.setup();
    
    mockCalculatorClient.add.mockResolvedValue({ result: 5.7, error: '' });
    
    render(<Calculator />);
    
    // 1. 输入 2.5 + 3.2
    await user.click(screen.getByText('2'));
    await user.click(screen.getByText('.'));
    await user.click(screen.getByText('5'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('2.5');
    
    await user.click(screen.getByText('+'));
    expect(screen.getByText('2.5 +')).toBeInTheDocument();
    
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('.'));
    await user.click(screen.getByText('2'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('3.2');
    
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.add).toHaveBeenCalledWith({ a: 2.5, b: 3.2 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('5.7');
    });
  });

  test('退格功能的完整工作流程', async () => {
    const user = userEvent.setup();
    
    render(<Calculator />);
    
    // 1. 输入多位数
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('2'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('4'));
    await user.click(screen.getByText('5'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('12345');
    
    // 2. 逐位删除
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1234');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('123');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('12');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1');
    
    // 3. 删除最后一位应该显示0
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
    
    // 4. 继续删除应该保持0
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
  });
});
