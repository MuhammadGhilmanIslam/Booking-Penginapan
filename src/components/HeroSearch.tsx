"use client";

import { useState, useEffect } from "react";
import { Property } from "@/data/mockProperties";
import Link from "next/link";

export default function HeroSearch() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data.data || []))
      .catch(() => {});
  }, []);

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div
      className="relative w-full max-w-4xl mx-auto"
      style={{ animation: "fadeSlideUp 0.9s 0.8s both" }}
    >
      <div className="bg-[#1C1C1A]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex flex-col sm:flex-row items-stretch gap-2">
        {/* Destination */}
        <div className="relative flex-1 min-w-0">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full flex items-center gap-3 px-5 py-4 rounded-xl hover:bg-white/5 transition-colors duration-200 text-left"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#B8975A] shrink-0">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#B8975A] font-medium">
                Destination
              </p>
              <p className="text-[13px] text-white/80 mt-0.5">
                {selectedProperty
                  ? properties.find((p) => p.id === selectedProperty)?.name || "Pilih Properti"
                  : "Pilih Properti"}
              </p>
            </div>
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1C1C1A] border border-white/10 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto">
              {properties.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedProperty(p.id);
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-5 py-3 hover:bg-white/5 transition-colors duration-200 border-b border-white/5 last:border-0"
                >
                  <p className="text-[12px] text-white/90">{p.name}</p>
                  <p className="text-[10px] text-[#B8975A]">{p.location}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="hidden sm:block w-px bg-white/10 my-2" />

        {/* Dates */}
        <div className="flex items-center gap-3 px-5 py-4 rounded-xl hover:bg-white/5 transition-colors duration-200 flex-1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#B8975A] shrink-0">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#B8975A] font-medium">
              Tanggal Menginap
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <input
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-transparent text-[13px] text-white/80 border-none outline-none w-[110px] [color-scheme:dark]"
                placeholder="Check-in"
              />
              <span className="text-white/30 text-[12px]">–</span>
              <input
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-transparent text-[13px] text-white/80 border-none outline-none w-[110px] [color-scheme:dark]"
                placeholder="Check-out"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/properties"
          className="flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white text-[10px] tracking-[0.3em] uppercase font-medium rounded-xl hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 whitespace-nowrap"
        >
          Pesan Sekarang
        </Link>
      </div>
    </div>
  );
}
