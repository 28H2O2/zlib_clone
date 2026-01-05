/**
 * BBox 导出工具 - 用于 GUI Agent 获取可交互元素的边界框坐标
 * 
 * 使用方法：
 * 1. 在浏览器控制台中导入此模块
 * 2. 调用 exportBBoxData() 获取所有可交互元素的 BBox
 * 3. 调用 visualizeBBoxes() 可视化显示所有可交互元素
 */

export interface BBoxData {
  actionId: string;
  tagName: string;
  text: string;
  bbox: {
    x: number;
    y: number;
    width: number;
    height: number;
    top: number;
    left: number;
    bottom: number;
    right: number;
  };
  center: {
    x: number;
    y: number;
  };
  visible: boolean;
  clickable: boolean;
}

export interface PageBBoxExport {
  url: string;
  timestamp: string;
  viewport: {
    width: number;
    height: number;
    scrollX: number;
    scrollY: number;
  };
  elements: BBoxData[];
}

/**
 * 检查元素是否在视口内可见
 */
function isElementVisible(element: Element): boolean {
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);
  
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    style.visibility !== "hidden" &&
    style.display !== "none" &&
    style.opacity !== "0"
  );
}

/**
 * 检查元素是否可点击
 */
function isElementClickable(element: Element): boolean {
  const tagName = element.tagName.toLowerCase();
  const clickableTags = ["a", "button", "input", "select", "textarea"];
  
  if (clickableTags.includes(tagName)) return true;
  
  const role = element.getAttribute("role");
  if (role === "button" || role === "link" || role === "menuitem") return true;
  
  const style = window.getComputedStyle(element);
  if (style.cursor === "pointer") return true;
  
  return element.hasAttribute("onclick") || element.hasAttribute("data-action-id");
}

/**
 * 获取元素的文本内容（截断）
 */
function getElementText(element: Element): string {
  const text = element.textContent?.trim() || "";
  return text.length > 50 ? text.substring(0, 50) + "..." : text;
}

/**
 * 导出所有带有 data-action-id 属性的元素的 BBox 数据
 */
export function exportBBoxData(): PageBBoxExport {
  const elements = document.querySelectorAll("[data-action-id]");
  const bboxList: BBoxData[] = [];

  elements.forEach((element) => {
    const actionId = element.getAttribute("data-action-id") || "";
    const rect = element.getBoundingClientRect();
    
    const bboxData: BBoxData = {
      actionId,
      tagName: element.tagName.toLowerCase(),
      text: getElementText(element),
      bbox: {
        x: rect.x + window.scrollX,
        y: rect.y + window.scrollY,
        width: rect.width,
        height: rect.height,
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        bottom: rect.bottom + window.scrollY,
        right: rect.right + window.scrollX,
      },
      center: {
        x: rect.x + window.scrollX + rect.width / 2,
        y: rect.y + window.scrollY + rect.height / 2,
      },
      visible: isElementVisible(element),
      clickable: isElementClickable(element),
    };

    bboxList.push(bboxData);
  });

  return {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight,
      scrollX: window.scrollX,
      scrollY: window.scrollY,
    },
    elements: bboxList,
  };
}

/**
 * 获取简化的 BBox 数据（只包含 actionId 和坐标）
 */
export function exportSimpleBBoxData(): Record<string, { x: number; y: number; width: number; height: number }> {
  const data = exportBBoxData();
  const result: Record<string, { x: number; y: number; width: number; height: number }> = {};
  
  data.elements.forEach((el) => {
    result[el.actionId] = {
      x: Math.round(el.bbox.x),
      y: Math.round(el.bbox.y),
      width: Math.round(el.bbox.width),
      height: Math.round(el.bbox.height),
    };
  });
  
  return result;
}

/**
 * 可视化显示所有可交互元素的 BBox
 */
export function visualizeBBoxes(): void {
  // 移除已存在的可视化层
  const existing = document.getElementById("bbox-visualization-layer");
  if (existing) {
    existing.remove();
  }

  const layer = document.createElement("div");
  layer.id = "bbox-visualization-layer";
  layer.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 10000;
  `;

  const data = exportBBoxData();
  
  data.elements.forEach((el, index) => {
    const box = document.createElement("div");
    box.style.cssText = `
      position: absolute;
      top: ${el.bbox.y - window.scrollY}px;
      left: ${el.bbox.x - window.scrollX}px;
      width: ${el.bbox.width}px;
      height: ${el.bbox.height}px;
      border: 2px dashed rgba(255, 0, 0, 0.7);
      background: rgba(255, 0, 0, 0.1);
      box-sizing: border-box;
    `;

    const label = document.createElement("div");
    label.style.cssText = `
      position: absolute;
      top: -20px;
      left: 0;
      background: rgba(255, 0, 0, 0.9);
      color: white;
      font-size: 10px;
      padding: 2px 4px;
      border-radius: 2px;
      white-space: nowrap;
      font-family: monospace;
    `;
    label.textContent = `${index}: ${el.actionId}`;

    box.appendChild(label);
    layer.appendChild(box);
  });

  document.body.appendChild(layer);
  console.log(`Visualized ${data.elements.length} interactive elements`);
}

/**
 * 隐藏 BBox 可视化
 */
export function hideBBoxes(): void {
  const layer = document.getElementById("bbox-visualization-layer");
  if (layer) {
    layer.remove();
    console.log("BBox visualization hidden");
  }
}

/**
 * 切换开发模式（在 body 上添加 dev-mode class）
 */
export function toggleDevMode(): void {
  document.body.classList.toggle("dev-mode");
  const isDevMode = document.body.classList.contains("dev-mode");
  console.log(`Dev mode ${isDevMode ? "enabled" : "disabled"}`);
}

/**
 * 导出数据到 JSON 文件
 */
export function downloadBBoxData(filename?: string): void {
  const data = exportBBoxData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement("a");
  a.href = url;
  a.download = filename || `bbox-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log(`Downloaded BBox data to ${a.download}`);
}

/**
 * 获取指定 actionId 的元素信息
 */
export function getBBoxByActionId(actionId: string): BBoxData | null {
  const element = document.querySelector(`[data-action-id="${actionId}"]`);
  if (!element) return null;
  
  const rect = element.getBoundingClientRect();
  
  return {
    actionId,
    tagName: element.tagName.toLowerCase(),
    text: getElementText(element),
    bbox: {
      x: rect.x + window.scrollX,
      y: rect.y + window.scrollY,
      width: rect.width,
      height: rect.height,
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      bottom: rect.bottom + window.scrollY,
      right: rect.right + window.scrollX,
    },
    center: {
      x: rect.x + window.scrollX + rect.width / 2,
      y: rect.y + window.scrollY + rect.height / 2,
    },
    visible: isElementVisible(element),
    clickable: isElementClickable(element),
  };
}

/**
 * 模拟点击指定 actionId 的元素
 */
export function clickByActionId(actionId: string): boolean {
  const element = document.querySelector(`[data-action-id="${actionId}"]`) as HTMLElement;
  if (!element) {
    console.error(`Element with actionId "${actionId}" not found`);
    return false;
  }
  
  element.click();
  console.log(`Clicked element: ${actionId}`);
  return true;
}

// 将工具函数挂载到 window 对象，方便在控制台使用
if (typeof window !== "undefined") {
  (window as Window & typeof globalThis & {
    bboxExporter: {
      exportBBoxData: typeof exportBBoxData;
      exportSimpleBBoxData: typeof exportSimpleBBoxData;
      visualizeBBoxes: typeof visualizeBBoxes;
      hideBBoxes: typeof hideBBoxes;
      toggleDevMode: typeof toggleDevMode;
      downloadBBoxData: typeof downloadBBoxData;
      getBBoxByActionId: typeof getBBoxByActionId;
      clickByActionId: typeof clickByActionId;
    };
  }).bboxExporter = {
    exportBBoxData,
    exportSimpleBBoxData,
    visualizeBBoxes,
    hideBBoxes,
    toggleDevMode,
    downloadBBoxData,
    getBBoxByActionId,
    clickByActionId,
  };
}

