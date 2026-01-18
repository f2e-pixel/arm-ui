import { useThemeStore } from "../store/useThemeStore";
import cBgInnerWhite from "@/assets/svg/c2-bg-pc-w.svg";
import cBgInnerBlack from "@/assets/svg/c2-bg-pc-b.svg";
import cBgInnerWhiteMobile from "@/assets/svg/c2-bg-pc-w.svg";
import cBgInnerBlackMobile from "@/assets/svg/c2-bg-pc-b.svg";
import star1 from "@/assets/imgs/star-1.png";
import star2 from "@/assets/imgs/star-2.png";
import cIcon3 from "@/assets/imgs/c-i-3.png";
import cIcon3Black from "@/assets/imgs/c-i-3-b.png";
import hIcon4B from "@/assets/imgs/h-icon-4-b.png";
import hIcon4W from "@/assets/imgs/h-icon-4-w.png";
/**
 * 任务卡片组件
 * 展示单个任务的详细信息
 */
function TaskCard({ task }) {
  const { isDark, isMobile } = useThemeStore();
  console.log("isDark", isDark);

  const cBgInner = isDark
    ? isMobile
      ? cBgInnerBlackMobile
      : cBgInnerBlack
    : isMobile
    ? cBgInnerWhiteMobile
    : cBgInnerWhite;

  // 渲染难度星星
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - rating;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<img src={star1} alt="star" className="w-4 h-4" />);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<img src={star2} alt="star" className="w-4 h-4" />);
    }
    return stars;
  };

  return (
    <div
      style={{
        background:
          isDark? "transparent":"linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.00) 100%)",
        aspectRatio: "461 / 166",
      }}
      className={`bg-cover bg-center relative rounded-2xl overflow-hidden ${isMobile?'w-[100%]':'w-[33%]'}  relative mb-3`}
    >
      <div className="top-card-inner-bg">
        <img src={cBgInner} alt="c-bg-inner" className="w-full h-full" />
      </div>
      {/* 状态标签 */}
      {task.status && (
        <div className=" relative flex justify-end top-1 right-0.5">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium min-w-[75px] text-center ${
              task.status === "10% LEFT"
                ? "bg-[rgba(230,6,6,0.15)] text-[#E60606]"
                : task.status === "NEW"
                ? "bg-[rgba(0,225,255,0.15)] text-[#00BBD3]"
                : ""
            }`}
          >
            {task.status}
          </span>
        </div>
      )}

      <div className="px-4 relative">
        {/* 任务标题 */}
        <div className="text-[20px] font-semibold twb">{task.title}</div>

        {/* 任务描述 */}
        <p className={`text-[13px] line-clamp-2 tgg`}>{task.description}</p>

        <div className={`${isDark ? "line-1" : "line-2"} mt-3 mb-3`}></div>
        {/* 难度和奖励 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-[13px] text-white font-medium tgg mr-1">
              Difficulty
            </span>

            {renderStars(task.difficulty)}
          </div>
          {/* 时长 */}
          <div className="flex items-center gap-1">
            <img
              src={isDark ? cIcon3 : cIcon3Black}
              alt="c-icon"
              className="w-4 h-4"
            />
            <span className="text-[13px] twb font-medium">{task.duration}</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center ">
            <img
              src={isDark ? hIcon4W : hIcon4B}
              alt="Star"
              className="w-4 h-4"
            />

            <span className="text-[13px] twb font-medium">5,154 </span>
          </div>
          <div className="xxx">
            <span className="text-[13px] twb font-medium">
              245
              <span className="tgg">/500</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
