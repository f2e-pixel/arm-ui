import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // Node.js核心模块，无需额外安装

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // 配置路径别名
    alias: {
      // 关键：将@指向项目根目录下的src文件夹
      '@': path.resolve(__dirname, './src'),
    },
  },
})

