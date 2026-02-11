import { CopyButton } from "../CopyButton";

interface LinkedInPreviewProps {
  content: string;
}

export function LinkedInPreview({ content }: LinkedInPreviewProps) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg max-w-xl shadow-sm animate-fade-slide-in">
      <div className="p-4">
        <div className="flex items-start gap-2">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-gray-900 leading-tight">Your Business</div>
            <div className="text-xs text-gray-600 leading-tight mt-0.5">Business Owner | Entrepreneur</div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <span>2m</span>
              <span>•</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 1.75a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zM1 8a7 7 0 1114 0A7 7 0 011 8zm7.75-3.25v3.5L11 9.75l-.75.75-3-1.5V4.75h1.5z"/>
              </svg>
            </div>
          </div>
          <CopyButton content={content} className="hover:bg-gray-100 rounded p-1" />
        </div>

        <div className="mt-3 text-sm text-gray-900 leading-relaxed whitespace-pre-wrap">
          {content}
        </div>
      </div>

      <div className="px-4 pb-2">
        <div className="flex items-center justify-between text-xs text-gray-600 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-blue-500 border border-white flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0l2.5 5.086L16 5.93l-4 3.904.944 5.496L8 12.618l-4.944 2.712L4 9.834 0 5.93l5.5-.844L8 0z"/>
                </svg>
              </div>
              <div className="w-4 h-4 rounded-full bg-green-600 border border-white flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4 8a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7A.5.5 0 014 8z"/>
                </svg>
              </div>
              <div className="w-4 h-4 rounded-full bg-red-500 border border-white flex items-center justify-center">
                <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                </svg>
              </div>
            </div>
            <span>142</span>
          </div>
          <div className="flex items-center gap-3">
            <span>24 comments</span>
            <span>8 reposts</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-around px-2 pb-2">
        <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
          </svg>
          <span className="text-sm font-semibold">Like</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-sm font-semibold">Comment</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-sm font-semibold">Repost</span>
        </button>
      </div>
    </div>
  );
}
