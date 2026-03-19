import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal — Aravela Global Hospitality",
  description:
    "Cerita mendalam, inspirasi perjalanan, dan rahasia di balik pengalaman menginap yang tak terlupakan di Aravela.",
};

const BLOG_POSTS = [
  {
    id: "1",
    title: "Penginapan Terdekat dari Bukit Sikunir untuk Menikmati Golden Sunrise",
    excerpt:
      "Bukit Sikunir terkenal sebagai lokasi fenomenal Golden Sunrise yang menjadi incaran para wisatawan. Temukan penginapan terbaik di sekitarnya.",
    date: "15 November 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85",
    category: "Travel Guide",
  },
  {
    id: "2",
    title: "Penginapan Murah di Dieng 2025 untuk Backpacker & Rombongan",
    excerpt:
      "Dieng terkenal sebagai salah satu destinasi favorit backpacker dan rombongan pelajar karena biaya terjangkau dan pemandangan indah.",
    date: "15 November 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1590523278191-995cbcda646b?w=800&q=85",
    category: "Budget Travel",
  },
  {
    id: "3",
    title: "10 Penginapan Terbaik di Dieng 2025: Nyaman, Murah, & Dekat Tempat Wisata",
    excerpt:
      "Dieng menjadi salah satu destinasi wisata favorit di Jawa Tengah berkat pemandangan alamnya yang memukau dan suhu udara yang sejuk.",
    date: "15 November 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=85",
    category: "Best Of",
  },
  {
    id: "4",
    title: "Tips Memilih Villa untuk Honeymoon yang Sempurna di Bali",
    excerpt:
      "Panduan lengkap memilih villa honeymoon di Bali: lokasi romantis, fasilitas private pool, dan pengalaman tak terlupakan untuk pasangan.",
    date: "8 Oktober 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=85",
    category: "Romance",
  },
  {
    id: "5",
    title: "Panduan Lengkap Liburan Eco-Friendly di Indonesia",
    excerpt:
      "Temukan cara menikmati liburan yang bertanggung jawab terhadap lingkungan sambil tetap menikmati kemewahan dan kenyamanan terbaik.",
    date: "22 September 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=800&q=85",
    category: "Eco-Travel",
  },
  {
    id: "6",
    title: "Mengapa Lombok Menjadi Destinasi Baru Favorit Wisatawan Dunia",
    excerpt:
      "Lombok semakin populer di kalangan wisatawan internasional. Temukan alasan di balik pesona pulau yang lebih tenang dari Bali ini.",
    date: "5 September 2025",
    author: "Aravela Journal",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=85",
    category: "Destinations",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1A]">
      <Navbar />

      {/* ──────────────── Hero ──────────────── */}
      <section className="relative min-h-[60vh] flex flex-col items-start justify-end overflow-hidden bg-[#1C1C1A] pb-16 px-6 lg:px-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1455587734955-081b22074882?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1A] via-[#1C1C1A]/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p
            className="text-[10px] tracking-[0.5em] uppercase text-[#B8975A] font-medium mb-4"
            style={{ animation: "fadeSlideUp 0.9s 0.2s both" }}
          >
            Journal
          </p>
          <h1
            className="font-['Cormorant_Garamond'] text-[40px] sm:text-[56px] lg:text-[72px] font-light text-white leading-[1] tracking-[0.04em] mb-4"
            style={{ animation: "fadeSlideUp 0.9s 0.4s both" }}
          >
            Stories from
            <br />
            <span className="tracking-[0.08em]">the Heart of{" "}</span>
            <em className="italic text-[#C9B99A]">Indonesia</em>
          </h1>
          <p
            className="text-[14px] text-white/45 leading-relaxed max-w-lg"
            style={{ animation: "fadeSlideUp 0.9s 0.6s both" }}
          >
            Cerita mendalam, inspirasi perjalanan, dan rahasia di balik pengalaman
            menginap yang tak terlupakan di Aravela Hospitality.
          </p>
        </div>
      </section>

      {/* ──────────────── Blog Grid ──────────────── */}
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.id}
              className="group bg-white border border-[#E8E4DD] overflow-hidden hover:shadow-[0_8px_40px_rgba(28,28,26,0.06)] transition-all duration-500"
              style={{
                animation: `cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) both`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F0EBE3]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${post.image}')` }}
                />
                <div className="absolute top-4 left-4 bg-[#B8975A] px-3 py-1">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-white font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-[10px] text-[#B8B0A6] tracking-[0.1em] mb-4">
                  <span>{post.date}</span>
                  <span className="w-px h-3 bg-[#E8E4DD]" />
                  <span>{post.author}</span>
                </div>

                <h3 className="text-[15px] font-medium text-[#1C1C1A] leading-snug mb-3 tracking-wide uppercase group-hover:text-[#B8975A] transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-[13px] text-[#7A7267] leading-relaxed mb-5 line-clamp-2">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-[#B8975A] font-medium group-hover:gap-3 transition-all duration-300">
                  Read More
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* ──────────────── Stay Inspired CTA ──────────────── */}
      <section className="bg-[#1C1C1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-['Cormorant_Garamond'] text-[32px] sm:text-[40px] font-light text-white mb-4 tracking-wide">
            Stay Inspired
          </h2>
          <p className="text-[14px] text-white/40 leading-relaxed mb-8 max-w-md mx-auto">
            Dapatkan cerita eksklusif, penawaran spesial, dan undangan private event
            langsung ke inbox Anda.
          </p>
          <Link
            href="/contact"
            className="inline-block text-[10px] tracking-[0.3em] uppercase px-10 py-4 bg-gradient-to-r from-[#B8975A] to-[#9A7D4A] text-white hover:from-[#C9A86A] hover:to-[#B8975A] transition-all duration-300 font-medium rounded-full"
          >
            Subscribe to Journal
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
