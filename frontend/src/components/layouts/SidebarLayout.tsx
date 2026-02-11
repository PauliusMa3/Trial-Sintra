import { ReactNode } from "react";

interface SidebarLayoutProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function SidebarLayout({ sidebar, children }: SidebarLayoutProps) {
  return (
    <main className="p-6 @[768px]:h-screen">
      <div className="flex flex-col @[768px]:flex-row @[768px]:gap-8 gap-6 max-w-6xl mx-auto @[768px]:h-full">
        <div className="@[768px]:w-[40%] @[768px]:overflow-y-auto @[768px]:p-2 shrink-0">
          {sidebar}
        </div>
        <div className="@[768px]:w-[60%] flex-1 min-w-0 @[768px]:p-2">
          {children}
        </div>
      </div>
    </main>
  );
}
