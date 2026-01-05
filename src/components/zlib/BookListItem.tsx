"use client";

import Link from "next/link";
import { Book } from "@/data/zlibData";

interface BookListItemProps {
  book: Book;
  index: number;
}

// 渐变色映射
const gradientClasses: Record<number, string> = {
  1: "from-sky-200 to-sky-100",
  2: "from-teal-200 to-teal-100",
  3: "from-purple-200 to-purple-100",
  4: "from-amber-200 to-amber-100",
  5: "from-orange-200 to-orange-100",
  6: "from-green-200 to-green-100",
};

export default function BookListItem({ book, index }: BookListItemProps) {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
      {/* 序号 */}
      <div className="text-gray-300 text-sm w-6 flex-shrink-0 pt-1">{index + 1}</div>

      {/* 封面 */}
      <Link
        href={`/book/${book.id}`}
        data-action-id={`book-list-cover-${index}`}
        className="flex-shrink-0"
      >
        <div
          className={`w-16 h-24 bg-gradient-to-br ${
            gradientClasses[book.coverGradient] || gradientClasses[1]
          } rounded p-2 flex flex-col justify-between`}
        >
          <span className="text-xs text-gray-700 line-clamp-2 leading-tight font-medium">
            {book.title}
          </span>
          <span className="text-[10px] text-gray-600 truncate">{book.author.split(",")[0]}</span>
        </div>
      </Link>

      {/* 书籍信息 */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/book/${book.id}`}
          data-action-id={`book-list-title-${index}`}
          className="text-zlib-primary hover:underline font-medium line-clamp-1"
        >
          {book.title}
        </Link>
        <p className="text-sm text-gray-500 mt-0.5">{book.publisher || book.category}</p>
        <Link
          href={`/search?author=${encodeURIComponent(book.author)}`}
          data-action-id={`book-list-author-${index}`}
          className="text-sm text-zlib-primary hover:underline"
        >
          {book.author}
        </Link>

        {/* 元数据 */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
          {book.year && <span>年: {book.year}</span>}
          <span>语言: {book.language}</span>
          <span>文件: {book.fileType}, {book.fileSize}</span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-zlib-primary">{book.rating}</span>
            <span className="text-gray-400">/ 5.0</span>
          </span>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex items-start gap-2 flex-shrink-0">
        <button
          data-action-id={`book-list-favorite-${index}`}
          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
          title="收藏"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <button
          data-action-id={`book-list-bookmark-${index}`}
          className="p-2 text-gray-400 hover:text-zlib-primary transition-colors"
          title="书签"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

