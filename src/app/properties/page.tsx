"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import BookingModal from "@/components/BookingModal";
import Footer from "@/components/Footer";
import { Property } from "@/data/mockProperties";

const REGIONS = ["All", "Bali", "Lombok"];

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (selectedRegion !== "All") params.set("region", selectedRegion);
      const res = await fetch(`/api/properties?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch properties.");
      const data = await res.json();
      setProperties(data.data);
    } catch (e) {
      setError("We couldn't load properties at this time. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [selectedRegion]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const sortedProperties = [...properties].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero ──────────────── */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1455587734955-081b22074882?w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#1C1C1A]/55" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="text-[10px] tracking-[0.45em] uppercase text-[#B8975A] font-medium mb-6"
            style={{ animation: "fadeSlideUp 0.9s 0.2s both" }}
          >
            Curated Stays by Aravela
          </p>
          <h1
            className="font-['Cormorant_Garamond'] text-[56px] sm:text-[72px] lg:text-[88px] font-light text-white leading-[0.95] tracking-tight mb-7"
            style={{ animation: "fadeSlideUp 0.9s 0.4s both" }}
          >
            Our
            <br />
            <em className="italic text-[#C9B99A]">Properties</em>
          </h1>
          <p
            className="text-[15px] text-white/60 leading-relaxed max-w-md mx-auto"
            style={{ animation: "fadeSlideUp 0.9s 0.6s both" }}
          >
            A constellation of handpicked villas and resorts across Indonesia,
            crafted for those who appreciate quiet luxury and timeless comfort.
          </p>

          {/* Scroll indicator */}
          <div
            className="mt-14 flex flex-col items-center gap-2"
            style={{ animation: "fadeSlideUp 0.9s 0.9s both" }}
          >
            <span className="text-[9px] tracking-[0.35em] uppercase text-white/30">
              Explore
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* ──────────────── Filter Bar ──────────────── */}
      <section className="sticky top-20 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E8E4DD] shadow-[0_2px_12px_rgba(28,28,26,0.04)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Region filters */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] mr-3 hidden sm:block">
              Region
            </span>
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRegion(r)}
                className={`px-4 py-2 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-200 ${
                  selectedRegion === r
                    ? "bg-[#1C1C1A] text-white"
                    : "text-[#7A7267] hover:text-[#1C1C1A]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6]">
              Sort
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="text-[11px] text-[#7A7267] bg-transparent border border-[#E8E4DD] px-3 py-2 focus:outline-none focus:border-[#B8975A] transition-colors duration-200 cursor-pointer"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* ──────────────── Property Grid ──────────────── */}
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        {/* Count */}
        {!loading && !error && (
          <div className="flex items-center justify-between mb-10">
            <p className="text-[12px] text-[#B8B0A6] tracking-[0.1em]">
              Showing{" "}
              <span className="text-[#1C1C1A] font-medium">{sortedProperties.length}</span>{" "}
              {sortedProperties.length === 1 ? "property" : "properties"}
              {selectedRegion !== "All" && ` in ${selectedRegion}`}
            </p>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-[#F0EBE3]" />
                <div className="p-6 border border-t-0 border-[#E8E4DD] space-y-3">
                  <div className="h-3 bg-[#E8E4DD] rounded w-24" />
                  <div className="h-6 bg-[#E8E4DD] rounded w-3/4" />
                  <div className="h-3 bg-[#E8E4DD] rounded w-full" />
                  <div className="h-3 bg-[#E8E4DD] rounded w-4/5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="text-center py-24">
            <p className="font-['Cormorant_Garamond'] text-[28px] font-light text-[#1C1C1A] mb-3">
              Something went wrong
            </p>
            <p className="text-[13px] text-[#7A7267] mb-8">{error}</p>
            <button
              onClick={fetchProperties}
              className="text-[10px] tracking-[0.25em] uppercase px-8 py-3 border border-[#1C1C1A] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors duration-300"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && sortedProperties.length === 0 && (
          <div className="text-center py-24">
            <p className="font-['Cormorant_Garamond'] text-[28px] font-light text-[#1C1C1A] mb-3">
              No properties found
            </p>
            <p className="text-[13px] text-[#7A7267] mb-8">
              Try adjusting your filters.
            </p>
            <button
              onClick={() => setSelectedRegion("All")}
              className="text-[10px] tracking-[0.25em] uppercase px-8 py-3 border border-[#1C1C1A] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && sortedProperties.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
            {sortedProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                onBook={setActiveProperty}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Bespoke Enquiries */}
        {!loading && !error && (
          <div className="mt-24 text-center border border-[#E8E4DD] bg-[#F5EFE6]/40 py-16 px-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-4">
              Bespoke Enquiries
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-[36px] lg:text-[44px] font-light text-[#1C1C1A] mb-4">
              Can&apos;t find the perfect stay?
            </h2>
            <p className="text-[14px] text-[#7A7267] max-w-md mx-auto mb-8 leading-relaxed">
              Our concierge team curates personalised retreats tailored to your
              exact vision. Reach out and we&apos;ll craft something extraordinary.
            </p>
            <a
              href="mailto:aravela.stay@gmail.com"
              className="inline-block text-[10px] tracking-[0.28em] uppercase px-10 py-4 bg-[#1C1C1A] text-white hover:bg-[#B8975A] transition-colors duration-300 font-medium"
            >
              Contact Concierge
            </a>
          </div>
        )}
      </main>

      <Footer />

      {/* Booking Modal */}
      {activeProperty && (
        <BookingModal
          property={activeProperty}
          onClose={() => setActiveProperty(null)}
        />
      )}
    </div>
  );
}
