// src/components/layout/Navbar.tsx
"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { getInitialsAvatar } from "@/utils/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LogOut, Shield } from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuthStore();
  const { initials, color } = getInitialsAvatar(user?.fullName || "Guest");

  return (
    <nav className="border-b px-6 py-3 flex justify-between items-center bg-card">
      <div className="flex items-center gap-2 font-bold text-xl">
        <Shield className="w-6 h-6 text-primary" />
        <span>GuardID</span>
      </div>
      
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white cursor-pointer hover:opacity-80 transition-opacity font-medium`}>
              {initials}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="text-destructive cursor-pointer" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}