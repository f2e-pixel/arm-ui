import { useEffect } from "react";
import { useThemeStore } from "@/store/useThemeStore";
import Header from "@/components/Header/index";
import LimitedTimeBonusCard from "@/components/LimitedTimeBonusCard";
import StatisticsPanel from "@/components/StatisticsPanel";
import TaskList from "@/components/TaskList";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

function App() {
  const { initMobile, isMobile } = useThemeStore();

  // 初始化移动端检测（监听窗口大小变化）
  useEffect(() => {
    const cleanup = initMobile();
    return cleanup; // 清理事件监听器
  }, [initMobile]);

  return (
    <div className="min-h-screen transition-colors">
      {/* 顶部导航栏 */}
      <Header />

      {/* 主内容区 - 桌面端适配（≥1200px） */}
      <main className={`${isMobile ? "px-4 py-4" : "max-w-[1400px] py-8"} mx-auto`}>
        {/* 限时奖励区域 - 两个卡片并排，右侧是统计数据面板 */}
        {isMobile ? (
          <div className="mx-auto">

          
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            onSlideChange={() => console.log("slide change")}
            onSwiper={(swiper) => console.log(swiper)}
          >
            <SwiperSlide>
           
              <LimitedTimeBonusCard
                title="Boston Dynamics Spot - Field Patrol Training"
                duration="10 Min"
                difficulty={4.5}
                starReward="2,200"
                moneyReward="120"
                model="yellow"
              />
            </SwiperSlide>
            <SwiperSlide>
              <LimitedTimeBonusCard
                title="Boston Dynamics Spot - Field Patrol Training"
                duration="10 Min"
                difficulty={4}
                starReward="890"
                moneyReward="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <div className="lg:col-span-1">
                <StatisticsPanel />
              </div>
            </SwiperSlide>
            
          </Swiper>
          </div>
        ) : (
          <div className="flex gap-3 mb-8">
            {/* 左侧：两个限时奖励卡片并排 */}
            <LimitedTimeBonusCard
              title="Boston Dynamics Spot - Field Patrol Training"
              duration="10 Min"
              difficulty={4.5}
              starReward="2,200"
              moneyReward="120"
              model="yellow"
            />
            <LimitedTimeBonusCard
              title="Boston Dynamics Spot - Field Patrol Training"
              duration="10 Min"
              difficulty={4}
              starReward="890"
              moneyReward="80"
            />

            {/* 右侧统计数据面板 */}
            <div className="lg:col-span-1">
              <StatisticsPanel />
            </div>
          </div>
        )}

        {/* 任务列表区域 */}
        <TaskList />
      </main>
    </div>
  );
}

export default App;
