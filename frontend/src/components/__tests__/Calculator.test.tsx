import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calculator from '../Calculator';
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

describe('Calculator组件', () => {
  beforeEach(() => {
    // 重置所有mock
    jest.clearAllMocks();
  });

  test('应该正确渲染初始状态', () => {
    render(<Calculator />);
    
    // 检查显示屏显示0
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
    
    // 检查所有按钮都存在
    expect(screen.getByText('C')).toBeInTheDocument();
    expect(screen.getByText('⌫')).toBeInTheDocument();
    expect(screen.getByText('+')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
    expect(screen.getByText('×')).toBeInTheDocument();
    expect(screen.getByText('÷')).toBeInTheDocument();
    expect(screen.getByText('=')).toBeInTheDocument();
    
    // 检查数字按钮
    for (let i = 1; i <= 9; i++) {
      expect(screen.getByText(i.toString())).toBeInTheDocument();
    }
    // 检查0按钮（使用更具体的选择器）
    expect(screen.getByRole('button', { name: '0' })).toBeInTheDocument();
    
    expect(screen.getByText('.')).toBeInTheDocument();
  });

  test('应该能输入数字', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    
    await user.click(screen.getByText('1'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1');
    
    await user.click(screen.getByText('2'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('12');
    
    await user.click(screen.getByText('3'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('123');
  });

  test('应该能输入小数点', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('.'));
    await user.click(screen.getByText('5'));
    
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1.5');
  });

  test('应该防止多个小数点', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('.'));
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('.')); // 第二个小数点应该被忽略
    
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1.5');
  });

  test('清除功能应该正常工作', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('2'));
    await user.click(screen.getByText('3'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('123');
    
    await user.click(screen.getByText('C'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
  });

  test('退格功能应该正常工作', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    
    await user.click(screen.getByText('1'));
    await user.click(screen.getByText('2'));
    await user.click(screen.getByText('3'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('123');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('12');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('1');
    
    await user.click(screen.getByText('⌫'));
    expect(screen.getByTestId('calculator-display')).toHaveTextContent('0');
  });

  test('应该能执行加法运算', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.add.mockResolvedValue({ result: 8, error: '' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.add).toHaveBeenCalledWith({ a: 5, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('8');
    });
  });

  test('应该能执行减法运算', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.subtract.mockResolvedValue({ result: 2, error: '' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('-'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.subtract).toHaveBeenCalledWith({ a: 5, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('2');
    });
  });

  test('应该能执行乘法运算', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.multiply.mockResolvedValue({ result: 15, error: '' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('×'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.multiply).toHaveBeenCalledWith({ a: 5, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('15');
    });
  });

  test('应该能执行除法运算', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.divide.mockResolvedValue({ result: 2, error: '' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('6'));
    await user.click(screen.getByText('÷'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.divide).toHaveBeenCalledWith({ a: 6, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('2');
    });
  });

  test('应该能处理除零错误', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.divide.mockResolvedValue({ result: 0, error: '除数不能为零' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('6'));
    await user.click(screen.getByText('÷'));
    await user.click(screen.getByText('0'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.divide).toHaveBeenCalledWith({ a: 6, b: 0 });
    });
    
    await waitFor(() => {
      expect(screen.getByText('除数不能为零')).toBeInTheDocument();
    });
  });

  test('应该能处理网络错误', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.add.mockRejectedValue(new Error('网络错误'));
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.add).toHaveBeenCalledWith({ a: 5, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByText('网络错误')).toBeInTheDocument();
    });
  });

  test('应该显示加载状态', async () => {
    const user = userEvent.setup();
    // 创建一个永远不会resolve的Promise来模拟加载状态
    mockCalculatorClient.add.mockImplementation(() => new Promise(() => {}));
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(screen.getByText('计算中...')).toBeInTheDocument();
    });
  });

  test('应该能连续计算', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.add.mockResolvedValue({ result: 8, error: '' });
    mockCalculatorClient.multiply.mockResolvedValue({ result: 24, error: '' });
    
    render(<Calculator />);
    
    // 5 + 3 = 8
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('8');
    });
    
    // 继续 * 3 = 24
    await user.click(screen.getByText('×'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(mockCalculatorClient.multiply).toHaveBeenCalledWith({ a: 8, b: 3 });
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('24');
    });
  });

  test('应该显示计算历史', async () => {
    const user = userEvent.setup();
    mockCalculatorClient.add.mockResolvedValue({ result: 8, error: '' });
    
    render(<Calculator />);
    
    await user.click(screen.getByText('5'));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByText('3'));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(screen.getByText('计算历史')).toBeInTheDocument();
      expect(screen.getByText('5 + 3 = 8')).toBeInTheDocument();
    });
  });

  test('历史记录应该限制在最近5条', async () => {
    const user = userEvent.setup();
    
    // 模拟连续的加法运算，每次结果递增
    const results = [2, 3, 4, 5, 6, 7]; // 1+1=2, 2+1=3, 3+1=4, 4+1=5, 5+1=6, 6+1=7
    results.forEach((result, index) => {
      mockCalculatorClient.add.mockResolvedValueOnce({ result, error: '' });
    });
    
    render(<Calculator />);
    
    // 第一次计算：1 + 1 = 2
    await user.click(screen.getByRole('button', { name: '1' }));
    await user.click(screen.getByText('+'));
    await user.click(screen.getByRole('button', { name: '1' }));
    await user.click(screen.getByText('='));
    
    await waitFor(() => {
      expect(screen.getByTestId('calculator-display')).toHaveTextContent('2');
    });
    
    // 连续进行5次 +1 运算：2+1, 3+1, 4+1, 5+1, 6+1
    for (let i = 0; i < 5; i++) {
      await user.click(screen.getByText('+'));
      await user.click(screen.getByRole('button', { name: '1' }));
      await user.click(screen.getByText('='));
      
      await waitFor(() => {
        expect(screen.getByTestId('calculator-display')).toHaveTextContent((3 + i).toString());
      });
    }
    
    // 检查历史记录是否显示
    await waitFor(() => {
      expect(screen.getByText('计算历史')).toBeInTheDocument();
    });
    
    // 获取所有历史记录项
    const historyItems = screen.getAllByText(/\d+ \+ \d+ = \d+/);
    
    // 应该只有5条历史记录（最近的5条）
    expect(historyItems).toHaveLength(5);
    
    // 验证显示的是最近的5条记录
    expect(screen.getByText('2 + 1 = 3')).toBeInTheDocument();
    expect(screen.getByText('3 + 1 = 4')).toBeInTheDocument();
    expect(screen.getByText('4 + 1 = 5')).toBeInTheDocument();
    expect(screen.getByText('5 + 1 = 6')).toBeInTheDocument();
    expect(screen.getByText('6 + 1 = 7')).toBeInTheDocument();
    
    // 第一条记录应该不存在了（因为超过5条限制）
    expect(screen.queryByText('1 + 1 = 2')).not.toBeInTheDocument();
  });
});
