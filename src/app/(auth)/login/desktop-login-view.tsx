"use client";

import React, { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Eye, EyeOff } from "lucide-react";
import { loginAction } from "@/features/auth/actions";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

/**
 * Reference is 628 x 449. 1u = min(100vw / 628, 100vh / 449), so sizes scale
 * uniformly. Layout is a real 62% / 38% split; the logo, form and
 * illustration are positioned relative to the panels, not a fixed stage.
 */
const u = (n: number) => `calc(var(--u) * ${n})`;

const fontStyle: React.CSSProperties = {
  fontFamily: inter.style.fontFamily,
};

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

  const inputStyle: React.CSSProperties = {
    ...fontStyle,
    height: u(24),
    paddingLeft: u(6),
    paddingRight: u(6),
    fontSize: u(8),
    borderRadius: u(4.4),
  };

  const labelStyle: React.CSSProperties = {
    ...fontStyle,
    fontSize: u(8),
    lineHeight: u(11),
  };

  const rootStyle = {
    ...fontStyle,
    "--u": "min(calc(100vw / 628), calc(100vh / 449))",
  } as React.CSSProperties;

  return (
    <div
      className={`${inter.className} h-screen w-full overflow-hidden flex bg-white antialiased selection:bg-[#B83E3B] selection:text-white`}
      style={rootStyle}
    >
      {/* Left Section (62%) */}
      <div className="w-[62%] h-full relative bg-white overflow-hidden">
        {/* Illustration strip: attached to the red panel's edge and clipped there */}
        <div
          className="absolute right-0 overflow-hidden pointer-events-none select-none z-0"
          style={{
            width: u(104),
            height: u(305),
            top: `calc(50% - ${u(159.5)})`,
          }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/login-study-illustration.png"
            alt=""
            className="absolute max-w-none"
            style={{
              width: u(305),
              left: u(67.5),
              top: "50%",
              transform: "translate(-50%, -50%) rotate(-90deg)",
              opacity: 0.45,
            }}
          />
        </div>

        {/* Top-left logo */}
        <div className="absolute z-10" style={{ top: u(22), left: u(28) }}>
          <Link href="/" className="inline-block transition-opacity hover:opacity-95">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/eduideal-logo-BUtjWTvV.png"
              alt="EDUiDEAL Academy"
              className="w-auto object-contain"
              style={{ height: u(30) }}
            />
          </Link>
        </div>

        {/* Login form: centered at 41.1% of the white panel (reference) */}
        <div
          className="absolute z-10"
          style={{
            left: "41.1%",
            top: `calc(50% + ${u(9.5)})`,
            width: u(182),
            transform: "translate(-50%, -50%)",
          }}
        >
          <h1
            className="font-bold text-black"
            style={{
              ...fontStyle,
              fontSize: u(21.5),
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              marginBottom: u(5.5),
            }}
          >
            Welcome back
          </h1>
          <p
            className="font-normal text-[#4B5563]"
            style={{
              ...fontStyle,
              fontSize: u(8),
              lineHeight: u(11),
              marginBottom: u(13.3),
            }}
          >
            Please enter your details
          </p>

          {state?.error && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-rose-200 bg-rose-50 font-medium text-rose-700"
              style={{
                ...fontStyle,
                fontSize: u(7),
                padding: `${u(3)} ${u(5)}`,
                borderRadius: u(4.4),
                marginBottom: u(8),
              }}
            >
              <span>⚠️</span>
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction}>
            {clientNext && <input type="hidden" name="next" value={clientNext} />}

            <label
              htmlFor="desktop-identifier"
              className="block font-normal text-[#222222]"
              style={{ ...labelStyle, marginBottom: u(5.5) }}
            >
              Email or register number :
            </label>
            <input
              id="desktop-identifier"
              name="identifier"
              type="text"
              required
              autoComplete="username"
              className="w-full bg-white border border-[#D1D5DB] text-black focus:outline-none focus:border-[#B83E3B] focus:ring-1 focus:ring-[#B83E3B] transition-colors"
              style={inputStyle}
            />

            <label
              htmlFor="desktop-password"
              className="block font-normal text-[#222222]"
              style={{ ...labelStyle, marginTop: u(6.7), marginBottom: u(5.5) }}
            >
              Password :
            </label>
            <div className="relative">
              <input
                id="desktop-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                className="w-full bg-white border border-[#D1D5DB] text-black focus:outline-none focus:border-[#B83E3B] focus:ring-1 focus:ring-[#B83E3B] transition-colors"
                style={{ ...inputStyle, paddingRight: u(20) }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer text-[#6B7280] hover:text-[#222222] transition-colors"
                style={{ right: u(6) }}
              >
                {showPassword ? (
                  <EyeOff style={{ width: u(9), height: u(9) }} />
                ) : (
                  <Eye style={{ width: u(9), height: u(9) }} />
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-[#B83E3B] hover:bg-[#A33431] text-white font-semibold transition-colors cursor-pointer flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                ...fontStyle,
                height: u(23.5),
                marginTop: u(22),
                fontSize: u(8),
                borderRadius: u(4.4),
              }}
            >
              {isPending ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p
            className="font-normal text-[#222222]"
            style={{
              ...fontStyle,
              fontSize: u(8.3),
              lineHeight: u(11),
              marginTop: u(14.5),
            }}
          >
            Forgot password? contact you branch admin
          </p>
        </div>
      </div>

      {/* Right Section (38%) with doodle pattern */}
      <div className="w-[38%] h-full relative overflow-hidden bg-[#B83437] z-20">
        <div
          className="absolute inset-0 bg-repeat pointer-events-none select-none"
          style={{
            backgroundImage: "url('/assets/login-doodle-pattern-alpha.png')",
            backgroundSize: `${u(200)} ${u(200)}`,
            filter: "brightness(0)",
            opacity: 0.2,
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default DesktopLoginView;