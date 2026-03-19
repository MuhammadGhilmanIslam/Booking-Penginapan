export default function WhyChooseSection() {
  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
      title: "Jaminan Check-In",
      description:
        "Konfirmasi reservasi secara real-time. Kamar Anda terjamin tersedia saat tiba — tanpa overbooking.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Harga Terbaik & Promo Eksklusif",
      description:
        "Tarif khusus anggota dan penawaran eksklusif setiap saat. Transparan, tanpa biaya tersembunyi.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Layanan 24 Jam",
      description:
        "Tim kami siap membantu kapan pun melalui WhatsApp, telepon, atau surel — sepanjang hari, setiap hari.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Koleksi Properti Terpilih",
      description:
        "Hanya properti terbaik dengan standar tertinggi, fasilitas lengkap, dan pengalaman tak terlupakan.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
      title: "Pembayaran Fleksibel",
      description:
        "Transfer bank, kartu kredit, pay-later, atau metode lain — pilih yang paling nyaman bagi Anda.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Proses Reservasi Instan",
      description:
        "Pemesanan langsung melalui situs resmi atau mitra OTA terpercaya dalam hitungan detik.",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8975A] font-medium mb-4">
            Keunggulan Kami
          </p>
          <h2 className="font-['Cormorant_Garamond'] text-[36px] sm:text-[44px] lg:text-[52px] font-light text-[#1C1C1A] leading-tight">
            Why Choose{" "}
            <em className="italic text-[#B8975A]">Aravela</em>
          </h2>
          <div className="w-16 h-px bg-[#B8975A] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 border border-[#E8E4DD] hover:border-[#B8975A]/40 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(184,151,90,0.08)]"
              style={{
                animation: `cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) both`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="w-14 h-14 border border-[#E8E4DD] group-hover:border-[#B8975A]/40 flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(184,151,90,0.1)]">
                {feature.icon}
              </div>
              <h3 className="text-[15px] font-medium text-[#1C1C1A] mb-3 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-[13px] text-[#7A7267] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
