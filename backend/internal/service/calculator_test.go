package service

import (
	"context"
	"math"
	"testing"

	"connectrpc.com/connect"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	calculatorv1 "calculator-backend/gen/proto/calculator/v1"
)

func TestCalculatorService_Add(t *testing.T) {
	service := NewCalculatorService()
	ctx := context.Background()

	tests := []struct {
		name     string
		a        float64
		b        float64
		expected float64
		hasError bool
	}{
		{
			name:     "正数相加",
			a:        5.0,
			b:        3.0,
			expected: 8.0,
			hasError: false,
		},
		{
			name:     "负数相加",
			a:        -5.0,
			b:        -3.0,
			expected: -8.0,
			hasError: false,
		},
		{
			name:     "正负数相加",
			a:        5.0,
			b:        -3.0,
			expected: 2.0,
			hasError: false,
		},
		{
			name:     "小数相加",
			a:        2.5,
			b:        3.7,
			expected: 6.2,
			hasError: false,
		},
		{
			name:     "零相加",
			a:        0.0,
			b:        5.0,
			expected: 5.0,
			hasError: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&calculatorv1.CalculateRequest{
				A: tt.a,
				B: tt.b,
			})

			resp, err := service.Add(ctx, req)
			require.NoError(t, err)
			require.NotNil(t, resp)

			if tt.hasError {
				assert.NotEmpty(t, resp.Msg.Error)
			} else {
				assert.Empty(t, resp.Msg.Error)
				assert.InDelta(t, tt.expected, resp.Msg.Result, 0.0001)
			}
		})
	}
}

func TestCalculatorService_Subtract(t *testing.T) {
	service := NewCalculatorService()
	ctx := context.Background()

	tests := []struct {
		name     string
		a        float64
		b        float64
		expected float64
		hasError bool
	}{
		{
			name:     "正数相减",
			a:        5.0,
			b:        3.0,
			expected: 2.0,
			hasError: false,
		},
		{
			name:     "负数相减",
			a:        -5.0,
			b:        -3.0,
			expected: -2.0,
			hasError: false,
		},
		{
			name:     "结果为负",
			a:        3.0,
			b:        5.0,
			expected: -2.0,
			hasError: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&calculatorv1.CalculateRequest{
				A: tt.a,
				B: tt.b,
			})

			resp, err := service.Subtract(ctx, req)
			require.NoError(t, err)
			require.NotNil(t, resp)

			if tt.hasError {
				assert.NotEmpty(t, resp.Msg.Error)
			} else {
				assert.Empty(t, resp.Msg.Error)
				assert.InDelta(t, tt.expected, resp.Msg.Result, 0.0001)
			}
		})
	}
}

func TestCalculatorService_Multiply(t *testing.T) {
	service := NewCalculatorService()
	ctx := context.Background()

	tests := []struct {
		name     string
		a        float64
		b        float64
		expected float64
		hasError bool
	}{
		{
			name:     "正数相乘",
			a:        5.0,
			b:        3.0,
			expected: 15.0,
			hasError: false,
		},
		{
			name:     "负数相乘",
			a:        -5.0,
			b:        -3.0,
			expected: 15.0,
			hasError: false,
		},
		{
			name:     "正负数相乘",
			a:        5.0,
			b:        -3.0,
			expected: -15.0,
			hasError: false,
		},
		{
			name:     "乘以零",
			a:        5.0,
			b:        0.0,
			expected: 0.0,
			hasError: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&calculatorv1.CalculateRequest{
				A: tt.a,
				B: tt.b,
			})

			resp, err := service.Multiply(ctx, req)
			require.NoError(t, err)
			require.NotNil(t, resp)

			if tt.hasError {
				assert.NotEmpty(t, resp.Msg.Error)
			} else {
				assert.Empty(t, resp.Msg.Error)
				assert.InDelta(t, tt.expected, resp.Msg.Result, 0.0001)
			}
		})
	}
}

func TestCalculatorService_Divide(t *testing.T) {
	service := NewCalculatorService()
	ctx := context.Background()

	tests := []struct {
		name     string
		a        float64
		b        float64
		expected float64
		hasError bool
	}{
		{
			name:     "正数相除",
			a:        6.0,
			b:        3.0,
			expected: 2.0,
			hasError: false,
		},
		{
			name:     "负数相除",
			a:        -6.0,
			b:        -3.0,
			expected: 2.0,
			hasError: false,
		},
		{
			name:     "正负数相除",
			a:        6.0,
			b:        -3.0,
			expected: -2.0,
			hasError: false,
		},
		{
			name:     "除以零错误",
			a:        6.0,
			b:        0.0,
			expected: 0.0,
			hasError: true,
		},
		{
			name:     "零除以数",
			a:        0.0,
			b:        3.0,
			expected: 0.0,
			hasError: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := connect.NewRequest(&calculatorv1.CalculateRequest{
				A: tt.a,
				B: tt.b,
			})

			resp, err := service.Divide(ctx, req)
			require.NoError(t, err)
			require.NotNil(t, resp)

			if tt.hasError {
				assert.NotEmpty(t, resp.Msg.Error)
			} else {
				assert.Empty(t, resp.Msg.Error)
				assert.InDelta(t, tt.expected, resp.Msg.Result, 0.0001)
			}
		})
	}
}

func TestCalculatorService_Overflow(t *testing.T) {
	service := NewCalculatorService()
	ctx := context.Background()

	// Test addition overflow
	req := connect.NewRequest(&calculatorv1.CalculateRequest{
		A: math.MaxFloat64,
		B: math.MaxFloat64,
	})

	resp, err := service.Add(ctx, req)
	require.NoError(t, err)
	require.NotNil(t, resp)
	assert.NotEmpty(t, resp.Msg.Error)
}
