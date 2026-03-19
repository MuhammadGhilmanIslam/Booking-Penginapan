import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1A] text-[#FAFAF8]">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#B8975A]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#B8975A]">
                <path d="M12 2L4 12L12 22L20 12L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 6L8 12L12 18L16 12L12 6Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-['Cormorant_Garamond'] text-[26px] tracking-[0.2em] font-medium text-white group-hover:text-[#B8975A] transition-colors">
                ARAVELA
              </span>
            </Link>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#B8975A] font-medium mb-5">
              Curated Collection
            </p>
            <p className="text-[13px] text-[#7A7267] leading-relaxed max-w-sm">
              Koleksi villa dan resort terpilih di Indonesia, dirancang khusus untuk
              mereka yang menghargai kemewahan sejati dan kenyamanan abadi.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-6">
              Explore
            </p>
            <nav className="flex flex-col gap-4">
              {[
                { label: "Properties", href: "/properties" },
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[13px] text-[#7A7267] hover:text-[#F5EFE6] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8975A] font-medium mb-6">
              Connect
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:aravela.stay@gmail.com"
                className="text-[13px] text-[#7A7267] hover:text-[#F5EFE6] transition-colors duration-200"
              >
                aravela.stay@gmail.com
              </a>
              <a
                href="tel:+628112719127"
                className="text-[13px] text-[#7A7267] hover:text-[#F5EFE6] transition-colors duration-200"
              >
                +62 811-2719-127
              </a>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {[
                { label: "WA", href: "https://wa.me/628112719127" },
                { label: "IG", href: "#" },
                { label: "FB", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 border border-[#3A3A38] flex items-center justify-center text-[10px] tracking-[0.1em] text-[#7A7267] hover:border-[#B8975A] hover:text-[#B8975A] transition-all duration-200"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[#2E2E2C] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#4A4A48] tracking-[0.1em]">
            © {new Date().getFullYear()} Aravela Global Hospitality. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[11px] text-[#4A4A48] hover:text-[#7A7267] transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
