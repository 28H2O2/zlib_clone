"use client";

import Link from "next/link";
import { Book } from "@/data/zlibData";

interface BookCardProps {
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

export default function BookCard({ book, index }: BookCardProps) {
  return (
    <Link
      href={`/book/${book.id}`}
      data-action-id={`book-card-${index}`}
      className="group block"
    >
      <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow">
        {/* 书籍封面 */}
        <div
          className={`aspect-[3/4] bg-gradient-to-br ${
            gradientClasses[book.coverGradient] || gradientClasses[1]
          } p-4 flex flex-col justify-between`}
        >
          {/* 标题 */}
          <div>
            <h3 className="text-sm font-medium text-gray-800 line-clamp-3 leading-tight">
              {book.title}
            </h3>
          </div>

          {/* 作者 */}
          <div>
            <p className="text-xs text-gray-600 truncate">{book.author}</p>
          </div>

          {/* 已下载标记 */}
          {book.downloaded && (
            <div className="absolute bottom-2 right-2 bg-zlib-primary text-white text-xs px-2 py-0.5 rounded">
              Downloaded
            </div>
          )}
        </div>

        {/* 悬停效果 */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
    </Link>
  );
}

