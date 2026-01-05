"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchBoxProps {
  initialQuery?: string;
  showTabs?: boolean;
  size?: "large" | "normal";
}

export default function SearchBox({ initialQuery = "", showTabs = true, size = "large" }: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"general" | "fulltext">("general");

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={`w-full ${size === "large" ? "max-w-2xl" : "max-w-xl"} mx-auto`}>
      {/* Tab 切换 */}
      {showTabs && (
        <div className="flex gap-1 mb-2">
          <button
            data-action-id="search-tab-general"
            onClick={() => setActiveTab("general")}
            className={`px-4 py-1.5 text-sm rounded-t-md transition-colors ${
              activeTab === "general"
                ? "bg-white text-zlib-primary border border-b-0 border-gray-200"
                : "bg-gray-100 text-gray-500 hover:text-gray-700"
            }`}
          >
            通用搜索
          </button>
          <button
            data-action-id="search-tab-fulltext"
            onClick={() => setActiveTab("fulltext")}
            className={`px-4 py-1.5 text-sm rounded-t-md transition-colors ${
              activeTab === "fulltext"
                ? "bg-white text-zlib-primary border border-b-0 border-gray-200"
                : "bg-gray-100 text-gray-500 hover:text-gray-700"
            }`}
          >
            全文检索
          </button>
        </div>
      )}

      {/* 搜索框 */}
      <div className={`flex bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm ${
        size === "large" ? "h-12" : "h-10"
      }`}>
        <input
          type="text"
          data-action-id="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="按书名、作者、ISBN、DOI、出版社、MD5等搜索..."
          className={`flex-1 px-4 outline-none text-gray-700 placeholder-gray-400 ${
            size === "large" ? "text-base" : "text-sm"
          }`}
        />
        <button
          data-action-id="search-btn"
          onClick={handleSearch}
          className={`bg-zlib-light text-zlib-primary font-medium hover:bg-zlib-primary hover:text-white transition-colors ${
            size === "large" ? "px-8" : "px-6"
          }`}
        >
          搜索
        </button>
      </div>

      {/* 搜索设置和分享 */}
      <div className="flex items-center justify-between mt-2 text-sm">
        <button
          data-action-id="search-settings"
          className="text-gray-500 hover:text-zlib-primary transition-colors"
        >
          搜索设置
        </button>

        <div className="flex items-center gap-2">
          <span className="text-gray-400">跟其他人分享</span>
          <div className="flex gap-1">
            <button data-action-id="share-facebook" className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
            <button data-action-id="share-twitter" className="w-6 h-6 rounded bg-sky-500 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </button>
            <button data-action-id="share-whatsapp" className="w-6 h-6 rounded bg-green-500 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </button>
            <button data-action-id="share-telegram" className="w-6 h-6 rounded bg-blue-400 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </button>
            <button data-action-id="share-linkedin" className="w-6 h-6 rounded bg-blue-700 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </button>
            <button data-action-id="share-email" className="w-6 h-6 rounded bg-gray-500 text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </button>
            <button data-action-id="share-link" className="w-6 h-6 rounded bg-zlib-primary text-white flex items-center justify-center hover:opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.723 18.654l-3.61 3.609c-2.316 2.315-6.063 2.315-8.378 0-1.12-1.118-1.735-2.606-1.735-4.188 0-1.582.615-3.07 1.734-4.189l4.866-4.865c2.316-2.316 6.063-2.316 8.379 0 .389.389.719.82.984 1.286l-1.464 1.463c-.166-.35-.378-.674-.632-.926-1.535-1.536-4.026-1.536-5.562 0l-4.865 4.865c-.739.739-1.146 1.722-1.146 2.767 0 1.046.407 2.029 1.146 2.768 1.535 1.535 4.026 1.535 5.561 0l2.16-2.16c.834.192 1.693.261 2.542.207z"/>
                <path d="M19.267 5.346l-4.865 4.865c-.389.389-.82.719-1.286.984l1.463 1.464c.35-.166.674-.378.926-.632l4.865-4.865c1.536-1.536 1.536-4.026 0-5.562-1.535-1.535-4.026-1.535-5.561 0l-3.61 3.609c-.207.844-.136 1.708-.207 2.542l2.16-2.16c.739-.739 1.722-1.146 2.767-1.146 1.046 0 2.029.407 2.768 1.146.739.739 1.146 1.722 1.146 2.768 0 1.045-.407 2.028-1.146 2.767l-4.865 4.865c-.257.257-.58.468-.926.633l1.464 1.463c.466-.265.897-.595 1.286-.984l4.865-4.865c2.316-2.316 2.316-6.063 0-8.378-2.315-2.316-6.063-2.316-8.378 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

