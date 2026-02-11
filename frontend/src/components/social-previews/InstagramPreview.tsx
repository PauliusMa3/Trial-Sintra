import { CopyButton } from "../CopyButton";

interface InstagramPreviewProps {
  content: string;
}

export function InstagramPreview({ content }: InstagramPreviewProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg max-w-md animate-fade-slide-in">
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
            <div className="w-10 h-10 rounded-full bg-white p-[2px]">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <div className="font-semibold text-sm text-gray-900">yourbusiness</div>
            <div className="text-xs text-gray-500">Sponsored</div>
          </div>
        </div>
        <CopyButton content={content} />
      </div>

      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 aspect-square flex items-center justify-center border-y border-gray-200">
        <svg className="w-24 h-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>

      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-4">
          <button className="hover:text-gray-600 transition-colors">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <button className="hover:text-gray-600 transition-colors">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
          <button className="hover:text-gray-600 transition-colors">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <button className="hover:text-gray-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>

      <div className="px-3 pb-2">
        <div className="font-semibold text-sm text-gray-900">247 likes</div>
      </div>

      <div className="px-3 pb-3">
        <div className="text-sm">
          <span className="font-semibold text-gray-900 mr-2">yourbusiness</span>
          <span className="text-gray-900 whitespace-pre-wrap">{content}</span>
        </div>
        <div className="text-sm text-gray-500 mt-1">2 minutes ago</div>
      </div>
    </div>
  );
}
