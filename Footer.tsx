import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold tracking-tighter text-zinc-100 font-heading">
              SLAM<span className="text-brand-gold">.</span>FITNESS
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              SLAM Fitness is a way of life. Premium facilities, expert trainers, and high-impact workout sessions designed to unlock your ultimate potential.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-brand-gold transition-colors duration-200">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-brand-gold transition-colors duration-200">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 md:pl-8">
            <h4 className="text-base font-bold tracking-wider text-zinc-100 uppercase font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="#hero" className="hover:text-brand-gold transition-colors duration-200">Home</Link></li>
              <li><Link href="#about" className="hover:text-brand-gold transition-colors duration-200">About Us</Link></li>
              <li><Link href="#programs" className="hover:text-brand-gold transition-colors duration-200">Workout Programs</Link></li>
              <li><Link href="#gallery" className="hover:text-brand-gold transition-colors duration-200">Gallery & Mural</Link></li>
              <li><Link href="#testimonials" className="hover:text-brand-gold transition-colors duration-200">Client transformations</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-base font-bold tracking-wider text-zinc-100 uppercase font-heading">
              Opening Hours
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li className="flex justify-between">
                <span>Monday - Sunday</span>
                <span className="text-zinc-300">5:00 AM - 10:00 PM</span>
              </li>
              <li className="pt-2 text-xs text-brand-gold italic">
                * Timings may vary slightly on national holidays.
              </li>
              <li className="flex items-center space-x-2 text-zinc-300 pt-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Open Today</span>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-4">
            <h4 className="text-base font-bold tracking-wider text-zinc-100 uppercase font-heading">
              Our Location
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              No. 44B, Shaw Wallace Colony III Street, Adambakkam, Chennai, Tamil Nadu 600088
            </p>
            <div className="text-sm text-zinc-400 pt-2">
              <p className="flex items-center space-x-2">
                <span className="font-semibold text-zinc-300">Phone:</span>
                <a href="tel:09344255502" className="hover:text-brand-gold text-brand-gold transition-colors duration-200">093442 55502</a>
              </p>
              <p className="flex items-center space-x-2 pt-1">
                <span className="font-semibold text-zinc-300">Email:</span>
                <span className="hover:text-brand-gold transition-colors duration-200">madambakkam@slamfitness.in</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-900/60 text-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} SLAM Fitness Madambakkam. All Rights Reserved. Built with Next.js & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
