import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

export const BRANCH_CAMPUSES = [
  { city: "Perambur", address: "MPM Street", phone: "9884234949" },
  { city: "Kodungaiyur", address: "Near Pandiyan Theatre", phone: "9790924949" },
  { city: "Agaram Jn.", address: "Agaram Jn.", phone: "7845977500" },
];

interface FooterProps {
  id?: string;
  className?: string;
}

export function Footer({ id = "branches", className = "" }: FooterProps) {
  return (
    <footer id={id} className={`border-t border-[#E5E5E5] bg-white ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/eduideal-logo-BUtjWTvV.png"
                alt="EDUiDEAL Academy"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-[#555555] leading-relaxed max-w-sm">
              Explore interactive concepts, visual learning, formulas, notes,
              and practice questions designed for CBSE Class 12 students.
              Powered by EDUiDEAL Academy.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-xs font-heading text-black uppercase tracking-wider mb-4">
              Branch Campuses
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BRANCH_CAMPUSES.map((b) => (
                <div
                  key={b.city}
                  className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-black">
                    <MapPin className="w-3.5 h-3.5 text-[#C0222E]" />
                    <span>{b.city}</span>
                  </div>
                  <div className="text-[11px] text-[#555555] mt-1">
                    {b.address}
                  </div>
                  <div className="text-[11px] font-semibold text-[#C0222E] mt-1">
                    {b.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#555555]">
          <span>
            &copy; 2026 Eduideal Academy. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-[#C0222E] transition-colors">
              Portal Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
