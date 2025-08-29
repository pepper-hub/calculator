package main

import (
	"fmt"
	"log"
	"net/http"

	"golang.org/x/net/http2"
	"golang.org/x/net/http2/h2c"

	"calculator-backend/gen/proto/calculator/v1/calculatorv1connect"
	"calculator-backend/internal/service"
)

func main() {
	// Create calculator service
	calculatorService := service.NewCalculatorService()

	// Create HTTP mux and register service
	mux := http.NewServeMux()
	
	// Register the calculator service
	path, handler := calculatorv1connect.NewCalculatorServiceHandler(calculatorService)
	mux.Handle(path, handler)

	// Add CORS middleware
	corsHandler := cors(mux)

	// Create server with HTTP/2 support
	server := &http.Server{
		Addr:    ":8080",
		Handler: h2c.NewHandler(corsHandler, &http2.Server{}),
	}

	fmt.Println("计算器服务器启动在端口 :8080")
	if err := server.ListenAndServe(); err != nil {
		log.Fatalf("服务器启动失败: %v", err)
	}
}

// cors adds CORS headers to allow browser requests
func cors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Connect-Protocol-Version, Connect-Timeout-Ms")
		w.Header().Set("Access-Control-Expose-Headers", "Connect-Protocol-Version, Connect-Timeout-Ms")

		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}
