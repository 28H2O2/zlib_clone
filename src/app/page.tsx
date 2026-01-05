"use client";

import { ZlibHeader, ZlibFooter, SearchBox, BookCard } from "@/components/zlib";
import { books } from "@/data/zlibData";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zlib-bg">
      <ZlibHeader />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-5xl font-light text-gray-600 tracking-wider">
            <span className="text-zlib-primary">z</span>library
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            您通往知识和文化的门户。 每个人都可以使用。
          </p>
        </div>

        {/* 横幅广告 */}
        <div 
          data-action-id="banner-new-year"
          className="relative bg-gradient-to-r from-sky-600 via-cyan-500 to-teal-500 rounded-xl overflow-hidden mb-8 h-36 cursor-pointer"
        >
          <div className="absolute inset-0 flex items-center justify-between px-8">
            {/* 左侧装饰 */}
            <div className="text-white/20">
              <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            
            {/* 中间文字 */}
            <div className="text-center">
              <p className="text-white/90 text-3xl font-light italic">Happy</p>
              <p className="text-white text-4xl font-semibold">new year 2026 !</p>
            </div>
            
            {/* 右侧按钮 */}
            <button 
              data-action-id="banner-find-gift"
              className="bg-white/90 text-gray-700 px-6 py-2 rounded-lg hover:bg-white transition-colors"
            >
              Find gift inside
            </button>
          </div>
          
          {/* 装饰元素 */}
          <div className="absolute top-4 left-1/4 w-2 h-2 bg-red-400 rounded-full" />
          <div className="absolute top-8 right-1/3 w-1.5 h-1.5 bg-yellow-400 rounded-full" />
          <div className="absolute bottom-6 left-1/3 w-1 h-1 bg-white/60 rounded-full" />
        </div>

        {/* 搜索框 */}
        <SearchBox showTabs={true} size="large" />

        {/* 推荐区域 */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-zlib-primary text-lg font-medium">为您推荐</h2>
            <div className="flex items-center gap-4 text-sm">
              <button 
                data-action-id="recommend-home"
                className="text-gray-500 hover:text-zlib-primary flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </button>
              <Link 
                href="#"
                data-action-id="recommend-z-recommend"
                className="text-zlib-primary hover:underline flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Z-Recommend!
              </Link>
              <span className="text-gray-400">中找家书编</span>
            </div>
          </div>

          {/* 书籍网格 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {books.slice(0, 20).map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>

          {/* 加载更多 */}
          <div className="text-center mt-8">
            <button
              data-action-id="load-more"
              className="text-zlib-primary hover:underline flex items-center gap-1 mx-auto"
            >
              加载更多
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      <ZlibFooter />
    </div>
  );
}

