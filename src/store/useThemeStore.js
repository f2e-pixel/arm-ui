import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 主题全局状态管理（修复+优化版）
 * 解决：初始化未执行、缓存键不匹配、DOM操作冗余、系统主题监听缺失问题
 */
export const useThemeStore = create(
  persist(
    (set, get) => ({
      isDark: false,
      isMobile: false, // 移动端检测（≤768px）

      // 检测是否为移动端
      checkMobile: () => {
        if (typeof window !== 'undefined') {
          return window.innerWidth <= 768;
        }
        return false;
      },

      // 更新移动端状态
      updateMobile: () => {
        const isMobile = get().checkMobile();
        set({ isMobile });
      },

      // 封装：同步HTML根元素dark类的通用方法（消除冗余）
      syncDarkClass: (isDark) => {
        const html = document.documentElement;
        isDark ? html.classList.add('dark') : html.classList.remove('dark');
      },

      // 切换主题
      toggleTheme: () => {
        set((state) => {
          const newIsDark = !state.isDark;
          state.syncDarkClass(newIsDark); // 调用通用方法
          return { isDark: newIsDark };
        });
      },

      // 设置主题
      setTheme: (isDark) => {
        set({ isDark });
        get().syncDarkClass(isDark); // 调用通用方法
      },

      // 初始化主题（修复缓存键、同步DOM）
      initTheme: () => {
        // 修复：从Zustand持久化的缓存中读取（而非直接读localStorage）
        const storedState = JSON.parse(localStorage.getItem('theme-storage') || 'null');
        // 系统偏好检测
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        // 优先级：缓存值 > 系统偏好 > 默认false
        const shouldBeDark = storedState?.isDark ?? prefersDark;

        set({ isDark: shouldBeDark });
        get().syncDarkClass(shouldBeDark);

        // 新增：监听系统主题变化，自动同步
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
          const newIsDark = e.matches;
          set({ isDark: newIsDark });
          get().syncDarkClass(newIsDark);
        });
      },

      // 初始化移动端检测
      initMobile: () => {
        // 初始检测
        get().updateMobile();

        // 监听窗口大小变化
        if (typeof window !== 'undefined') {
          const handleResize = () => {
            get().updateMobile();
          };

          window.addEventListener('resize', handleResize);

          // 返回清理函数
          return () => {
            window.removeEventListener('resize', handleResize);
          };
        }
      },
    }),
    {
      name: 'theme-storage', // localStorage的key（需和读取逻辑匹配）
      partialize: (state) => ({ isDark: state.isDark }), // 仅持久化isDark，isMobile不持久化
    }
  )
);