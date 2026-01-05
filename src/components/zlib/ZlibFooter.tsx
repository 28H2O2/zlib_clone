"use client";

import Link from "next/link";

export default function ZlibFooter() {
  return (
    <footer className="bg-zlib-light border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 引用语 */}
        <div className="text-center mb-8">
          <p className="text-gray-500 italic text-sm">
            &ldquo;To build up a library is to create a life. It&apos;s never just a random collection of books.&rdquo;
          </p>
          <p className="text-gray-400 text-xs mt-1">— Carlos María Domínguez</p>
        </div>

        {/* 社交和应用链接 */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          {/* 官方途径 */}
          <Link 
            href="#"
            data-action-id="footer-twitter"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            官方途径
          </Link>

          <Link 
            href="#"
            data-action-id="footer-telegram"
            className="p-2 bg-white rounded-full border border-gray-200 text-gray-500 hover:border-zlib-primary hover:text-zlib-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </Link>

          <Link 
            href="#"
            data-action-id="footer-mastodon"
            className="p-2 bg-white rounded-full border border-gray-200 text-gray-500 hover:border-zlib-primary hover:text-zlib-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561v-5.79c0-1.22-.513-1.84-1.539-1.84-1.135 0-1.703.735-1.703 2.188v3.168h-2.545v-3.168c0-1.453-.568-2.188-1.703-2.188-1.026 0-1.54.62-1.54 1.84v5.79H5.378V8.95c0-1.22.311-2.188.934-2.904.643-.716 1.488-1.082 2.536-1.082 1.212 0 2.13.465 2.744 1.394l.591 1 .591-1c.614-.93 1.532-1.394 2.744-1.394 1.048 0 1.893.366 2.536 1.082.623.716.934 1.684.934 2.904v5.559z"/>
            </svg>
          </Link>

          {/* Desktop App */}
          <Link 
            href="#"
            data-action-id="footer-desktop-app"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary transition-colors text-sm"
          >
            <div className="flex gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
              </svg>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.504 0c-.155 0-.311.001-.465.003-.658.014-1.271.073-1.843.18-.575.108-1.106.27-1.585.485a6.697 6.697 0 0 0-1.364.766 6.73 6.73 0 0 0-1.118 1.037c-.334.375-.62.795-.852 1.254-.232.459-.412.96-.535 1.493-.123.533-.184 1.1-.182 1.692v11.18c-.002.592.059 1.159.182 1.692.123.533.303 1.034.535 1.493.232.459.518.879.852 1.254.334.375.715.712 1.118 1.037.403.325.857.582 1.364.766.479.215 1.01.377 1.585.485.572.107 1.185.166 1.843.18.154.002.31.003.465.003H24V0H12.504z"/>
              </svg>
            </div>
            Z-LIBRARY Desktop App
          </Link>

          {/* Tor version */}
          <Link 
            href="#"
            data-action-id="footer-tor"
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 text-gray-600 hover:border-zlib-primary hover:text-zlib-primary transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm0 3c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm0 2c2.761 0 5 2.239 5 5s-2.239 5-5 5-5-2.239-5-5 2.239-5 5-5zm0 2c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"/>
            </svg>
            Z-LIBRARY Tor version
          </Link>
        </div>

        {/* 链接区域 */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm">
          {/* Z-LIBRARY */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Z-LIBRARY</h4>
            <ul className="space-y-1">
              <li><Link href="#" data-action-id="footer-blog" className="text-zlib-primary hover:underline">博客</Link></li>
              <li><Link href="#" data-action-id="footer-z-access" className="text-zlib-primary hover:underline">Z-Access</Link></li>
              <li><Link href="#" data-action-id="footer-mission" className="text-zlib-primary hover:underline">我们的任务</Link></li>
              <li><Link href="#" data-action-id="footer-share-story" className="text-zlib-primary hover:underline">分享您的故事</Link></li>
              <li><Link href="#" data-action-id="footer-support-us" className="text-zlib-primary hover:underline">Support us</Link></li>
              <li><Link href="#" data-action-id="footer-institution-support" className="text-zlib-primary hover:underline">机构支持</Link></li>
              <li><Link href="#" data-action-id="footer-author-support" className="text-zlib-primary hover:underline">支持作者</Link></li>
            </ul>
          </div>

          {/* 帮助 */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">帮助</h4>
            <ul className="space-y-1">
              <li><Link href="#" data-action-id="footer-dmca" className="text-zlib-primary hover:underline">DMCA</Link></li>
              <li><Link href="#" data-action-id="footer-terms" className="text-zlib-primary hover:underline">Terms</Link></li>
              <li><Link href="#" data-action-id="footer-faq" className="text-zlib-primary hover:underline">FAQ</Link></li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-8 pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="text-zlib-primary font-bold">ℤ</span>
            <span>Z-Library Since 2009</span>
            <Link href="mailto:support-asia@z-lib.fm" data-action-id="footer-email" className="text-zlib-primary hover:underline">
              support-asia@z-lib.fm
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <button data-action-id="footer-language" className="flex items-center gap-1 text-gray-500 hover:text-zlib-primary">
              <span>文</span>
              <span>中文</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

