import React from "react";
import { Outlet } from "react-router-dom";
import { BottomNavigation } from "./BottomNavigation";

export function Layout() {
  return (
    <div className="min-h-screen bg-[#1A202C]">
      {/* Page content */}
      <Outlet />
      {/* Persistent bottom navigation */}
      <BottomNavigation />
    </div>
  );
}
