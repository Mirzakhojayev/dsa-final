"use client";

import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ChevronDown, LogOut, User} from "lucide-react";
import {useAuthStore} from "@/store/useAuthStore";

// Right side of the Navbar: "Kirish" for guests, name + dropdown for logged-in users.
const UserMenu = () => {
  const {user, hydrated, logout} = useAuthStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Saved login not read yet: keep the space so the Navbar doesn't jump.
  if (!hydrated) {
    return <div className='h-8 w-24' />;
  }

  if (!user) {
    // Come back to this page after logging in (not to the auth pages themselves).
    const isAuthPage = pathname === "/login" || pathname === "/signup";
    const href =
      isAuthPage || pathname === "/" ? "/login" : `/login?next=${encodeURIComponent(pathname)}`;
    return (
      <Link
        href={href}
        className='flex items-center justify-center px-4 py-1 text-black bg-gray-100 rounded h-8 w-24 hover:opacity-70'>
        Kirish
      </Link>
    );
  }

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();

  return (
    <div
      ref={menuRef}
      className='relative'>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup='menu'
        aria-expanded={open}
        className='flex items-center gap-2 h-8 pl-1 pr-2 rounded-full cursor-pointer hover:bg-white/10'>
        <span className='flex items-center justify-center h-7 w-7 rounded-full bg-gray-100 text-black text-xs font-bold'>
          {initials}
        </span>
        <span className='text-sm font-medium'>{user.firstName}</span>
        <ChevronDown size={16} className='text-[#888888]' />
      </button>

      {open && (
        <div
          role='menu'
          className='absolute right-0 z-50 mt-2 w-60 rounded-xl border border-[#2A2A2A] bg-[#141414] p-2 shadow-xl'>
          <div className='px-3 py-2 border-b border-[#2A2A2A] mb-1'>
            <p className='font-semibold'>
              {user.firstName} {user.lastName}
            </p>
            <p className='text-xs text-[#888888] truncate'>{user.email}</p>
            {user.role === "admin" && (
              <span className='inline-block mt-2 rounded-full bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300'>
                Admin
              </span>
            )}
          </div>
          <Link
            role='menuitem'
            href='/profile'
            onClick={() => setOpen(false)}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/5 ${
              pathname === "/profile" ? "text-white bg-white/5" : "text-[#d0d0d0]"
            }`}>
            <User size={16} />
            Profil
          </Link>
          <button
            role='menuitem'
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 cursor-pointer hover:bg-white/5'>
            <LogOut size={16} />
            Chiqish
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
