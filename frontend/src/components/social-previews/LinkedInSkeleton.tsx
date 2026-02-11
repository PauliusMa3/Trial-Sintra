export function LinkedInSkeleton() {
  return (
    <div className="bg-white border border-gray-300 rounded-lg max-w-xl shadow-sm animate-pulse">
      <div className="p-4">
        <div className="flex items-start gap-2">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
            <div className="h-3 bg-gray-200 rounded w-40 mb-1" />
            <div className="h-3 bg-gray-200 rounded w-16" />
          </div>
          <div className="w-5 h-5 bg-gray-200 rounded" />
        </div>

        <div className="mt-3 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-11/12" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
      </div>

      <div className="px-4 pb-2">
        <div className="flex items-center justify-between pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-gray-200" />
              <div className="w-4 h-4 rounded-full bg-gray-200" />
              <div className="w-4 h-4 rounded-full bg-gray-200" />
            </div>
            <div className="h-3 bg-gray-200 rounded w-8" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-3 bg-gray-200 rounded w-20" />
            <div className="h-3 bg-gray-200 rounded w-16" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-around px-2 pb-2">
        <div className="h-8 bg-gray-200 rounded w-20" />
        <div className="h-8 bg-gray-200 rounded w-24" />
        <div className="h-8 bg-gray-200 rounded w-20" />
        <div className="h-8 bg-gray-200 rounded w-16" />
      </div>
    </div>
  );
}
