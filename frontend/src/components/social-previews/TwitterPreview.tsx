import { CopyButton } from "../CopyButton";

interface TwitterPreviewProps {
  content: string;
}

export function TwitterPreview({ content }: TwitterPreviewProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 max-w-xl animate-fade-slide-in">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-bold text-[15px] text-gray-900">Your Business</span>
          </div>
          <div className="flex items-center gap-1 text-[15px] text-gray-500">
            <span>@yourbusiness</span>
            <span>·</span>
            <span>2m</span>
          </div>
        </div>
        <CopyButton content={content} className="hover:bg-blue-50 rounded-full p-2 -m-2" />
      </div>

      <div className="text-[15px] text-gray-900 leading-normal whitespace-pre-wrap mb-3">
        {content}
      </div>

      <div className="flex justify-between max-w-md pt-2">
        <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 group">
          <div className="group-hover:bg-blue-50 rounded-full p-2 -m-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <span className="text-xs">24</span>
        </button>

        <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 group">
          <div className="group-hover:bg-green-50 rounded-full p-2 -m-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <span className="text-xs">12</span>
        </button>

        <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 group">
          <div className="group-hover:bg-red-50 rounded-full p-2 -m-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="text-xs">89</span>
        </button>

        <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 group">
          <div className="group-hover:bg-blue-50 rounded-full p-2 -m-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}
