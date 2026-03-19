import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import FeaturedProperties from "@/components/FeaturedProperties";
import WhyChooseSection from "@/components/WhyChooseSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero Section ──────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#1C1C1A]/65" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full">
          <p
            className="text-[10px] tracking-[0.5em] uppercase text-[#B8975A] font-medium mb-8"
            style={{ animation: "fadeSlideUp 0.9s 0.2s both" }}
          >
            Curated Collection
          </p>
          <h1
            className="font-['Cormorant_Garamond'] text-[48px] sm:text-[64px] lg:text-[88px] font-light text-white leading-[0.95] tracking-tight mb-6"
            style={{ animation: "fadeSlideUp 0.9s 0.4s both" }}
          >
            Temukan{" "}
            <em className="italic text-[#C9B99A]">Penginapan</em>
            <br />
            Impian Anda
          </h1>
          <p
            className="text-[15px] text-white/55 leading-relaxed max-w-lg mx-auto mb-14"
            style={{ animation: "fadeSlideUp 0.9s 0.6s both" }}
          >
            Koleksi villa dan resort terbaik di Indonesia, dirancang untuk
            mereka yang menghargai kemewahan sejati dan kenyamanan abadi.
          </p>
          <HeroSearch />
        </div>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          style={{ animation: "fadeSlideUp 0.9s 1.2s both" }}
        >
          <span className="text-[9px] tracking-[0.35em] uppercase text-white/25">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent" />
        </div>
      </section>

      <FeaturedProperties />
      <WhyChooseSection />

      {/* ──────────────── CTA Section ──────────────── */}
      <section className="bg-[#1C1C1A] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1A] via-[#1C1C1A]/80 to-[#1C1C1A]" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 lg:py-32 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-5">
            Global Network
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[56px] font-light text-white leading-tight mb-6">
            <em className="italic text-[#C9B99A]">Strategic</em>{" "}
            <span className="font-medium">Global Partners</span>
          </h2>
          <p className="text-[14px] text-white/40 leading-relaxed max-w-md mx-auto mb-10">
            Terhubung dengan jaringan mitra perjalanan global untuk memberikan
            pengalaman terbaik bagi setiap tamu kami.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 mb-12 opacity-40">
            {["Booking.com", "Agoda", "Traveloka", "Tiket.com", "Airbnb"].map(
              (partner) => (
                <span
                  key={partner}
                  className="text-[11px] tracking-[0.15em] text-white/60 uppercase font-medium"
                >
                  {partner}
                </span>
              )
            )}
          </div>

          <a
            href="/properties"
            className="inline-block text-[10px] tracking-[0.3em] uppercase px-10 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 font-medium"
          >
            Lihat Semua Properti
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
