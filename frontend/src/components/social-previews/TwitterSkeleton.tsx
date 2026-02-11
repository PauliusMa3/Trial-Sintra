export function TwitterSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 max-w-xl animate-pulse">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="h-4 bg-gray-200 rounded w-32 mb-2" />
          <div className="h-3 bg-gray-200 rounded w-24" />
        </div>
        <div className="w-5 h-5 bg-gray-200 rounded-full" />
      </div>

      <div className="space-y-2 mb-3">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
        <div className="h-4 bg-gray-200 rounded w-4/5" />
      </div>

      <div className="flex justify-between max-w-md pt-2">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
          <div className="w-6 h-3 bg-gray-200 rounded" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
          <div className="w-6 h-3 bg-gray-200 rounded" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
          <div className="w-6 h-3 bg-gray-200 rounded" />
        </div>
        <div className="w-5 h-5 bg-gray-200 rounded-full" />
      </div>
    </div>
  );
}
