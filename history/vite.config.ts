import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* 迁移到官网项目后的构建约定：
 * - dev（本地验证脚本 _smoke/_dom_check 走根路径）：base './'
 * - build（产物进官网 public/history/，线上挂在 /history/ 下）：
 *   base '/history/' 必须用绝对路径，否则 vercel 的 trailingSlash 308
 *   会把 ./assets/x.js 解析成 /assets/x.js → 404 白屏（官网踩过这个坑）。
 * - outDir 直接指向官网 public/history/，build 一次即同步产物。 */
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/history/' : './',
  plugins: [react()],
  server: { port: 5199 },
  build: {
    outDir: '../public/history',
    emptyOutDir: true,
  },
}))
