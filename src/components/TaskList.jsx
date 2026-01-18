import { useState } from "react";
import { useThemeStore } from "../store/useThemeStore";
import TaskCard from "./TaskCard";
import { Select, Input } from "antd";

import fi0b from "@/assets/imgs/f-i-0-b.png";
import fi0w from "@/assets/imgs/f-i-0-w.png";
import fi1b from "@/assets/imgs/f-i-1-b.png";
import fi1w from "@/assets/imgs/f-i-1-w.png";
import fi2b from "@/assets/imgs/f-i-2-b.png";
import fi2w from "@/assets/imgs/f-i-2-w.png";
import fi3b from "@/assets/imgs/f-i-3-b.png";
import fi3w from "@/assets/imgs/f-i-3-w.png";
import fi4b from "@/assets/imgs/f-i-4-b.png";
import fi4w from "@/assets/imgs/f-i-4-w.png";
import fi5b from "@/assets/imgs/f-i-5-b.png";
import fi5w from "@/assets/imgs/f-i-5-w.png";
/**
 * 任务列表组件
 * 包含筛选、搜索和任务卡片网格
 */
function TaskList() {
  const { isDark, isMobile } = useThemeStore();
  const [activeTab, setActiveTab] = useState("Active");
  const [searchQuery, setSearchQuery] = useState("");

  // 示例任务数据
  const tasks = [
    {
      id: 1,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "10% LEFT",
    },
    {
      id: 2,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "NEW",
    },
    {
      id: 3,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "NEW",
    },
    {
      id: 4,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "10% LEFT",
    },
    {
      id: 5,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "NEW",
    },
    {
      id: 6,
      title: "Grasp Red Cube",
      description:
        "Precisely grasp and move the red cube to the designated area. This task helps train fine motor control.",
      difficulty: 4,
      reward: "5,154",
      duration: "10~15 min",
      progress: "245/500",
      status: "NEW",
    },
  ];

  return (
    <div className="w-full">
      {/* 区域标题 */}

      {/* 筛选和搜索栏 */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className={`text-[20px] twb font-medium mr-4`}>All Tasks</div>

        {!isMobile && (
          <>
            <Select
              className="border-1 twb"
              defaultValue={1}
              prefix={
                <img
                  src={isDark ? fi1w : fi1b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
              suffixIcon={
                <img
                  src={isDark ? fi0w : fi0b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
            >
              <Select.Option value={1}>Type</Select.Option>
            </Select>

            <Select
              className="border-1 twb"
              defaultValue={1}
              prefix={
                <img
                  src={isDark ? fi2w : fi2b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
              suffixIcon={
                <img
                  src={isDark ? fi0w : fi0b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
            >
              <Select.Option value={1}>Difficulty</Select.Option>
            </Select>
            <Select
              className="border-1 twb"
              defaultValue={1}
              prefix={
                <img
                  src={isDark ? fi3w : fi3b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
              suffixIcon={
                <img
                  src={isDark ? fi0w : fi0b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
            >
              <Select.Option value={1}>Time</Select.Option>
            </Select>

            <Select
              className="border-1 twb"
              defaultValue={1}
              prefix={
                <img
                  src={isDark ? fi4w : fi4b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
              suffixIcon={
                <img
                  src={isDark ? fi0w : fi0b}
                  alt="filter"
                  className="w-4 h-4"
                />
              }
            >
              <Select.Option value={1}>Sort</Select.Option>
            </Select>

            <div
              className={`flex items-center gap-2 border-1 bg-transparent! ${
                isDark ? "nav-black" : "nav-white"
              }`}
            >
              {["Active", "Ended"].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`nav-item flex-cc gap-2 ${
                    activeTab === item ? "nav-item-active" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">{item}</div>
                </button>
              ))}
            </div>
          </>
        )}

        <Input
          placeholder="Search Tasks"
          prefix={
            <img src={isDark ? fi5w : fi5b} alt="filter" className="w-4 h-4" />
          }
          className="border-1 twb filter-input"
        />
      </div>

      {/* 任务卡片网格 - 桌面端3列 */}
      <div className="flex flex-wrap justify-between">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>

      {/* 连接状态（右下角） */}
      <div className="mt-6 flex justify-end">
        <span className="text-xs text-green-500">Connected: 324 ms</span>
      </div>
    </div>
  );
}

export default TaskList;
