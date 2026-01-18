import { useState } from "react";
import { useThemeStore } from "@/store/useThemeStore";
import logoBlack from "@/assets/imgs/logo-black-2.png";
import logoWhite from "@/assets/imgs/logo-white-2.png";
import hIcon1B from "@/assets/imgs/h-icon-1-b.png";
import hIcon1W from "@/assets/imgs/h-icon-1-w.png";
import hIcon2B from "@/assets/imgs/h-icon-2-b.png";
import hIcon2W from "@/assets/imgs/h-icon-2-w.png";
import hIcon3B from "@/assets/imgs/h-icon-3-b.png";
import hIcon3W from "@/assets/imgs/h-icon-3-w.png";
import hIcon4B from "@/assets/imgs/h-icon-4-b.png";
import hIcon4W from "@/assets/imgs/h-icon-4-w.png";
import hIcon5B from "@/assets/imgs/h-icon-5-b.png";
import hIcon5W from "@/assets/imgs/h-icon-5-w.png";
import "./index.scss";
import userAvatar from "@/assets/imgs/avatar.png";
/**
 * 顶部导航栏组件
 * 包含品牌标识、导航菜单、用户信息和主题切换按钮
 */
function Header() {
  const [activeNav, setActiveNav] = useState("Hub");
  const { isDark, toggleTheme, isMobile } = useThemeStore();

  return (
    <header className={`w-full ${isMobile ? "px-4 py-4" : "px-8 py-5"}   sticky top-0 z-50`}>
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* 左侧品牌区 */}
        <div className="flex items-center justify-start gap-[25px]">
          <div className="flex items-center gap-3">
            <img
              src={isDark ? logoWhite : logoBlack}
              alt="AXIS ROBOTICS logo"
              className="h-8"
            />
          </div>

          {/* 中间导航菜单 */}
          <nav
            className={`flex items-center gap-2 ${
              isDark ? "nav-black" : "nav-white"
            } ${isMobile ? "fixed bottom-[36px] left-[50%]  z-50 translate-x-[-50%]" : ""}`}
          >
            {["Hub", "Leaderboard", "Dashboard"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`nav-item flex-cc gap-2 ${isMobile ? "" : "height-36"} ${
                  activeNav === item ? "nav-item-active" : "nav-item-inactive"
                }`}
              >
                <div className={`flex items-center gap-2 ${isMobile ? "flex-col" : ""}`}>
                  {item === "Hub" &&
                    (isDark ? (
                      <img
                        src={activeNav === item ? hIcon1B : hIcon1W}
                        alt="Hub"
                        className="w-5 h-5"
                      />
                    ) : (
                      <img src={hIcon1B} alt="Hub" className="w-5 h-5" />
                    ))}
                  {item === "Leaderboard" &&
                    (isDark ? (
                      <img
                        src={activeNav === item ? hIcon2B : hIcon2W}
                        alt="Leaderboard"
                        className="w-5 h-5"
                      />
                    ) : (
                      <img
                        src={hIcon2B}
                        alt="Leaderboard"
                        className="w-5 h-5"
                      />
                    ))}
                  {item === "Dashboard" &&
                    (isDark ? (
                      <img
                        src={activeNav === item ? hIcon3B : hIcon3W}
                        alt="Dashboard"
                        className="w-5 h-5"
                      />
                    ) : (
                      <img src={hIcon3B} alt="Dashboard" className="w-5 h-5" />
                    ))}
                  
                  <div>
                  {item}
                  </div>
                </div>
              </button>
            ))}
          </nav>
        </div>

        {/* 右侧用户区 */}
        <div className="flex items-center gap-4">
          {/* 积分显示 */}
          <div className="px-4 py-2 bg-green-500 rounded-full flex items-center gap-1">
            <img
              src={isDark ? hIcon4B : hIcon4W}
              alt="Star"
              className="w-4 h-4"
            />

            <span className="tbw text-sm font-medium">5,154</span>
          </div>

          {/* 用户信息 */}
          {
            !isMobile && (
              <div className="flex items-center gap-2 cursor-pointer bg-white rounded-full py-[6px] px-3">
              <img
                src={userAvatar}
                alt="User Avatar"
                className="w-6 h-6 rounded-full"
              />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Christine
              </span>
  
            </div>
            )
          }
        


          {/* 主题切换按钮 */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center bgb justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="切换主题"
          >
            {isDark ? (
              <img src={hIcon5W} alt="Theme" className="w-4 h-4" />
            ) : (
              <img src={hIcon5B} alt="Theme" className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
