"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/admin", exact: true },
    { name: "Bookings", href: "/admin/bookings", exact: false },
    { name: "Properties", href: "/admin/properties", exact: false },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/admin/login";
    } catch {
      alert("Error logging out");
    }
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex text-[#1C1C1A]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1C1C1A] text-white flex flex-col shrink-0">
        <div className="p-8 border-b border-white/10">
          <Link href="/admin" className="block text-center mb-1 hover:text-[#B8975A] transition-colors">
            <h1 className="font-['Cormorant_Garamond'] text-2xl tracking-widest uppercase">
              Aravela
            </h1>
          </Link>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] text-center">
            Admin Portal
          </p>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {navigation.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-3 rounded text-[11px] tracking-[0.2em] uppercase transition-all duration-200 ${
                  isActive
                    ? "bg-[#B8975A] text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 flex flex-col gap-2">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-full px-4 py-3 text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] hover:text-white hover:bg-white/5 transition-all duration-200 rounded text-left"
          >
            Logout
          </button>
          <Link
            href="/"
            className="flex items-center justify-center w-full px-4 py-3 text-[10px] tracking-[0.2em] uppercase text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 rounded"
          >
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Topbar placeholder if needed */}
        <header className="h-20 border-b border-[#E8E4DD] bg-white flex items-center justify-between px-8 shrink-0">
          <h2 className="font-['Cormorant_Garamond'] text-xl text-[#1C1C1A]">
            Overview
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-[12px] text-[#7A7267]">Admin User</span>
            <div className="w-8 h-8 rounded-full bg-[#1C1C1A] text-white flex items-center justify-center text-[10px]">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
