"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import { Property } from "@/data/mockProperties";

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  default: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  wifi: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
      <path d="M5 12.55a11 11 0 0114 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  pool: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
      <path d="M2 20c2-1 4-1 6 0s4 1 6 0 4-1 6 0M2 16c2-1 4-1 6 0s4 1 6 0 4-1 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  food: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  spa: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function getAmenityIcon(amenity: string) {
  const lower = amenity.toLowerCase();
  if (lower.includes("wifi") || lower.includes("internet")) return AMENITY_ICONS.wifi;
  if (lower.includes("pool") || lower.includes("swimming") || lower.includes("pond")) return AMENITY_ICONS.pool;
  if (lower.includes("breakfast") || lower.includes("chef") || lower.includes("dining") || lower.includes("minibar") || lower.includes("espresso")) return AMENITY_ICONS.food;
  if (lower.includes("spa") || lower.includes("yoga") || lower.includes("bath") || lower.includes("wellness")) return AMENITY_ICONS.spa;
  return AMENITY_ICONS.default;
}

export default function PropertyDetailPage() {
  const params = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!params.id) return;
    fetch(`/api/properties/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProperty(data.data);
        } else {
          setError("Property not found.");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load property.");
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAF8]">
        <Navbar />
        <div className="pt-20">
          <div className="animate-pulse">
            <div className="h-[70vh] bg-[#F0EBE3]" />
            <div className="max-w-5xl mx-auto px-6 py-16 space-y-6">
              <div className="h-8 bg-[#E8E4DD] rounded w-3/4" />
              <div className="h-4 bg-[#E8E4DD] rounded w-1/2" />
              <div className="h-32 bg-[#E8E4DD] rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-[#FAFAF8]">
        <Navbar />
        <div className="pt-20 text-center py-40 px-6">
          <h1 className="font-['Cormorant_Garamond'] text-[40px] font-light text-[#1C1C1A] mb-4">
            Property Not Found
          </h1>
          <p className="text-[14px] text-[#7A7267] mb-8">{error || "This property doesn't exist."}</p>
          <Link
            href="/properties"
            className="inline-block text-[10px] tracking-[0.25em] uppercase px-8 py-3 border border-[#1C1C1A] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors duration-300"
          >
            View All Properties
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero ──────────────── */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center overflow-hidden">
        <Image
          src={property.images[activeImage]}
          alt={property.name}
          fill
          className="object-cover transition-all duration-700"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#1C1C1A]/50" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Tags */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-6"
            style={{ animation: "fadeSlideUp 0.9s 0.2s both" }}
          >
            {property.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-[9px] tracking-[0.25em] uppercase text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="font-['Cormorant_Garamond'] text-[48px] sm:text-[64px] lg:text-[80px] font-light text-white leading-[0.95] tracking-[0.06em] mb-5"
            style={{ animation: "fadeSlideUp 0.9s 0.4s both" }}
          >
            {property.name.toUpperCase()}
          </h1>

          {/* Location */}
          <div
            className="flex items-center justify-center gap-2 mb-8"
            style={{ animation: "fadeSlideUp 0.9s 0.5s both" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="text-[12px] tracking-[0.3em] uppercase text-white/70">
              {property.location}
            </span>
          </div>

          {/* CTA */}
          <button
            onClick={() => setShowBooking(true)}
            className="text-[10px] tracking-[0.3em] uppercase px-10 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 font-medium"
            style={{ animation: "fadeSlideUp 0.9s 0.7s both" }}
          >
            Pesan Sekarang
          </button>
        </div>

        {/* Image selector dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {property.images.map((_: string, idx: number) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === activeImage
                  ? "bg-[#B8975A] w-8"
                  : "bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`View image ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ──────────────── About / Description ──────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-4">
                The Residence
              </p>
              <h2 className="font-['Cormorant_Garamond'] text-[32px] lg:text-[40px] font-light text-[#1C1C1A] leading-tight tracking-[0.04em] mb-6">
                A PRIVATE{" "}
                <em className="italic text-[#B8975A]">HAVEN</em>
              </h2>
              <p className="text-[14px] text-[#7A7267] leading-[1.9] mb-6">
                {property.longDescription}
              </p>
              <p className="text-[14px] text-[#7A7267] leading-[1.9]">
                {property.shortDescription}
              </p>

              {/* Quick stats */}
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-[#E8E4DD]">
                {[
                  { value: property.bedrooms, label: "Bedrooms" },
                  { value: property.bathrooms, label: "Bathrooms" },
                  { value: property.maxGuests, label: "Max Guests" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-['Cormorant_Garamond'] text-[28px] text-[#1C1C1A] font-light">
                      {stat.value}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
                <div className="text-center ml-auto">
                  <div className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#B8975A">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-['Cormorant_Garamond'] text-[28px] text-[#1C1C1A] font-light">
                      {property.rating}
                    </span>
                  </div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] mt-1">
                    {property.reviewCount} Reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={property.images[1] || property.images[0]}
                alt={`${property.name} interior`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── Amenities ──────────────── */}
      <section className="bg-[#FAFAF8] py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] lg:text-[48px] font-light text-[#1C1C1A] leading-tight tracking-[0.06em]">
              AMENITIES &{" "}
              <em className="italic text-[#B8975A]">SERVICES</em>
            </h2>
            <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {property.amenities.map((amenity: string) => (
              <div
                key={amenity}
                className="flex flex-col items-center text-center p-6 bg-[#F5EFE6]/50 border border-[#E8E4DD]/60 hover:border-[#B8975A]/30 hover:shadow-[0_4px_20px_rgba(184,151,90,0.06)] transition-all duration-300"
              >
                <div className="mb-3">
                  {getAmenityIcon(amenity)}
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#1C1C1A] font-medium">
                  {amenity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── Gallery ──────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] lg:text-[48px] font-light text-[#1C1C1A] leading-tight tracking-[0.06em]">
              GALLERY
            </h2>
            <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {property.images.map((img: string, idx: number) => (
              <div
                key={idx}
                className={`relative overflow-hidden group cursor-pointer ${
                  idx === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
                onClick={() => setActiveImage(idx)}
              >
                <Image
                  src={img}
                  alt={`${property.name} gallery ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={idx === 0 ? "100vw" : "50vw"}
                />
                <div className="absolute inset-0 bg-[#1C1C1A]/0 group-hover:bg-[#1C1C1A]/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── Booking CTA ──────────────── */}
      <section className="bg-[#1C1C1A] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('${property.images[0]}')` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 lg:py-32 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-5">
            Penawaran Eksklusif
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[52px] font-light text-white leading-tight mb-4">
            Reserve Your{" "}
            <em className="italic text-[#C9B99A]">Experience</em>
          </h2>
          <div className="flex items-baseline justify-center gap-2 mb-8">
            <span className="text-[11px] tracking-[0.15em] uppercase text-white/30">From</span>
            <span className="font-['Cormorant_Garamond'] text-[48px] text-white font-light">
              ${property.price.toLocaleString()}
            </span>
            <span className="text-[13px] text-white/40">/ night</span>
          </div>
          <button
            onClick={() => setShowBooking(true)}
            className="inline-block text-[10px] tracking-[0.3em] uppercase px-12 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 font-medium"
          >
            Pesan Sekarang
          </button>
        </div>
      </section>

      <Footer />

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          property={property}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}
