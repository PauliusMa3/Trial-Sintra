export function InstagramSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg max-w-md animate-pulse">
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200" />
          <div>
            <div className="h-4 bg-gray-200 rounded w-24 mb-1" />
            <div className="h-3 bg-gray-200 rounded w-16" />
          </div>
        </div>
        <div className="w-6 h-6 bg-gray-200 rounded" />
      </div>

      <div className="bg-gray-200 aspect-square border-y border-gray-200" />

      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-4">
          <div className="w-7 h-7 bg-gray-200 rounded" />
          <div className="w-7 h-7 bg-gray-200 rounded" />
          <div className="w-7 h-7 bg-gray-200 rounded" />
        </div>
        <div className="w-6 h-6 bg-gray-200 rounded" />
      </div>

      <div className="px-3 pb-2">
        <div className="h-4 bg-gray-200 rounded w-20" />
      </div>

      <div className="px-3 pb-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-4/5" />
        <div className="h-3 bg-gray-200 rounded w-24 mt-2" />
      </div>
    </div>
  );
}
