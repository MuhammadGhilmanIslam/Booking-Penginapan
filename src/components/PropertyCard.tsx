"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/data/mockProperties";

interface PropertyCardProps {
  property: Property;
  onBook: (property: Property) => void;
  index: number;
}

export default function PropertyCard({ property, onBook, index }: PropertyCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group bg-white flex flex-col overflow-hidden"
      style={{
        animationDelay: `${index * 0.1}s`,
        animation: "cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) both",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Clickable Image → Detail page */}
      <Link href={`/properties/${property.id}`} className="block relative w-full aspect-[4/3] overflow-hidden bg-[#F0EBE3]">
        <Image
          src={property.images[0]}
          alt={property.name}
          fill
          className={`object-cover transition-all duration-700 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } ${hovered ? "scale-105" : "scale-100"}`}
          onLoad={() => setImageLoaded(true)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#F0EBE3] to-[#E8E0D3] animate-pulse" />
        )}

        {/* Featured badge */}
        {property.featured && (
          <div className="absolute top-4 left-4 bg-[#1C1C1A]/80 backdrop-blur-sm px-3 py-1.5">
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#B8975A] font-medium">
              Featured
            </span>
          </div>
        )}

        {/* View detail overlay on hover */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-[#1C1C1A]/30 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white font-medium px-6 py-3 border border-white/50 backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-colors">
            View Details
          </span>
        </div>

        {/* Tags overlay on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 flex flex-wrap gap-1.5 p-4 bg-gradient-to-t from-[#1C1C1A]/60 to-transparent transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          {property.tags.map((tag: string) => (
            <span
              key={tag}
              className="text-[9px] tracking-[0.2em] uppercase text-white/90 bg-white/10 backdrop-blur-sm px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-6 border border-t-0 border-[#E8E4DD]">
        {/* Location */}
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#B8975A] font-medium mb-2">
          {property.location}
        </p>

        {/* Name — also clickable */}
        <Link href={`/properties/${property.id}`}>
          <h3 className="font-['Cormorant_Garamond'] text-[22px] font-light text-[#1C1C1A] leading-tight mb-3 group-hover:text-[#B8975A] transition-colors duration-300 cursor-pointer">
            {property.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-[13px] text-[#7A7267] leading-relaxed mb-5 line-clamp-2 flex-1">
          {property.shortDescription}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 mb-5 pb-5 border-b border-[#E8E4DD]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#7A7267]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-[#B8B0A6]">
              <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {property.bedrooms} BR
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#7A7267]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-[#B8B0A6]">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {property.bathrooms} BA
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#7A7267]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-[#B8B0A6]">
              <path d="M16 11c0 2.761-2.239 5-5 5s-5-2.239-5-5 2.239-5 5-5 5 2.239 5 5z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Up to {property.maxGuests}
          </div>
          <div className="ml-auto flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#B8975A" className="text-[#B8975A]">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-[11px] text-[#7A7267]">{property.rating}</span>
            <span className="text-[10px] text-[#B8B0A6]">({property.reviewCount})</span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#B8B0A6]">From</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="font-['Cormorant_Garamond'] text-[28px] text-[#1C1C1A] font-light leading-none">
                ${property.price.toLocaleString()}
              </span>
              <span className="text-[11px] text-[#7A7267]">/ night</span>
            </div>
          </div>
          <button
            onClick={() => onBook(property)}
            className="relative overflow-hidden px-6 py-3 bg-[#1C1C1A] text-white text-[10px] tracking-[0.28em] uppercase font-medium group/btn hover:bg-[#B8975A] transition-colors duration-300"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
