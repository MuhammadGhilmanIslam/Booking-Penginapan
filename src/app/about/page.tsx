import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami — Aravela Global Hospitality",
  description:
    "Kenali lebih dekat Aravela, penjaga cerita setiap tempat bermakna. Kami menghadirkan manajemen hospitality berbasis pengalaman di Indonesia.",
};

export default function AboutPage() {
  const services = [
    {
      title: "Full Management Service",
      description: "Pengelolaan operasional lengkap mulai dari pemasaran, reservasi, housekeeping, hingga laporan keuangan bulanan.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Revenue Management",
      description: "Optimasi pendapatan melalui strategi pricing dinamis, analisis pasar, dan pengelolaan channel distribusi.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7 14l4-4 4 4 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Digital Marketing",
      description: "Strategi pemasaran digital terpadu untuk menjangkau tamu ideal melalui media sosial, SEO, dan kampanye iklan.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Guest Experience",
      description: "Menciptakan pengalaman tamu yang luar biasa melalui personalisasi layanan, program loyalty, dan event planning.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Maintenance & Quality",
      description: "Pemeliharaan berkala dan audit kualitas untuk memastikan properti selalu dalam kondisi prima dan sesuai standar.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Market Intelligence",
      description: "Data dan insight pasar terkini untuk pengambilan keputusan strategis yang tepat dan berbasis data.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M2 20h20M5 20V10M10 20V4M15 20V14M20 20V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero ──────────────── */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center overflow-hidden bg-[#1C1C1A]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1A] via-transparent to-[#1C1C1A]" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="text-[10px] tracking-[0.5em] uppercase text-[#B8975A] font-medium mb-6"
            style={{ animation: "fadeSlideUp 0.9s 0.2s both" }}
          >
            Tentang Kami
          </p>
          <h1
            className="font-['Cormorant_Garamond'] text-[40px] sm:text-[56px] lg:text-[72px] font-light text-white leading-[1] tracking-[0.08em] mb-6"
            style={{ animation: "fadeSlideUp 0.9s 0.4s both" }}
          >
            ARAVELA
            <br />
            <span className="italic text-[#C9B99A] tracking-normal font-light">Hospitality</span>
          </h1>
          <p
            className="text-[14px] text-white/50 leading-relaxed max-w-xl mx-auto"
            style={{ animation: "fadeSlideUp 0.9s 0.6s both" }}
          >
            Kami mengelola, memasarkan, dan mengoptimalkan properti penginapan
            dengan standar kualitas dan pengalaman tamu tertinggi di seluruh Indonesia.
          </p>
        </div>
      </section>

      {/* ──────────────── Story Section ──────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] lg:text-[48px] font-light text-[#1C1C1A] leading-tight tracking-[0.04em] mb-6">
              PENJAGA CERITA SETIAP
              <br />
              TEMPAT <em className="italic text-[#B8975A]">BERMAKNA</em>
            </h2>
            <div className="w-16 h-px bg-[#B8975A] mx-auto mb-8" />
            <p className="text-[14px] text-[#7A7267] leading-relaxed max-w-2xl mx-auto">
              Aravela Global Hospitality hadir sebagai mitra strategis bagi pemilik properti
              penginapan di Indonesia. Kami percaya bahwa setiap properti memiliki cerita unik
              yang layak diceritakan kepada dunia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-16">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#B8975A] font-medium mb-4">
                Visi Kami
              </p>
              <h3 className="font-['Cormorant_Garamond'] text-[28px] lg:text-[34px] font-light text-[#1C1C1A] leading-tight tracking-[0.03em] mb-6">
                Manajemen Hospitality
                <br />
                <em className="italic text-[#B8975A]">Berbasis Pengalaman</em>
              </h3>
              <p className="text-[14px] text-[#7A7267] leading-[1.8] mb-6">
                Lahir dari kecintaan terhadap keindahan Indonesia dan semangat melayani,
                Aravela tidak sekadar mengelola properti — kami merancang pengalaman. Dengan
                pendekatan profesional dan sentuhan personal, kami membantu mewujudkan potensi
                maksimal aset Anda.
              </p>
              <p className="text-[14px] text-[#7A7267] leading-[1.8]">
                Tim kami terdiri dari profesional berpengalaman di bidang perhotelan, pemasaran
                digital, dan manajemen operasional yang berdedikasi untuk memberikan hasil terbaik
                bagi setiap mitra properti kami.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=85')",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── Innovation Section ──────────────── */}
      <section className="bg-[#F5EFE6]/50 py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] lg:text-[48px] font-light text-[#1C1C1A] leading-tight tracking-[0.03em]">
              Menjadi Pemimpin <em className="italic text-[#B8975A]">Inovatif</em>
              <br />
              dalam Manajemen Properti
            </h2>
            <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6 mb-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "50+", label: "Properti Terkelola", desc: "Villa dan resort tersebar di berbagai destinasi unggulan di Indonesia." },
              { number: "10K+", label: "Tamu Dilayani", desc: "Ribuan tamu puas dengan pengalaman menginap yang tak terlupakan." },
              { number: "99%", label: "Tingkat Kepuasan", desc: "Didukung oleh ulasan positif dan rekomendasi dari tamu kami." },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-8 bg-white border border-[#E8E4DD]">
                <p className="font-['Cormorant_Garamond'] text-[48px] font-light text-[#B8975A] mb-2">
                  {stat.number}
                </p>
                <p className="text-[12px] tracking-[0.2em] uppercase text-[#1C1C1A] font-medium mb-3">
                  {stat.label}
                </p>
                <p className="text-[13px] text-[#7A7267] leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── Services ──────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-4">
              Our Products & Services
            </p>
            <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] lg:text-[48px] font-light text-[#1C1C1A] leading-tight">
              Solusi Menyeluruh untuk
              <br />
              <em className="italic text-[#B8975A]">Manajemen Properti</em>
            </h2>
            <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-8 border border-[#E8E4DD] hover:border-[#B8975A]/40 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(184,151,90,0.08)]"
                style={{
                  animation: `cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) both`,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="w-12 h-12 border border-[#E8E4DD] group-hover:border-[#B8975A]/40 flex items-center justify-center mb-5 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-[14px] font-medium text-[#1C1C1A] mb-3 tracking-wide uppercase">
                  {service.title}
                </h3>
                <p className="text-[13px] text-[#7A7267] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── CTA ──────────────── */}
      <section className="bg-[#1C1C1A] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=85')",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 lg:py-32 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-5">
            Hospitality & Collaboration
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[52px] font-light text-white leading-tight mb-6">
            Siap Menjadi Mitra
            <br />
            <em className="italic text-[#C9B99A]">Strategis</em> Properti Anda?
          </h2>
          <p className="text-[14px] text-white/40 leading-relaxed max-w-md mx-auto mb-10">
            Mari kita wujudkan potensi maksimal aset Anda bersama Aravela Global Hospitality.
          </p>
          <Link
            href="/contact"
            className="inline-block text-[10px] tracking-[0.3em] uppercase px-10 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 font-medium"
          >
            Jadwalkan Konsultasi Gratis
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
