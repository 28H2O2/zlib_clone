# Z-Library Clone

Z-Library 静态复刻版 - 用于 GUI Agent 测试和数据收集

## 项目说明

这是一个纯前端的 Z-Library 网站复刻，所有数据都是硬编码的，用于为 GUI Agent 提供标准化、可复现的测试环境。

## 功能特性

- ✅ 首页 - 搜索框 + 推荐书籍网格
- ✅ 搜索页 - 书籍列表 + **完整筛选功能**（语言/格式/年份）
- ✅ 详情页 - 完整书籍信息 + 操作按钮 + 评论
- ✅ 图书馆页 - 用户收藏的书籍列表
- ✅ **用户菜单** - 右上角下拉菜单，快速访问图书馆等功能
- ✅ BBox 导出工具 - 为 GUI Agent 提供可交互元素坐标（可收起/展开）

## 数据说明

- 35 本硬编码书籍
- 多语言支持：中文、英语、日语、法语、德语
- 多种文件格式：PDF、EPUB、MOBI 等

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建静态文件
npm run build
```

访问 http://localhost:3000 查看网站

## GUI Agent BBox 工具

所有可交互元素都添加了 `data-action-id` 属性，可以通过以下方式获取 BBox 数据：

### 浏览器控制台

```javascript
// 获取所有可交互元素的 BBox 数据
bboxExporter.exportBBoxData()

// 获取简化的 BBox 数据（只包含坐标）
bboxExporter.exportSimpleBBoxData()

// 可视化显示所有可交互元素
bboxExporter.visualizeBBoxes()

// 隐藏可视化
bboxExporter.hideBBoxes()

// 下载 BBox 数据为 JSON 文件
bboxExporter.downloadBBoxData()

// 获取指定元素的 BBox
bboxExporter.getBBoxByActionId('search-btn')

// 模拟点击指定元素
bboxExporter.clickByActionId('search-btn')
```

### 开发工具面板

页面右下角有一个浮动的开发工具面板，可以：
- 显示/隐藏 BBox 可视化
- 在控制台输出 BBox 数据
- 下载 BBox JSON 文件
- 切换开发模式

## BBox 数据格式

```json
{
  "url": "http://localhost:3000/",
  "timestamp": "2025-12-15T10:00:00.000Z",
  "viewport": {
    "width": 1920,
    "height": 1080,
    "scrollX": 0,
    "scrollY": 0
  },
  "elements": [
    {
      "actionId": "search-btn",
      "tagName": "button",
      "text": "搜索",
      "bbox": {
        "x": 650,
        "y": 280,
        "width": 80,
        "height": 40,
        "top": 280,
        "left": 650,
        "bottom": 320,
        "right": 730
      },
      "center": {
        "x": 690,
        "y": 300
      },
      "visible": true,
      "clickable": true
    }
  ]
}
```

## 项目结构

```
zlib/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 首页
│   │   ├── search/page.tsx       # 搜索页
│   │   ├── book/[id]/page.tsx    # 详情页
│   │   └── library/page.tsx      # 图书馆页
│   ├── components/
│   │   └── zlib/                  # 组件
│   │       ├── ZlibHeader.tsx
│   │       ├── ZlibFooter.tsx
│   │       ├── SearchBox.tsx
│   │       ├── BookCard.tsx
│   │       ├── BookListItem.tsx
│   │       ├── BookActions.tsx
│   │       └── BBoxDevTools.tsx
│   ├── data/
│   │   └── zlibData.ts           # 硬编码数据
│   └── utils/
│       └── bboxExporter.ts       # BBox 导出工具
├── public/
│   └── images/zlib/              # 图片资源
└── reference/                    # 参考截图
```

## 主要可交互元素

| 页面 | 元素 | action-id 示例 |
|------|------|---------------|
| 首页 | 搜索框 | search-input |
| 首页 | 搜索按钮 | search-btn |
| 首页 | 书籍卡片 | book-card-0, book-card-1 |
| 搜索页 | Tab 切换 | result-tab-books |
| 搜索页 | 排序选择 | sort-select |
| 详情页 | 下载按钮 | action-download |
| 详情页 | 添加到图书馆 | action-add-library |
| 图书馆 | Tab 导航 | library-tab-library |

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- 静态导出 (output: 'export')

## 注意事项

1. 所有数据都是硬编码的，刷新页面会恢复初始状态
2. 不使用 localStorage/sessionStorage
3. 固定日期基准：2025-12-15
4. 支持桌面端浏览

## 验证工作流

可以验证以下用户操作流程：

1. **搜索流程**: 首页 → 输入关键词 → 点击搜索 → 查看结果
2. **浏览详情**: 点击书籍卡片 → 查看详情 → 查看评论
3. **收藏操作**: 详情页 → 添加到图书馆 → 查看图书馆
4. **下载操作**: 详情页 → 点击下载按钮

