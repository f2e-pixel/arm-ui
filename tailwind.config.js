/** @type {import('tailwindcss').Config} */
export default {
  // 必须配置content，指定需要编译Tailwind类的文件路径
  content: [
    "./index.html",          // 根目录的index.html
    "./src/**/*.{js,jsx}", 
    "./src/components/**/*.{js,jsx}",   // src下所有js/jsx文件（TS项目加ts/tsx）
  ],
  darkMode: 'class', // 可选：启用暗黑模式（按需开启）
  theme: {

  },
  plugins: [],
};