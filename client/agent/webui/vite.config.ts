import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// 开发环境把 Agent API 代理到本地服务, 生产由 Flask 同源托管
const agentTarget = process.env.VITE_AGENT_URL || 'http://127.0.0.1:9527'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5174,
    proxy: {
      '/agent': {
        target: agentTarget,
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: '../static',
    emptyOutDir: true,
  },
})
