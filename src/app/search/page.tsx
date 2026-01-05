/**
 * Z-Library 搜索结果页面
 * Input: URL 查询参数 (q, language, year, fileType)
 * Output: 渲染搜索结果列表 UI
 * Pos: Page Layer - 搜索功能核心页面
 */
"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useMemo } from "react";
import { ZlibHeader, ZlibFooter, SearchBox, BookListItem } from "@/components/zlib";
import { searchBooks, books, Book } from "@/data/zlibData";

// 筛选选项配置
const FILTER_OPTIONS = {
  languages: ["全部", "中文", "英语", "日语", "法语", "德语"],
  fileTypes: ["全部", "PDF", "EPUB", "MOBI", "AZW3", "TXT"],
  years: ["全部", "2020-2026", "2015-2019", "2010-2014", "2005-2009", "2000-2004", "2000年以前"],
};

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeTab, setActiveTab] = useState<"books" | "articles">("books");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  
  // 筛选状态
  const [showFilters, setShowFilters] = useState(false);
  const [filterLanguage, setFilterLanguage] = useState("全部");
  const [filterFileType, setFilterFileType] = useState("全部");
  const [filterYear, setFilterYear] = useState("全部");

  // 搜索和筛选结果
  const searchResults = useMemo(() => {
    let results = query ? searchBooks(query) : books;
    
    // 语言筛选
    if (filterLanguage !== "全部") {
      results = results.filter(book => book.language === filterLanguage);
    }
    
    // 文件类型筛选
    if (filterFileType !== "全部") {
      results = results.filter(book => book.fileType === filterFileType);
    }
    
    // 年份筛选
    if (filterYear !== "全部") {
      results = results.filter(book => {
        const year = book.year;
        switch (filterYear) {
          case "2020-2026": return year >= 2020 && year <= 2026;
          case "2015-2019": return year >= 2015 && year <= 2019;
          case "2010-2014": return year >= 2010 && year <= 2014;
          case "2005-2009": return year >= 2005 && year <= 2009;
          case "2000-2004": return year >= 2000 && year <= 2004;
          case "2000年以前": return year < 2000;
          default: return true;
        }
      });
    }
    
    // 排序
    switch (sortBy) {
      case "newest":
        results = [...results].sort((a, b) => b.year - a.year);
        break;
      case "title":
        results = [...results].sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
        break;
      case "author":
        results = [...results].sort((a, b) => a.author.localeCompare(b.author, "zh-CN"));
        break;
      case "popular":
      default:
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
    }
    
    return results;
  }, [query, filterLanguage, filterFileType, filterYear, sortBy]);

  const bookCount = searchResults.length;
  const hasActiveFilters = filterLanguage !== "全部" || filterFileType !== "全部" || filterYear !== "全部";

  // 清除所有筛选
  const clearFilters = () => {
    setFilterLanguage("全部");
    setFilterFileType("全部");
    setFilterYear("全部");
  };

  return (
    <div className="min-h-screen bg-zlib-bg">
      <ZlibHeader />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-light text-gray-600 tracking-wider">
            <span className="text-zlib-primary">z</span>library
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            您通往知识和文化的门户。 每个人都可以使用。
          </p>
        </div>

        {/* 横幅广告 */}
        <div 
          data-action-id="banner-new-year"
          className="relative bg-gradient-to-r from-sky-600 via-cyan-500 to-teal-500 rounded-xl overflow-hidden mb-8 h-28 cursor-pointer"
        >
          <div className="absolute inset-0 flex items-center justify-between px-8">
            <div className="text-center flex-1">
              <p className="text-white/90 text-2xl font-light italic">Happy</p>
              <p className="text-white text-3xl font-semibold">new year 2026 !</p>
            </div>
            <button 
              data-action-id="banner-find-gift"
              className="bg-white/90 text-gray-700 px-5 py-1.5 rounded-lg hover:bg-white transition-colors text-sm"
            >
              Find gift inside
            </button>
          </div>
        </div>

        {/* 搜索框 - 显示查询内容 */}
        <SearchBox initialQuery={query} showTabs={true} size="large" />

        {/* 搜索结果区域 */}
        <div className="mt-8 bg-white rounded-lg shadow-sm">
          {/* Tab 切换 */}
          <div className="flex border-b border-gray-200">
            <button
              data-action-id="result-tab-books"
              onClick={() => setActiveTab("books")}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === "books"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              书籍 ({bookCount})
            </button>
            <button
              data-action-id="result-tab-articles"
              onClick={() => setActiveTab("articles")}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === "articles"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              文章 (0)
            </button>
          </div>

          {/* 筛选和排序栏 */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-b border-gray-100">
            {/* 左侧：筛选按钮和当前筛选标签 */}
            <div className="flex items-center gap-3">
              <button
                data-action-id="filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors ${
                  showFilters || hasActiveFilters
                    ? "border-zlib-primary text-zlib-primary bg-zlib-light"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                筛选
                {hasActiveFilters && (
                  <span className="w-2 h-2 bg-zlib-primary rounded-full" />
                )}
              </button>
              
              {/* 当前筛选标签 */}
              {hasActiveFilters && (
                <div className="flex items-center gap-2">
                  {filterLanguage !== "全部" && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-zlib-light text-zlib-primary text-xs rounded">
                      {filterLanguage}
                      <button
                        data-action-id="filter-clear-language"
                        onClick={() => setFilterLanguage("全部")}
                        className="hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filterFileType !== "全部" && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-zlib-light text-zlib-primary text-xs rounded">
                      {filterFileType}
                      <button
                        data-action-id="filter-clear-filetype"
                        onClick={() => setFilterFileType("全部")}
                        className="hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filterYear !== "全部" && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-zlib-light text-zlib-primary text-xs rounded">
                      {filterYear}
                      <button
                        data-action-id="filter-clear-year"
                        onClick={() => setFilterYear("全部")}
                        className="hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  <button
                    data-action-id="filter-clear-all"
                    onClick={clearFilters}
                    className="text-xs text-gray-500 hover:text-red-500"
                  >
                    清除全部
                  </button>
                </div>
              )}
            </div>

            {/* 右侧：排序和视图 */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">排序:</span>
                <select
                  data-action-id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm text-zlib-primary bg-transparent border-none outline-none cursor-pointer"
                >
                  <option value="popular">最受欢迎</option>
                  <option value="newest">最新</option>
                  <option value="title">标题</option>
                  <option value="author">作者</option>
                </select>
              </div>
              <div className="flex items-center gap-1">
                <button
                  data-action-id="view-list"
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded ${viewMode === "list" ? "text-zlib-primary" : "text-gray-400"}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <button
                  data-action-id="view-grid"
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded ${viewMode === "grid" ? "text-zlib-primary" : "text-gray-400"}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* 筛选面板 */}
          {showFilters && (
            <div className="px-4 py-4 border-b border-gray-100 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 语言筛选 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">语言</label>
                  <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.languages.map((lang) => (
                      <button
                        key={lang}
                        data-action-id={`filter-lang-${lang}`}
                        onClick={() => setFilterLanguage(lang)}
                        className={`px-3 py-1 text-sm rounded-full transition-colors ${
                          filterLanguage === lang
                            ? "bg-zlib-primary text-white"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 文件类型筛选 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">文件格式</label>
                  <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.fileTypes.map((type) => (
                      <button
                        key={type}
                        data-action-id={`filter-type-${type}`}
                        onClick={() => setFilterFileType(type)}
                        className={`px-3 py-1 text-sm rounded-full transition-colors ${
                          filterFileType === type
                            ? "bg-zlib-primary text-white"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 年份筛选 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">出版年份</label>
                  <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.years.map((year) => (
                      <button
                        key={year}
                        data-action-id={`filter-year-${year}`}
                        onClick={() => setFilterYear(year)}
                        className={`px-3 py-1 text-sm rounded-full transition-colors ${
                          filterYear === year
                            ? "bg-zlib-primary text-white"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary"
                        }`}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 搜索结果列表 */}
          <div className="divide-y divide-gray-100">
            {searchResults.map((book, index) => (
              <BookListItem key={book.id} book={book} index={index} />
            ))}
          </div>

          {/* 广告横幅 - 在结果中间 */}
          {searchResults.length > 3 && (
            <div 
              data-action-id="promote-banner"
              className="mx-4 my-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg p-6 text-white cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="w-20 h-28 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-sm text-white/80">Your book may be here</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold underline decoration-2 underline-offset-4">
                    Promote your book with us!
                  </h3>
                  <p className="text-sm text-white/90 mt-2">
                    Expand your book&apos;s reach with targeted ads on Z-Library. Advertise your title to boost sales and visibility among millions of readers
                  </p>
                  <div className="flex gap-8 mt-3">
                    <div>
                      <p className="text-2xl font-bold">15 000 000</p>
                      <p className="text-xs text-white/80">Readers monthly</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">10 000 000</p>
                      <p className="text-xs text-white/80">Page views daily</p>
                    </div>
                  </div>
                </div>
                <button 
                  data-action-id="promote-apply"
                  className="text-white hover:underline whitespace-nowrap"
                >
                  Interested? Apply now →
                </button>
              </div>
            </div>
          )}

          {/* 无结果提示 */}
          {searchResults.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              <p>没有找到与 &ldquo;{query}&rdquo; 相关的结果</p>
              {hasActiveFilters && (
                <p className="text-sm mt-2">
                  尝试
                  <button
                    onClick={clearFilters}
                    className="text-zlib-primary hover:underline mx-1"
                  >
                    清除筛选条件
                  </button>
                  后重新搜索
                </p>
              )}
            </div>
          )}
        </div>
      </main>

      <ZlibFooter />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zlib-bg flex items-center justify-center">加载中...</div>}>
      <SearchContent />
    </Suspense>
  );
}
