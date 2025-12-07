"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Video,
  Sparkles,
  FolderOpen,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  Layers,
  Clock,
  DollarSign,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

const navigation = [
  {
    name: "대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "영상 생성",
    href: "/generate",
    icon: Sparkles,
  },
  {
    name: "내 영상",
    href: "/videos",
    icon: Video,
  },
  {
    name: "배치 작업",
    href: "/batch",
    icon: Layers,
  },
  {
    name: "콘텐츠 캘린더",
    href: "/calendar",
    icon: Calendar,
  },
  {
    name: "템플릿",
    href: "/templates",
    icon: FolderOpen,
  },
];

const analyticsNav = [
  {
    name: "분석 대시보드",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    name: "비용 분석",
    href: "/analytics/costs",
    icon: DollarSign,
  },
  {
    name: "콘텐츠 분석",
    href: "/analytics/content",
    icon: Clock,
  },
];

const settingsNav = [
  {
    name: "설정",
    href: "/settings",
    icon: Settings,
  },
  {
    name: "도움말",
    href: "/help",
    icon: HelpCircle,
  },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Mobile close button */}
      <div className="flex items-center justify-between p-4 lg:hidden">
        <span className="font-bold text-lg bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          AutoMotivator
        </span>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {/* Main navigation */}
        <div className="space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 dark:text-indigo-400"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5",
                  isActive(item.href)
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-gray-400"
                )}
              />
              {item.name}
            </Link>
          ))}
        </div>

        {/* Analytics section */}
        <div className="pt-6">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            분석
          </p>
          <div className="mt-2 space-y-1">
            {analyticsNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 dark:text-indigo-400"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5",
                    isActive(item.href)
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-gray-400"
                  )}
                />
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Settings section */}
        <div className="pt-6">
          <div className="space-y-1">
            {settingsNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-gradient-to-r from-indigo-500/10 to-purple-600/10 text-indigo-600 dark:text-indigo-400"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5",
                    isActive(item.href)
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-gray-400"
                  )}
                />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Usage stats */}
      <div className="border-t border-gray-200 p-4 dark:border-gray-800">
        <div className="rounded-lg bg-gradient-to-r from-indigo-500/10 to-purple-600/10 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              이번 달 사용량
            </span>
            <span className="text-xs text-gray-500">12/200</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
              style={{ width: "6%" }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            예상 비용: $1.20 / $10.00
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile sidebar overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 transform bg-white transition-transform duration-300 ease-in-out dark:bg-gray-950 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <SidebarContent />
      </aside>
    </>
  );
}
