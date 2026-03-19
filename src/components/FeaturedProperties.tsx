"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/data/mockProperties";

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/properties?featured=true")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const total = properties.length;
  const current = properties[currentIndex];

  const prev = () => setCurrentIndex((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setCurrentIndex((i) => (i === total - 1 ? 0 : i + 1));

  if (loading) {
    return (
      <section className="bg-[#1C1C1A] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="animate-pulse">
            <div className="h-8 bg-white/10 rounded w-48 mx-auto mb-12" />
            <div className="aspect-[16/9] max-w-4xl mx-auto bg-white/5 rounded-xl" />
          </div>
        </div>
      </section>
    );
  }

  if (!current) return null;

  return (
    <section className="bg-[#1C1C1A] py-20 lg:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B8975A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-4">
            Curating Collection
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[52px] font-light text-white leading-tight">
            Penawaran{" "}
            <em className="italic text-[#C9B99A]">Eksklusif</em>
          </h2>
          <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6" />
        </div>

        {/* Property Showcase */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-xl border border-white/10">
            {/* Image */}
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <Image
                src={current.images[0]}
                alt={current.name}
                fill
                className="object-cover transition-all duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Featured badge */}
              <div className="absolute top-4 left-4 bg-[#B8975A] px-3 py-1.5">
                <span className="text-[9px] tracking-[0.3em] uppercase text-white font-medium">
                  Featured
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="bg-[#242422] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-3">
                  {current.location}
                </p>
                <h3 className="font-['Cormorant_Garamond'] text-[28px] lg:text-[32px] font-light text-white leading-tight mb-4">
                  {current.name}
                </h3>
                <p className="text-[13px] text-white/50 leading-relaxed mb-6">
                  {current.shortDescription}
                </p>

                {/* Amenity icons */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-[11px] text-white/40">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <path d="M20 7v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M2 11h20" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    {current.bedrooms} BR
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-white/40">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    {current.bathrooms} BA
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-white/40">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    Up to {current.maxGuests}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-8">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#B8975A">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-[13px] text-white/70">{current.rating}</span>
                  <span className="text-[11px] text-white/30">({current.reviewCount} reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-white/30">From</span>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="font-['Cormorant_Garamond'] text-[36px] text-white font-light">
                      ${current.price.toLocaleString()}
                    </span>
                    <span className="text-[12px] text-white/40">/ night</span>
                  </div>
                </div>
              </div>

              <Link
                href={`/properties/${current.id}`}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white text-[10px] tracking-[0.28em] uppercase font-medium hover:bg-white hover:text-[#1C1C1A] transition-all duration-300"
              >
                View Property
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:border-[#B8975A] transition-all duration-300"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="text-[13px] text-white/50 tracking-widest font-light">
              {currentIndex + 1} / {total}
            </span>
            <button
              onClick={next}
              className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:border-[#B8975A] transition-all duration-300"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
