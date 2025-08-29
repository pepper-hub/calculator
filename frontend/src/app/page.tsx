import Calculator from '@/components/Calculator'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>智能计算器</h1>
          <p className={styles.subtitle}>
            使用 Next.js + ConnectRPC 构建的现代计算器
          </p>
        </header>
        
        <Calculator />
        
        <footer className={styles.footer}>
          <p>支持基础四则运算 • 实时后端计算 • 历史记录</p>
        </footer>
      </div>
    </main>
  )
}
