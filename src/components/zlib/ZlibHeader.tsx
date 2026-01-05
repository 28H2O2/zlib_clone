/**
 * Z-Library 顶部导航栏组件
 * Input: showBackButton, backTitle, breadcrumbs (可选属性)
 * Output: 渲染顶部导航 UI
 * Pos: UI Layer - 全局导航组件
 */
"use client";

import { useState } from "react";
import Link from "next/link";

interface ZlibHeaderProps {
  showBackButton?: boolean;
  backTitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function ZlibHeader({ showBackButton, backTitle, breadcrumbs }: ZlibHeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* 左侧 - Logo 或返回按钮 */}
        <div className="flex items-center gap-4">
          <Link 
            href="/"
            data-action-id="header-logo"
            className="bg-zlib-primary text-white text-sm font-medium px-3 py-1.5 rounded hover:bg-zlib-secondary transition-colors"
          >
            Z-Library Home
          </Link>
          
          {showBackButton && (
            <button 
              data-action-id="header-back"
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-zlib-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">{backTitle}</span>
            </button>
          )}
        </div>

        {/* 中间 - 面包屑导航 */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="hidden md:flex items-center gap-2 text-sm text-gray-500">
            {breadcrumbs.map((crumb, index) => (
              <span key={index} className="flex items-center gap-2">
                {index > 0 && <span>/</span>}
                {crumb.href ? (
                  <Link 
                    href={crumb.href}
                    data-action-id={`breadcrumb-${index}`}
                    className="text-zlib-primary hover:underline"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-400 truncate max-w-[200px]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* 右侧 - 工具栏 */}
        <div className="flex items-center gap-3">
          {/* 捐赠链接 */}
          <Link 
            href="#"
            data-action-id="header-donate"
            className="text-zlib-primary text-sm hover:underline hidden sm:block"
          >
            捐款
          </Link>

          {/* 搜索图标 */}
          <Link 
            href="/"
            data-action-id="header-search-icon"
            className="p-2 text-gray-500 hover:text-zlib-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>

          {/* 主题切换按钮组 */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
            <button 
              data-action-id="header-theme-light"
              className="p-1.5 rounded-full bg-zlib-primary text-white"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            </button>
            <button 
              data-action-id="header-theme-dark"
              className="p-1.5 rounded-full text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            </button>
            <button 
              data-action-id="header-theme-system"
              className="p-1.5 rounded-full text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* 通知图标 */}
          <button 
            data-action-id="header-notifications"
            className="p-2 text-gray-500 hover:text-zlib-primary transition-colors relative"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              14
            </span>
          </button>

          {/* 用户头像 - 带下拉菜单 */}
          <div className="relative">
            <button 
              data-action-id="header-user-avatar"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-8 h-8 rounded-full bg-zlib-primary text-white flex items-center justify-center text-sm font-medium hover:bg-zlib-secondary transition-colors"
            >
              U
            </button>

            {/* 用户下拉菜单 */}
            {showUserMenu && (
              <>
                {/* 点击外部关闭 */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowUserMenu(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20">
                  {/* 用户信息 */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-medium text-gray-800">测试用户</p>
                    <p className="text-sm text-gray-500">user@example.com</p>
                  </div>
                  
                  {/* 菜单项 */}
                  <div className="py-1">
                    <Link
                      href="/library"
                      data-action-id="menu-my-library"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      我的图书馆
                    </Link>
                    
                    <Link
                      href="/library?tab=lists"
                      data-action-id="menu-my-lists"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      我的书单
                    </Link>
                    
                    <Link
                      href="/library?tab=reviews"
                      data-action-id="menu-my-reviews"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      我的评论
                    </Link>
                    
                    <Link
                      href="#"
                      data-action-id="menu-downloads"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      下载历史
                    </Link>
                  </div>
                  
                  {/* 分隔线 */}
                  <div className="border-t border-gray-100 my-1" />
                  
                  <div className="py-1">
                    <Link
                      href="#"
                      data-action-id="menu-settings"
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      设置
                    </Link>
                    
                    <button
                      data-action-id="menu-logout"
                      className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      退出登录
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 汉堡菜单 */}
          <button 
            data-action-id="header-menu"
            className="p-2 text-gray-500 hover:text-zlib-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
