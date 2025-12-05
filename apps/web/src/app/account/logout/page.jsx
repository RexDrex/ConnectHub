"use client";

import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    // Clear user from localStorage
    localStorage.removeItem("user");

    // Redirect to home
    window.location.href = "/";
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#2F7BFF] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-[#8FA1D4]">Signing out...</p>
      </div>
    </div>
  );
}
