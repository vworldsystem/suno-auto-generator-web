"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/songs", label: "곡" },
  { href: "/generate", label: "음악 생성" },
  { href: "/batches", label: "배치" },
  { href: "/upload", label: "업로드" },
];

export default function TabsNav() {
  const pathname = usePathname();
  // 홈 페이지("/")는 "/generate"로 처리
  const currentPath = pathname === "/" ? "/generate" : pathname;

  return (
    <nav className="border-b border-border bg-card">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex gap-1">
          {navItems.map((item) => {
            const isActive = currentPath === item.href || (item.href === "/generate" && pathname === "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-colors hover:text-purple-600",
                  isActive
                    ? "text-purple-600 border-b-2 border-purple-600"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

