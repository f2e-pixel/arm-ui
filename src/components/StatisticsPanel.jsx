/**
 * 统计数据面板组件
 * 以2x2网格形式展示四个统计指标
 */
import dIcon1B from "@/assets/imgs/d-i-1-b.png";
import dIcon2B from "@/assets/imgs/d-i-2-b.png";
import dIcon3B from "@/assets/imgs/d-i-3-b.png";
import dIcon4B from "@/assets/imgs/d-i-4-b.png";
import dIcon1W from "@/assets/imgs/d-i-1-w.png";
import dIcon2W from "@/assets/imgs/d-i-2-w.png";
import dIcon3W from "@/assets/imgs/d-i-3-w.png";
import dIcon4W from "@/assets/imgs/d-i-4-w.png";
import { useThemeStore } from "@/store/useThemeStore";


function StatisticsPanel() {
  const { isDark } = useThemeStore();

  const stats = [
    {
      icon: (
            <img src={isDark ? dIcon1B : dIcon1W} alt="dIcon1" className="w-4 h-4" />
      ),
      title: 'Tasks Completed',
      value: '3,456',
      total: '/12000',
      color: 'text-blue-500',
    },
    {
      icon: (
        <img src={isDark ? dIcon2B : dIcon2W} alt="dIcon2" className="w-4 h-4" />
      ),
      title: 'Contributors',
      value: '3,456',
      color: 'text-green-500',
    },
    {
      icon: (
        <img src={isDark ? dIcon3B : dIcon3W} alt="dIcon3" className="w-4 h-4" />
      ),
      title: '7D New Tasks',
      value: '3,456',
      color: 'text-yellow-500',
    },
    {
      icon: (
        <img src={isDark ? dIcon4B : dIcon4W} alt="dIcon4" className="w-4 h-4" />
      ),
      title: 'Transactions',
      value: '3,456',
      color: 'text-purple-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 h-full">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bgb dark:bg-card rounded-[24px] p-4 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-1">
            <div className={`${stat.color}`}>
              {stat.icon}
            </div>
          </div>
          <div className="text-[13px] tgg">{stat.title}</div>

            <div className="text-[20px] twb font-medium leading-none">
              {stat.value}
              {stat.total}
            </div>
        </div>
      ))}
    </div>
  );
}

export default StatisticsPanel;
