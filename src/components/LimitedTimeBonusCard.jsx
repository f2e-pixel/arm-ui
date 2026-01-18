import { useThemeStore } from "../store/useThemeStore";
import cIcon1 from "@/assets/imgs/c-i-1.png";
import cIcon2 from "@/assets/imgs/c-i-2.png";
import cIcon3 from "@/assets/imgs/c-i-3.png";
import cIcon4 from "@/assets/imgs/c-i-4.png";
import cIcon5 from "@/assets/imgs/c-i-5.png";
import star1 from "@/assets/imgs/star-1.png";
import star2 from "@/assets/imgs/star-2.png";
import cBg1 from "@/assets/imgs/c-bg-1.png";
import cBg2 from "@/assets/imgs/c-bg-2.png";

import cBgInnerWhite from "@/assets/svg/c-bg-pc-w.svg";
import cBgInnerBlack from "@/assets/svg/c-bg-pc-b.svg";
import cBgInnerWhiteMobile from "@/assets/svg/c-bg-mo-w.svg";
import cBgInnerBlackMobile from "@/assets/svg/c-bg-mo-b.svg";

/**
 * 限时奖励卡片组件
 * 展示限时任务的详细信息，包括标题、时长、难度、奖励等
 */
function LimitedTimeBonusCard({
  model,
  title,
  duration,
  difficulty,
  starReward,
  moneyReward,
}) {
  const { isDark, isMobile } = useThemeStore();

  const color = model === "yellow" ? "#F17D00" : "#00BBD3";
  const icon = model === "yellow" ? cIcon1 : cIcon2;
  const bgImage = model === "yellow" ? cBg1 : cBg2;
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
      style={{ backgroundImage: `url(${bgImage})`,aspectRatio: "520 / 210", minWidth: isMobile ? "100%" : "520px" }}
      className="bg-cover bg-center relative rounded-2xl overflow-hidden relative "
    >
      {/* 背景图片层 */}
      <div className="top-card-inner-bg">
        <img src={cBgInner} alt="c-bg-inner" className="w-full h-full" />
      </div>
      {/* 内容层 */}
      <div className="relative h-full flex flex-col justify-start">
        {/* 顶部标签 */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <img src={icon} alt="c-icon" className="w-4 h-4" />
            <span className="text-xs font-bold" style={{ color: color }}>
              Limited Time Bonus
            </span>
          </div>
        </div>

        {/* 底部信息 */}
        <div className="px-4 py-4 flex-1 flex flex-col justify-start">
          <div className="text-[20px]  font-semibold text-white">{title}</div>

          <div className="flex items-center justify-between mt-4">
            {/* 时长 */}
            <div className="flex items-center gap-1">
              <img src={cIcon3} alt="c-icon" className="w-4 h-4" />
              <span className="text-[13px] text-white font-medium">
                {duration}
              </span>
            </div>

            <div className="flex items-center">
              <span className="text-[13px] text-white font-medium opacity-50 mr-1">
                Difficulty
              </span>

              {renderStars(difficulty)}
            </div>
          </div>

          <div className="line-1 mt-4 mb-4"></div>

          {/* 奖励信息 */}
          <div className="flex flex-col gap-3">
            <div className="text-white text-[13px] font-medium">Rewards</div>
            <div className="flex items-center gap-1 text-[22px] text-white font-medium leading-1">
              <img src={cIcon5} alt="c-icon" className="w-6 h-6" />
              <span className="">{starReward}</span>
              +
              <img src={cIcon4} alt="c-icon" className="w-6 h-6" />
              <span className="">{moneyReward}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LimitedTimeBonusCard;
