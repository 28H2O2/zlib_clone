"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ZlibHeader, ZlibFooter, BookCard, BookActions } from "@/components/zlib";
import { getBookById, getRelatedBooks, getCommentsByBookId, bookLists, Book } from "@/data/zlibData";

// 渐变色映射
const gradientClasses: Record<number, string> = {
  1: "from-sky-200 to-sky-100",
  2: "from-teal-200 to-teal-100",
  3: "from-purple-200 to-purple-100",
  4: "from-amber-200 to-amber-100",
  5: "from-orange-200 to-orange-100",
  6: "from-green-200 to-green-100",
};

export default function BookDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const book = getBookById(id);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [commentText, setCommentText] = useState("");

  if (!book) {
    return (
      <div className="min-h-screen bg-zlib-bg flex items-center justify-center">
        <p className="text-gray-500">书籍未找到</p>
      </div>
    );
  }

  const relatedBooks = getRelatedBooks(id, 21);
  const comments = getCommentsByBookId(id);

  return (
    <div className="min-h-screen bg-zlib-bg">
      <ZlibHeader 
        showBackButton 
        backTitle={book.title}
        breadcrumbs={[
          { label: "Main", href: "/" },
          { label: book.categoryPath[1] || book.category, href: `/search?category=${encodeURIComponent(book.category)}` },
          { label: book.title }
        ]}
      />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* 书籍主要信息 */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex gap-8">
            {/* 封面 */}
            <div className="flex-shrink-0">
              <div
                className={`w-36 h-52 bg-gradient-to-br ${
                  gradientClasses[book.coverGradient] || gradientClasses[1]
                } rounded-lg p-4 flex flex-col justify-between shadow-md`}
              >
                <span className="text-sm text-gray-700 font-medium line-clamp-4">
                  {book.title}
                </span>
                <span className="text-xs text-gray-600">{book.author.split(",")[0]}</span>
              </div>

              {/* 社交分享按钮 */}
              <div className="flex flex-col gap-2 mt-4">
                {[
                  { id: "share-fb", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", color: "bg-blue-600" },
                  { id: "share-tw", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", color: "bg-black" },
                  { id: "share-wa", icon: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z", color: "bg-green-500" },
                  { id: "share-tg", icon: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z", color: "bg-blue-400" },
                  { id: "share-li", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", color: "bg-blue-700" },
                  { id: "share-email", icon: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z", color: "bg-gray-500" },
                  { id: "share-link", icon: "M13.723 18.654l-3.61 3.609c-2.316 2.315-6.063 2.315-8.378 0-1.12-1.118-1.735-2.606-1.735-4.188 0-1.582.615-3.07 1.734-4.189l4.866-4.865c2.316-2.316 6.063-2.316 8.379 0 .389.389.719.82.984 1.286l-1.464 1.463c-.166-.35-.378-.674-.632-.926-1.535-1.536-4.026-1.536-5.562 0l-4.865 4.865c-.739.739-1.146 1.722-1.146 2.767 0 1.046.407 2.029 1.146 2.768 1.535 1.535 4.026 1.535 5.561 0l2.16-2.16c.834.192 1.693.261 2.542.207z", color: "bg-zlib-primary" },
                ].map((item) => (
                  <button
                    key={item.id}
                    data-action-id={`detail-${item.id}`}
                    className={`w-7 h-7 ${item.color} text-white rounded flex items-center justify-center hover:opacity-80`}
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={item.icon} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* 书籍信息 */}
            <div className="flex-1">
              <h1 className="text-2xl font-medium text-gray-800">{book.title}</h1>
              <Link
                href={`/search?author=${encodeURIComponent(book.author)}`}
                data-action-id="detail-author"
                className="text-zlib-primary hover:underline"
              >
                {book.author}
              </Link>

              {/* 评分和评论 */}
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-zlib-primary font-medium">{book.rating}</span>
                  <span className="text-gray-400">/ 5.0</span>
                </div>
                <Link
                  href="#comments"
                  data-action-id="detail-comments-link"
                  className="flex items-center gap-1 text-gray-500 hover:text-zlib-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {book.commentCount} comments
                </Link>
                <span className="flex items-center gap-1 text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  平装
                </span>
              </div>

              {/* 描述 */}
              <div className="mt-4 text-gray-600 text-sm leading-relaxed">
                <p className={showFullDescription ? "" : "line-clamp-4"}>
                  {book.description}
                </p>
                {book.description.length > 200 && (
                  <button
                    data-action-id="detail-show-more"
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="text-zlib-primary hover:underline mt-1"
                  >
                    {showFullDescription ? "收起" : "更多"} ↓
                  </button>
                )}
              </div>

              {/* Tags */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  data-action-id="detail-edit-tags"
                  className="flex items-center gap-1 text-gray-400 hover:text-zlib-primary text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Tags
                </button>
              </div>

              {/* 元数据表格 */}
              <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">种类:</span>
                  <Link
                    href={`/search?category=${encodeURIComponent(book.category)}`}
                    data-action-id="detail-category"
                    className="ml-2 text-zlib-primary hover:underline"
                  >
                    {book.category}
                  </Link>
                </div>
                <div>
                  <span className="text-gray-400">内容类型:</span>
                  <span className="ml-2 text-gray-700">书籍</span>
                </div>
                <div>
                  <span className="text-gray-400">出版社:</span>
                  <span className="ml-2 text-gray-700">{book.publisher || "未知"}</span>
                </div>
                <div>
                  <span className="text-gray-400">年:</span>
                  <span className="ml-2 text-gray-700">{book.year}</span>
                </div>
                <div>
                  <span className="text-gray-400">文件:</span>
                  <span className="ml-2 text-gray-700">{book.fileType}, {book.fileSize}</span>
                </div>
                <div>
                  <span className="text-gray-400">语言:</span>
                  <span className="ml-2 text-gray-700">{book.language}</span>
                </div>
                {book.isbn13 && (
                  <div>
                    <span className="text-gray-400">ISBN 13:</span>
                    <span className="ml-2 text-gray-700">{book.isbn13}</span>
                  </div>
                )}
                {book.isbn10 && (
                  <div>
                    <span className="text-gray-400">ISBN 10:</span>
                    <span className="ml-2 text-gray-700">{book.isbn10}</span>
                  </div>
                )}
                {book.series && (
                  <div className="col-span-2">
                    <span className="text-gray-400">系列:</span>
                    <span className="ml-2 text-gray-700">{book.series}</span>
                  </div>
                )}
                {book.ipfs && (
                  <div>
                    <span className="text-gray-400">IPFS:</span>
                    <Link href="#" data-action-id="detail-ipfs-cid" className="ml-2 text-zlib-primary hover:underline">
                      {book.ipfs.cid}
                    </Link>
                    <span className="text-gray-400">, </span>
                    <Link href="#" data-action-id="detail-ipfs-blake2b" className="text-zlib-primary hover:underline">
                      {book.ipfs.blake2b}
                    </Link>
                  </div>
                )}
              </div>

              {/* 操作按钮 */}
              <div className="mt-6">
                <BookActions book={book} />
              </div>
            </div>
          </div>
        </div>

        {/* 您可能会感兴趣 */}
        <section className="mt-8">
          <h2 className="text-zlib-primary text-lg font-medium mb-4">您可能会感兴趣</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
            {relatedBooks.map((relBook, index) => (
              <BookCard key={relBook.id} book={relBook} index={index} />
            ))}
          </div>
          <div className="text-center mt-4">
            <button
              data-action-id="related-load-more"
              className="text-zlib-primary hover:underline flex items-center gap-1 mx-auto"
            >
              加载更多
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </section>

        {/* 关键词 */}
        {book.tags.length > 0 && (
          <section className="mt-8">
            <h2 className="text-zlib-primary text-lg font-medium mb-4">关键词</h2>
            <div className="flex flex-wrap gap-2">
              {book.tags.map((tag, index) => (
                <Link
                  key={index}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  data-action-id={`keyword-${index}`}
                  className="text-zlib-primary hover:underline text-sm"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 关联书单 */}
        <section className="mt-8">
          <h2 className="text-zlib-primary text-lg font-medium mb-4">关联书单</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
            {bookLists.map((list, index) => (
              <Link
                key={list.id}
                href={`/booklist/${list.id}`}
                data-action-id={`booklist-${index}`}
                className="block"
              >
                <div
                  className={`aspect-[3/4] bg-gradient-to-br ${
                    gradientClasses[list.coverGradient] || gradientClasses[1]
                  } rounded-lg p-3 flex flex-col justify-between`}
                >
                  <span className="text-xs text-gray-700 font-medium line-clamp-3">
                    {list.title}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-600">{list.category}</span>
                    <div className="w-full h-1 bg-white/50 rounded mt-1">
                      <div className="h-full bg-white rounded" style={{ width: "60%" }} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 评论区 */}
        <section id="comments" className="mt-8">
          <h2 className="text-zlib-primary text-lg font-medium mb-4">评论 ({comments.length})</h2>
          
          {/* 评论列表 */}
          <div className="space-y-4">
            {comments.map((comment, index) => (
              <div key={comment.id} className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zlib-primary text-white flex items-center justify-center text-sm">
                    {comment.userName.charAt(0)}
                  </div>
                  <Link
                    href="#"
                    data-action-id={`comment-user-${index}`}
                    className="text-zlib-primary hover:underline font-medium"
                  >
                    {comment.userName}
                  </Link>
                  <span className="text-gray-400 text-sm">{comment.timeAgo}</span>
                </div>
                <p className="mt-2 text-gray-700">{comment.content}</p>
                <div className="flex items-center gap-4 mt-3">
                  <button
                    data-action-id={`comment-reply-${index}`}
                    className="text-gray-400 hover:text-zlib-primary flex items-center gap-1 text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </button>
                  <button
                    data-action-id={`comment-like-${index}`}
                    className="text-gray-400 hover:text-red-500 flex items-center gap-1 text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 写评论 */}
          <div className="mt-6 flex gap-4">
            <div className="flex-1 bg-white rounded-lg shadow-sm">
              <textarea
                data-action-id="comment-input"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="分享您对这本书的看法"
                className="w-full p-4 rounded-lg resize-none outline-none text-gray-700 placeholder-gray-400"
                rows={3}
              />
              <div className="flex justify-end p-2">
                <button
                  data-action-id="comment-submit"
                  className="text-zlib-primary hover:text-zlib-secondary"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="w-64 text-sm text-gray-500 hidden md:block">
              <p>You can write a book review and share your experiences. Other readers will always be interested in your opinion of the books you&apos;ve read. Whether you&apos;ve loved the book or not, if you give your honest and detailed thoughts then people will find new books that are right for them.</p>
            </div>
          </div>
        </section>
      </main>

      <ZlibFooter />
    </div>
  );
}

