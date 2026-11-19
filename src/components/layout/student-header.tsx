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
  const [currentUser, setCurrentUser] = useState<StudentHeaderUser | null>(
    initialUser || null
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // If user prop was not provided, attempt to fetch current user session
  useEffect(() => {
    if (initialUser) {
      setCurrentUser(initialUser);
      return;
    }

    let isMounted = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.user) {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {
        // Silently ignore if unauthenticated
      });

    return () => {
      isMounted = false;
    };
  }, [initialUser]);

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
                  {/* Student Name on Left */}
                  <span className="font-bold text-sm sm:text-base text-black max-w-[150px] sm:max-w-[200px] truncate">
                    {currentUser.name}
                  </span>

                  {/* Solid Red Circular Avatar with White User Icon on Right */}
                  <div className="w-8 h-8 rounded-full bg-[#C0222E] flex items-center justify-center text-white shrink-0 shadow-xs">
                    <User className="w-4 h-4 text-white stroke-[2.2]" />
                  </div>
                </button>

                {/* Dropdown Menu (Exact match to uploaded design) */}
                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-3xl bg-white border border-neutral-200/90 shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-6 z-50 animate-in fade-in zoom-in-95 duration-150">
                    {/* Top Profile Header: Red Avatar + Student Name + Email */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-full bg-[#C0222E] flex items-center justify-center text-white shrink-0 shadow-xs">
                        <User className="w-7 h-7 text-white stroke-[2.2]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-lg text-black truncate leading-tight">
                          {currentUser.name}
                        </div>
                        <div className="text-xs text-neutral-500 truncate mt-1">
                          {currentUser.email || "student@eduideal.com"}
                        </div>
                      </div>
                    </div>

                    {/* Dark Divider Line */}
                    <div className="my-4 border-t border-black" />

                    {/* Information Rows */}
                    <div className="space-y-3 text-sm">
                      {/* Row 1: Reg. No. */}
                      <div>
                        <span className="font-bold text-black">Reg. No. : </span>
                        <span className="text-black font-normal">
                          {currentUser.registerNumber || "—"}
                        </span>
                      </div>

                      {/* Row 2: Class */}
                      <div>
                        <span className="font-bold text-black">Class : </span>
                        <span className="text-black font-normal">
                          {classBoardDisplay}
                        </span>
                      </div>

                      {/* Row 3: Branch */}
                      <div>
                        <span className="font-bold text-black">Branch : </span>
                        <span className="text-black font-normal">
                          {currentUser.branchName || "Main"}
                        </span>
                      </div>

                      {/* Row 4: Admin */}
                      <div>
                        <span className="font-bold text-black">Admin : </span>
                        <span className="text-black font-normal">
                          {currentUser.adminName || "Admin"}
                        </span>
                      </div>
                    </div>

                    {/* Solid Red Log out Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      className="w-full mt-5 py-3.5 px-4 rounded-2xl bg-[#C0222E] hover:bg-[#A01A24] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm active:scale-98"
                    >
                      <LogOut className="w-4 h-4 text-white stroke-[2.5]" />
                      <span>Log out</span>
                    </button>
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
            className="relative w-full max-w-[420px] rounded-3xl bg-white border border-neutral-200/80 p-8 shadow-2xl animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
          >
            {/* Header: Red Logout Icon + Title */}
            <div className="flex items-center gap-3">
              <LogOut className="w-7 h-7 text-[#C0222E] stroke-[2.5] shrink-0" />
              <h3
                id="logout-dialog-title"
                className="font-extrabold text-2xl text-black tracking-tight"
              >
                Confirm Log Out
              </h3>
            </div>

            {/* Description Text */}
            <p className="text-base text-black font-normal mt-4 leading-relaxed">
              Are you sure, do you want to
              <br />
              logout?
            </p>

            {/* Action Buttons: Cancel (Left) and Log out (Right) */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(false)}
                className="w-full py-3.5 px-5 rounded-2xl border border-neutral-300 bg-white hover:bg-neutral-50 font-bold text-base text-black transition-colors cursor-pointer text-center"
              >
                Cancel
              </button>
              <form action={logoutAction} className="w-full">
                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#C0222E] hover:bg-[#A01A24] font-bold text-base text-white transition-colors cursor-pointer text-center shadow-xs active:scale-98"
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
