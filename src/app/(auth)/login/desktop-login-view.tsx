"use client";

import React, { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { loginAction } from "@/features/auth/actions";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

interface DesktopLoginViewProps {
  next?: string;
}

export function DesktopLoginView({ next }: DesktopLoginViewProps) {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);
  const [clientNext, setClientNext] = useState<string | undefined>(next);

  useEffect(() => {
    if (!next && typeof window !== "undefined") {
      const param = new URLSearchParams(window.location.search).get("next");
      if (param) setClientNext(param);
    }
  }, [next]);

  return (
    <div
      className={`${inter.className} grid h-screen w-full grid-cols-2 overflow-hidden bg-white antialiased selection:bg-[#C0222E] selection:text-white`}
    >
      {/* Left Half: Subtle studio panel with logo, large mascot, and footer tagline */}
      <div className="relative flex h-full flex-col justify-between border-r border-neutral-200/80 bg-[#F7F7F9] p-8 xl:p-10">
        <div>
          <Link
            href="/"
            className="inline-block transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/eduideal-logo-BUtjWTvV.png"
              alt="EDUiDEAL Academy"
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/mascots/02-login-page.png?v=2"
            alt="Learnova Login Mascot"
            className="h-[62vh] max-h-[580px] w-auto object-contain mix-blend-multiply select-none"
          />
        </div>

        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span className="font-medium text-neutral-700">
            Learnova · Class 12 CBSE
          </span>
          <span>Interactive Lessons, 3D Models &amp; Practice</span>
        </div>
      </div>

      {/* Right Half: Clean Sign-In Panel */}
      <div className="relative flex h-full flex-col justify-between bg-white p-8 xl:p-10">
        <div className="flex justify-end">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[380px]">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Please enter your details to sign in.
          </p>

          {state?.error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              <span>⚠️</span>
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="mt-6 space-y-4">
            {clientNext && (
              <input type="hidden" name="next" value={clientNext} />
            )}

            <div>
              <label
                htmlFor="desktop-identifier"
                className="mb-1.5 block text-sm font-medium text-neutral-700"
              >
                Email or register number
              </label>
              <input
                id="desktop-identifier"
                name="identifier"
                type="text"
                required
                autoComplete="username"
                placeholder=""
                className="h-11 w-full rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/15 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="desktop-password"
                className="mb-1.5 block text-sm font-medium text-neutral-700"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="desktop-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder=""
                  className="h-11 w-full rounded-lg border border-neutral-300 bg-white pl-3.5 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/15 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 flex h-11 w-full items-center justify-center rounded-lg bg-[#C0222E] text-sm font-semibold text-white hover:bg-[#a61c27] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-neutral-500">
            Forgot password? Contact your branch admin.
          </p>
        </div>

        <div className="text-center text-xs text-neutral-400">
          EDUiDEAL Academy · Digitalized Learning World
        </div>
      </div>
    </div>
  );
}

export default DesktopLoginView;
