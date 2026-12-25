"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, LogOut } from "lucide-react";
import { logoutAction } from "@/features/auth/actions";

export interface StudentHeaderUser {
  name: string;
  email?: string | null;
  registerNumber?: string | null;
  className?: string | null;
  boardName?: string | null;
  branchName?: string | null;
  adminName?: string | null;
}

export interface StudentHeaderProps {
  user?: StudentHeaderUser | null;
  className?: string;
}

export function StudentHeader({ user: initialUser, className = "" }: StudentHeaderProps) {
  const currentUser = initialUser ?? null;
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Handle Escape key to close modals/dropdowns
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsLogoutModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Format Class and Board display string (e.g. "12 CBSE")
  const rawClass = (currentUser?.className || "12").replace(/^class\s*/i, "").trim();
  const rawBoard = (currentUser?.boardName || "CBSE").trim();
  const classBoardDisplay = `${rawClass} ${rawBoard}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white border-b border-[#E5E5E5] shadow-xs ${className}`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left-most: EDUiDEAL Academy Logo */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 flex-shrink-0 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/eduideal-logo-BUtjWTvV.png"
              alt="EDUiDEAL Academy"
              className="h-8 sm:h-9 w-auto object-contain block group-hover:scale-102 transition-transform"
            />
          </Link>

          {/* Right-most: User Profile Trigger */}
          <div className="relative flex items-center" ref={dropdownRef}>
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 py-1.5 px-2 rounded-xl bg-transparent hover:bg-neutral-100/70 transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0222E]/20"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  {/* Student Name on Left (hidden on mobile) */}
                  <span className="hidden sm:inline font-bold text-sm sm:text-base text-black max-w-[150px] sm:max-w-[200px] truncate">
                    {currentUser.name}
                  </span>

                  {/* Solid Red Circular Avatar with White User Icon on Right */}
                  <div className="w-8 h-8 rounded-full bg-[#C0222E] flex items-center justify-center text-white shrink-0 shadow-xs">
                    <User className="w-4 h-4 text-white stroke-[2.2]" />
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-white border border-neutral-200 shadow-lg overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                    {/* Top Profile Header */}
                    <div className="flex items-center gap-3 p-4">
                      <div className="w-10 h-10 rounded-full bg-[#C0222E] flex items-center justify-center text-white text-xs font-bold tracking-wide shrink-0">
                        {currentUser.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-neutral-900 truncate leading-tight">
                          {currentUser.name}
                        </div>
                        <div className="text-xs text-neutral-500 truncate mt-0.5">
                          {currentUser.email || "student@eduideal.com"}
                        </div>
                      </div>
                    </div>

                    {/* Student Details */}
                    <div className="border-y border-neutral-100 px-4 py-2.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-4 py-0.5">
                        <span className="text-neutral-500">Reg. No.</span>
                        <span className="font-medium text-neutral-900 tabular-nums">
                          {currentUser.registerNumber || "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-0.5">
                        <span className="text-neutral-500">Class</span>
                        <span className="font-medium text-neutral-900">
                          {classBoardDisplay}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-0.5">
                        <span className="text-neutral-500">Branch</span>
                        <span className="font-medium text-neutral-900">
                          {currentUser.branchName || "Main"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-0.5">
                        <span className="text-neutral-500">Admin</span>
                        <span className="font-medium text-neutral-900">
                          {currentUser.adminName || "Admin"}
                        </span>
                      </div>
                    </div>

                    {/* Log out Action */}
                    <div className="p-3">
                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setIsLogoutModalOpen(true);
                        }}
                        className="w-full h-9 flex items-center justify-center gap-2 rounded-lg bg-[#C0222E] hover:bg-[#a61c27] text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log out</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#C0222E] hover:bg-[#A01A24] transition-colors shadow-xs cursor-pointer"
              >
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150"
          onClick={() => setIsLogoutModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[350px] rounded-2xl bg-white border border-neutral-200/90 p-5 sm:p-6 shadow-xl animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
          >
            {/* Header: Red Logout Icon + Title */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-center text-[#C0222E] shrink-0">
                <LogOut className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h3
                id="logout-dialog-title"
                className="font-bold text-lg sm:text-xl text-black tracking-tight"
              >
                Confirm Log Out
              </h3>
            </div>

            {/* Description Text */}
            <p className="text-xs sm:text-sm text-neutral-600 font-normal mt-3 leading-relaxed">
              Are you sure you want to log out of your session?
            </p>

            {/* Action Buttons: Cancel (Left) and Log out (Right) */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 font-semibold text-xs sm:text-sm text-black transition-colors cursor-pointer text-center"
              >
                Cancel
              </button>
              <form action={logoutAction} className="w-full">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#C0222E] hover:bg-[#A01A24] font-semibold text-xs sm:text-sm text-white transition-colors cursor-pointer text-center shadow-xs active:scale-98"
                >
                  Log out
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default StudentHeader;
