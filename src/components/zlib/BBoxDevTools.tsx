/**
 * BBox 开发工具面板 - GUI Agent 调试工具
 * Input: 无外部输入，从 DOM 读取带有 data-action-id 的元素
 * Output: BBox 坐标数据（JSON 格式）
 * Pos: UI Layer - 开发辅助工具
 */
"use client";

import { useEffect, useState } from "react";

export default function BBoxDevTools() {
  const [isVisible, setIsVisible] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [elementCount, setElementCount] = useState(0);

  useEffect(() => {
    // 动态导入 bboxExporter 以确保只在客户端运行
    import("@/utils/bboxExporter").then(() => {
      // 统计可交互元素数量
      const updateCount = () => {
        const elements = document.querySelectorAll("[data-action-id]");
        setElementCount(elements.length);
      };
      
      updateCount();
      
      // 监听 DOM 变化
      const observer = new MutationObserver(updateCount);
      observer.observe(document.body, { childList: true, subtree: true });
      
      return () => observer.disconnect();
    });
  }, []);

  const handleExportData = async () => {
    const { downloadBBoxData } = await import("@/utils/bboxExporter");
    downloadBBoxData();
  };

  const handleVisualize = async () => {
    const { visualizeBBoxes, hideBBoxes } = await import("@/utils/bboxExporter");
    if (isVisible) {
      hideBBoxes();
    } else {
      visualizeBBoxes();
    }
    setIsVisible(!isVisible);
  };

  const handleToggleDevMode = async () => {
    const { toggleDevMode } = await import("@/utils/bboxExporter");
    toggleDevMode();
  };

  const handleLogData = async () => {
    const { exportBBoxData } = await import("@/utils/bboxExporter");
    const data = exportBBoxData();
    console.log("BBox Data:", data);
    console.table(data.elements.map(e => ({
      actionId: e.actionId,
      tag: e.tagName,
      x: Math.round(e.bbox.x),
      y: Math.round(e.bbox.y),
      w: Math.round(e.bbox.width),
      h: Math.round(e.bbox.height),
      visible: e.visible,
    })));
  };

  // 收起状态 - 只显示一个小按钮
  if (isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        data-action-id="devtools-expand"
        className="fixed bottom-4 right-4 z-[9999] w-10 h-10 bg-gray-900 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-700 transition-colors"
        title="展开 GUI Agent DevTools"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2">
      {/* 展开的工具面板 */}
      <div className="bg-gray-900 text-white rounded-lg shadow-xl p-3 text-sm">
        <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">GUI Agent DevTools</span>
            <span className="bg-zlib-primary text-white text-xs px-1.5 py-0.5 rounded">
              {elementCount} 元素
            </span>
          </div>
          {/* 隐藏按钮 */}
          <button
            onClick={() => setIsCollapsed(true)}
            data-action-id="devtools-collapse"
            className="text-gray-400 hover:text-white transition-colors"
            title="收起面板"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <button
            onClick={handleVisualize}
            data-action-id="devtools-visualize"
            className={`px-3 py-1.5 rounded text-xs transition-colors ${
              isVisible 
                ? "bg-red-500 hover:bg-red-600" 
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {isVisible ? "隐藏 BBox" : "显示 BBox"}
          </button>
          
          <button
            onClick={handleLogData}
            data-action-id="devtools-log"
            className="px-3 py-1.5 bg-green-500 hover:bg-green-600 rounded text-xs transition-colors"
          >
            控制台输出
          </button>
          
          <button
            onClick={handleExportData}
            data-action-id="devtools-download"
            className="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 rounded text-xs transition-colors"
          >
            下载 JSON
          </button>
          
          <button
            onClick={handleToggleDevMode}
            data-action-id="devtools-devmode"
            className="px-3 py-1.5 bg-gray-600 hover:bg-gray-500 rounded text-xs transition-colors"
          >
            切换 Dev Mode
          </button>
        </div>
        
        <div className="mt-2 pt-2 border-t border-gray-700 text-xs text-gray-400">
          <p>控制台命令：</p>
          <code className="text-green-400">bboxExporter.exportBBoxData()</code>
        </div>
      </div>
    </div>
  );
}
