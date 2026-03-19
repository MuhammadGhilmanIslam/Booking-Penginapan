"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero ──────────────── */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center overflow-hidden bg-[#1C1C1A]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1A]/60 to-[#1C1C1A]" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1
            className="font-['Cormorant_Garamond'] text-[40px] sm:text-[56px] lg:text-[72px] font-light text-white leading-[1] tracking-wide italic mb-4"
            style={{ animation: "fadeSlideUp 0.9s 0.3s both" }}
          >
            We Would Love
            <br />
            to Hear from You
          </h1>
          <p
            className="text-[12px] tracking-[0.3em] uppercase text-[#B8975A] font-medium"
            style={{ animation: "fadeSlideUp 0.9s 0.5s both" }}
          >
            Aravela Global Hospitality
          </p>
        </div>
      </section>

      {/* ──────────────── Contact Section ──────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
            {/* Left — Info */}
            <div>
              <h2 className="font-['Cormorant_Garamond'] text-[36px] lg:text-[44px] font-light text-[#1C1C1A] leading-tight mb-8 tracking-[0.04em]">
                HUBUNGI <em className="italic text-[#B8975A]">KAMI</em>
              </h2>
              <p className="text-[14px] text-[#7A7267] leading-relaxed mb-10">
                Tim Aravela Hospitality siap membantu Anda 24/7. Baik Anda ingin
                memesan penginapan, bertanya tentang properti kami, atau mendiskusikan
                kerjasama, kami selalu terbuka untuk Anda.
              </p>

              {/* Contact details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#E8E4DD] flex items-center justify-center shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] font-medium mb-1">
                      Telepon
                    </p>
                    <a href="tel:+628112719127" className="text-[15px] text-[#1C1C1A] hover:text-[#B8975A] transition-colors">
                      +62 811 2710 127
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#E8E4DD] flex items-center justify-center shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8B0A6] font-medium mb-1">
                      Email
                    </p>
                    <a href="mailto:aravela.stay@gmail.com" className="text-[15px] text-[#1C1C1A] hover:text-[#B8975A] transition-colors">
                      aravela.stay@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social */}
                <div className="flex gap-4 pt-4">
                  {[
                    { icon: "📞", label: "WA", href: "https://wa.me/628112719127" },
                    { icon: "📷", label: "IG", href: "#" },
                    { icon: "👤", label: "FB", href: "#" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="w-11 h-11 border border-[#E8E4DD] flex items-center justify-center text-[12px] text-[#7A7267] hover:border-[#B8975A] hover:text-[#B8975A] transition-all duration-200"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div>
              {submitted ? (
                <div className="text-center py-16 border border-[#E8E4DD] bg-white">
                  <div className="w-16 h-16 rounded-full bg-[#F5EFE6] border border-[#B8975A]/30 flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                      <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-['Cormorant_Garamond'] text-[28px] font-light text-[#1C1C1A] mb-3">
                    Pesan Terkirim!
                  </h3>
                  <p className="text-[13px] text-[#7A7267] max-w-xs mx-auto mb-8">
                    Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="text-[10px] tracking-[0.25em] uppercase px-8 py-3 border border-[#1C1C1A] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors duration-300"
                  >
                    Kirim Pesan Lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Nama Lengkap"
                        required
                        className="w-full px-4 py-4 bg-white border border-[#E8E4DD] text-[13px] text-[#1C1C1A] placeholder-[#B8B0A6] focus:outline-none focus:border-[#B8975A] transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="Email"
                        required
                        className="w-full px-4 py-4 bg-white border border-[#E8E4DD] text-[13px] text-[#1C1C1A] placeholder-[#B8B0A6] focus:outline-none focus:border-[#B8975A] transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    placeholder="Subjek"
                    required
                    className="w-full px-4 py-4 bg-white border border-[#E8E4DD] text-[13px] text-[#1C1C1A] placeholder-[#B8B0A6] focus:outline-none focus:border-[#B8975A] transition-colors duration-200"
                  />

                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Pesan Anda..."
                    required
                    className="w-full px-4 py-4 bg-white border border-[#E8E4DD] text-[13px] text-[#1C1C1A] placeholder-[#B8B0A6] focus:outline-none focus:border-[#B8975A] transition-colors duration-200 resize-none"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white text-[11px] tracking-[0.25em] uppercase font-medium hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Mengirim...
                      </>
                    ) : (
                      <>
                        Kirim Pesan
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── CTA ──────────────── */}
      <section className="bg-[#1C1C1A] relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=1920&q=85')",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 lg:py-32 text-center">
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[52px] font-light text-white leading-tight mb-6">
            Ready to <em className="italic text-[#C9B99A]">Elevate</em>
            <br />
            Your Property?
          </h2>
          <p className="text-[14px] text-white/40 leading-relaxed max-w-md mx-auto mb-10">
            Mari kita wujudkan potensi maksimal aset Anda bersama Aravela Global Hospitality.
          </p>
          <Link
            href="/properties"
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
