import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  hideNav?: boolean;
}

export function Layout({ children, title, hideNav }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      {title && (
        <header className="sticky top-0 z-40 shrink-0 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/90">
          <div className="page-shell py-4">
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {title}
            </h1>
          </div>
        </header>
      )}
      <main className={`flex-1 ${hideNav ? "pb-6" : "pb-24"}`}>{children}</main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
