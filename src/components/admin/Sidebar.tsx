"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavItems } from "./nav-items";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-graphite lg:flex lg:flex-col">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link href="/admin" className="font-display text-lg uppercase tracking-tight">
          Dojo<span className="text-red">Kibō</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {adminNavItems.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-red/15 text-red" : "text-gray hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="size-4" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
