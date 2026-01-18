import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useThemeStore } from './store/useThemeStore';
import 'antd/dist/reset.css'; 


// 初始化主题和移动端检测
useThemeStore.getState().initTheme();
useThemeStore.getState().initMobile();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
