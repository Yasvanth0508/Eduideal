import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { LoginForm } from "./login-form";
import { DesktopLoginView } from "./desktop-login-view";

export const metadata: Metadata = {
  title: "Sign In | Learnova — EDUiDEAL Academy",
  description:
    "Sign in with your register number or administrator email to access personalized learning.",
};

export default function LoginPage() {
  return (
    <>
      {/* Mobile view (< lg): preserved exactly as it currently is */}
      <div className="flex min-h-screen flex-col bg-neutral-100 font-sans text-neutral-900 antialiased selection:bg-[var(--brand)] selection:text-white lg:hidden">
        {/* Header */}
        <header className="bg-white">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/next-img-element */}
              <img
                src="/assets/eduideal-logo-BUtjWTvV.png"
                alt="EDUiDEAL Academy Logo"
                className="block h-8 w-auto object-contain sm:h-9"
              />
            </Link>

            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Overview</span>
            </Link>
          </div>
        </header>

        {/* Main Login Card */}
        <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-8">
          <div className="w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/mascots/02-login-page.png?v=2"
              alt="Learnova Login Mascot"
              className="mx-auto mb-4 h-24 w-24 object-contain select-none"
            />
            <LoginForm />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Laptop / Desktop view (>= lg): exact replica of reference image */}
      <div className="hidden lg:block h-screen w-full overflow-hidden">
        <DesktopLoginView />
      </div>
    </>
  );
}
