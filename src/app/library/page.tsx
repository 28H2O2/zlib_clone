"use client";

import { useState } from "react";
import Link from "next/link";
import { ZlibHeader, ZlibFooter } from "@/components/zlib";
import { userLibraryBooks, Book } from "@/data/zlibData";

// 渐变色映射
const gradientClasses: Record<number, string> = {
  1: "from-sky-200 to-sky-100",
  2: "from-teal-200 to-teal-100",
  3: "from-purple-200 to-purple-100",
  4: "from-amber-200 to-amber-100",
  5: "from-orange-200 to-orange-100",
  6: "from-green-200 to-green-100",
};

interface LibraryBookItemProps {
  book: Book;
  index: number;
}

function LibraryBookItem({ book, index }: LibraryBookItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">
      {/* 封面 */}
      <Link
        href={`/book/${book.id}`}
        data-action-id={`library-book-cover-${index}`}
        className="flex-shrink-0 relative"
      >
        <div
          className={`w-14 h-20 bg-gradient-to-br ${
            gradientClasses[book.coverGradient] || gradientClasses[1]
          } rounded p-1.5 flex flex-col justify-between`}
        >
          <span className="text-[9px] text-gray-700 line-clamp-2 leading-tight font-medium">
            {book.title}
          </span>
          <span className="text-[8px] text-gray-600 truncate">{book.author.split(",")[0]}</span>
        </div>
        {/* 已下载标记 */}
        {book.downloaded && (
          <div className="absolute -bottom-1 -right-1 bg-zlib-primary text-white text-[8px] px-1 py-0.5 rounded">
            已下载
          </div>
        )}
      </Link>

      {/* 书籍信息 */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/book/${book.id}`}
          data-action-id={`library-book-title-${index}`}
          className="text-gray-800 hover:text-zlib-primary font-medium line-clamp-1"
        >
          {book.title}
        </Link>
        <Link
          href={`/search?author=${encodeURIComponent(book.author)}`}
          data-action-id={`library-book-author-${index}`}
          className="text-sm text-zlib-primary hover:underline block mt-0.5"
        >
          {book.author}
        </Link>
        <button
          data-action-id={`library-book-tags-${index}`}
          className="flex items-center gap-1 text-gray-400 hover:text-zlib-primary text-xs mt-1"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Tags
        </button>
      </div>

      {/* 文件信息 */}
      <div className="text-sm text-gray-500 w-28 text-right">
        {book.fileType}, {book.fileSize}
      </div>

      {/* 操作按钮 */}
      <div className="flex items-center gap-2">
        <button
          data-action-id={`library-book-play-${index}`}
          className="w-8 h-8 rounded-full bg-zlib-primary text-white flex items-center justify-center hover:bg-zlib-secondary transition-colors"
          title="线上阅读"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
          </svg>
        </button>
        <button
          data-action-id={`library-book-download-${index}`}
          className="p-2 text-gray-400 hover:text-zlib-primary transition-colors"
          title="下载"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
        <button
          data-action-id={`library-book-bookmark-${index}`}
          className="p-2 text-gray-400 hover:text-zlib-primary transition-colors"
          title="书签"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        <button
          data-action-id={`library-book-more-${index}`}
          className="p-2 text-gray-400 hover:text-zlib-primary transition-colors"
          title="更多"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<"library" | "lists" | "reviews" | "status">("library");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  // 筛选图书
  const filteredBooks = userLibraryBooks.filter(book => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      (book.isbn13 && book.isbn13.includes(query))
    );
  });

  return (
    <div className="min-h-screen bg-zlib-bg">
      <ZlibHeader />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Tab 导航 */}
        <div className="bg-white rounded-t-lg border-b border-gray-200">
          <div className="flex justify-center">
            <button
              data-action-id="library-tab-library"
              onClick={() => setActiveTab("library")}
              className={`px-8 py-4 text-sm font-medium transition-colors ${
                activeTab === "library"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              我的图书馆
            </button>
            <button
              data-action-id="library-tab-lists"
              onClick={() => setActiveTab("lists")}
              className={`px-8 py-4 text-sm font-medium transition-colors ${
                activeTab === "lists"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              书单 (0)
            </button>
            <button
              data-action-id="library-tab-reviews"
              onClick={() => setActiveTab("reviews")}
              className={`px-8 py-4 text-sm font-medium transition-colors ${
                activeTab === "reviews"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              评论 (0)
            </button>
            <button
              data-action-id="library-tab-status"
              onClick={() => setActiveTab("status")}
              className={`px-8 py-4 text-sm font-medium transition-colors ${
                activeTab === "status"
                  ? "text-zlib-primary border-b-2 border-zlib-primary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              状态
            </button>
          </div>
        </div>

        {/* 图书馆内容 */}
        <div className="bg-white rounded-b-lg shadow-sm">
          {activeTab === "library" && (
            <div>
              {/* 标题和帮助 */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h1 className="text-lg font-medium text-gray-800">我的图书馆藏书</h1>
                <button
                  data-action-id="library-help"
                  className="text-gray-400 hover:text-zlib-primary flex items-center gap-1 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  这是什么?
                </button>
              </div>

              {/* 搜索和筛选 */}
              <div className="flex items-center gap-4 p-4 border-b border-gray-100">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    data-action-id="library-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索标题、作者或 ISBN"
                    className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg outline-none focus:border-zlib-primary text-sm"
                  />
                  <button
                    data-action-id="library-search-btn"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-zlib-primary"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    data-action-id="library-date-filter"
                    placeholder="时间段"
                    className="w-32 px-4 py-2 pr-10 border border-gray-200 rounded-lg outline-none focus:border-zlib-primary text-sm"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  <select
                    data-action-id="library-filter-type"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="text-sm text-zlib-primary bg-transparent border-none outline-none cursor-pointer"
                  >
                    <option value="all">All books</option>
                    <option value="downloaded">已下载</option>
                    <option value="reading">正在阅读</option>
                    <option value="finished">已读完</option>
                  </select>
                </div>
              </div>

              {/* 书籍列表 */}
              <div>
                {filteredBooks.length > 0 ? (
                  filteredBooks.map((book, index) => (
                    <LibraryBookItem key={book.id} book={book} index={index} />
                  ))
                ) : (
                  <div className="py-12 text-center text-gray-500">
                    <p>您的图书馆还没有书籍</p>
                    <Link
                      href="/"
                      data-action-id="library-browse"
                      className="text-zlib-primary hover:underline mt-2 inline-block"
                    >
                      去浏览书籍
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "lists" && (
            <div className="py-12 text-center text-gray-500">
              <p>您还没有创建书单</p>
              <button
                data-action-id="library-create-list"
                className="mt-2 px-4 py-2 bg-zlib-primary text-white rounded-lg hover:bg-zlib-secondary transition-colors"
              >
                创建书单
              </button>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="py-12 text-center text-gray-500">
              <p>您还没有发表评论</p>
            </div>
          )}

          {activeTab === "status" && (
            <div className="py-12 text-center text-gray-500">
              <p>阅读状态统计</p>
              <div className="mt-4 flex justify-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-zlib-primary">{userLibraryBooks.length}</p>
                  <p className="text-sm text-gray-400">收藏书籍</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-500">{userLibraryBooks.filter(b => b.downloaded).length}</p>
                  <p className="text-sm text-gray-400">已下载</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <ZlibFooter />
    </div>
  );
}

