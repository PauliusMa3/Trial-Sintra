import { PLATFORM_ICONS, PLATFORM_LABELS, PLATFORMS, type Platform } from "../../constants/platforms";
import { cn } from "../../utils/cn";

export type TabId = "strategy" | Platform;

interface PlatformTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  hasPosts: boolean;
  isAnalyzing?: boolean;
  hasReport?: boolean;
}

export function PlatformTabs({
  activeTab,
  onTabChange,
  hasPosts,
  isAnalyzing = false,
  hasReport = false,
}: PlatformTabsProps) {
  return (
    <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-none">
      <button
        type="button"
        onClick={() => onTabChange("strategy")}
        className={cn(
          "relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap",
          activeTab === "strategy"
            ? "text-blue-600 border-b-2 border-blue-600 -mb-px"
            : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
        )}
      >
        <span>⚡</span>
        <span>Strategy</span>
        {(isAnalyzing || hasReport) && (
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              isAnalyzing ? "bg-blue-500 animate-pulse" : activeTab === "strategy" ? "bg-blue-600" : "bg-green-500"
            )}
          />
        )}
      </button>
      {PLATFORMS.map((platform) => {
        const isActive = activeTab === platform;
        return (
          <button
            key={platform}
            type="button"
            onClick={() => onTabChange(platform)}
            className={cn(
              "relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap",
              isActive
                ? "text-blue-600 border-b-2 border-blue-600 -mb-px"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            )}
          >
            <span>{PLATFORM_ICONS[platform]}</span>
            <span>{PLATFORM_LABELS[platform]}</span>
            {hasPosts && (
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  isActive ? "bg-blue-600" : "bg-green-500"
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
