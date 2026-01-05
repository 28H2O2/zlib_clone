"use client";

import { useState } from "react";
import { Book } from "@/data/zlibData";

interface BookActionsProps {
  book: Book;
}

export default function BookActions({ book }: BookActionsProps) {
  const [showLibraryDropdown, setShowLibraryDropdown] = useState(false);
  const [showSendDropdown, setShowSendDropdown] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* 线上阅读按钮 */}
      <button
        data-action-id="action-read-online"
        className="flex items-center gap-2 px-6 py-2.5 bg-zlib-primary text-white rounded-lg hover:bg-zlib-secondary transition-colors"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
        </svg>
        线上阅读
      </button>

      {/* 添加到我的图书馆 */}
      <div className="relative">
        <button
          data-action-id="action-add-library"
          onClick={() => setShowLibraryDropdown(!showLibraryDropdown)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:border-zlib-primary hover:text-zlib-primary transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          添加到我的图书馆
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* 下拉菜单 */}
        {showLibraryDropdown && (
          <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
            <button
              data-action-id="action-library-reading"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
              onClick={() => setShowLibraryDropdown(false)}
            >
              正在阅读
            </button>
            <button
              data-action-id="action-library-want-read"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
              onClick={() => setShowLibraryDropdown(false)}
            >
              想读
            </button>
            <button
              data-action-id="action-library-finished"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
              onClick={() => setShowLibraryDropdown(false)}
            >
              已读完
            </button>
          </div>
        )}
      </div>

      {/* 下载按钮 */}
      <button
        data-action-id="action-download"
        className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:border-zlib-primary hover:text-zlib-primary transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        {book.fileType}, {book.fileSize}
      </button>

      {/* 更多选项 */}
      <button
        data-action-id="action-more"
        className="p-2.5 border border-gray-300 rounded-lg hover:border-zlib-primary hover:text-zlib-primary transition-colors"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>

      {/* 发送到 */}
      <div className="relative">
        <button
          data-action-id="action-send-to"
          onClick={() => setShowSendDropdown(!showSendDropdown)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:border-zlib-primary hover:text-zlib-primary transition-colors"
        >
          发送到
          <span className="flex items-center gap-1 text-gray-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
            </svg>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm2.5 3a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm6.207.293a1 1 0 00-1.414 0l-6 6a1 1 0 101.414 1.414l6-6a1 1 0 000-1.414zM12.5 10a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" clipRule="evenodd" />
            </svg>
          </span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* 下拉菜单 */}
        {showSendDropdown && (
          <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
            <button
              data-action-id="action-send-email"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => setShowSendDropdown(false)}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              发送到邮箱
            </button>
            <button
              data-action-id="action-send-kindle"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => setShowSendDropdown(false)}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
              发送到 Kindle
            </button>
            <button
              data-action-id="action-send-pocketbook"
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              onClick={() => setShowSendDropdown(false)}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5z" clipRule="evenodd" />
              </svg>
              发送到 PocketBook
            </button>
          </div>
        )}
      </div>

      {/* 书籍有问题链接 */}
      <button
        data-action-id="action-report-issue"
        className="text-zlib-primary text-sm hover:underline ml-auto"
      >
        书籍有问题?
        <svg className="w-3 h-3 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
}

