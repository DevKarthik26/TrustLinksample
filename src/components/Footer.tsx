import Link from "next/link";

const footerLinks = {
  quick: [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#products", label: "Products" },
    { href: "#whyus", label: "Why Us" },
    { href: "#contact", label: "Contact" },
  ],
  contact: [
    { href: "tel:+97145678901", label: "+971 4 567 8901", icon: "phone" },
    { href: "mailto:sales@trustlink.ae", label: "sales@trustlink.ae", icon: "envelope" },
    { href: "#contact", label: "Dubai, UAE", icon: "map-marker-alt" },
  ],
  social: [
    { href: "https://linkedin.com", label: "LinkedIn", icon: "linkedin-in", brand: true },
    { href: "https://facebook.com", label: "Facebook", icon: "facebook-f", brand: true },
    { href: "https://instagram.com", label: "Instagram", icon: "instagram", brand: true },
    { href: "https://x.com", label: "X", icon: "x-twitter", brand: true },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-slate-300" role="contentinfo">
      <div className="container py-14 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 lg:mb-16">
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-6 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-primary-dark rounded" aria-label="Trust Link - Home">
              <img src="/images/Brand_Logo.png" alt="" width={160} height={70} className="max-w-[160px] h-auto" />
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Heavy equipment & truck parts specialist delivering reliability across the Middle East.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3 list-none">
              {footerLinks.quick.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-accent-orange transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Contact information">
            <h4 className="text-white font-semibold mb-5">Contact Info</h4>
            <ul className="space-y-3 list-none">
              {footerLinks.contact.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <svg className="w-5 h-5 text-accent-orange flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {item.icon === "phone" && (
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    )}
                    {item.icon === "envelope" && (
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    )}
                    {item.icon === "map-marker-alt" && (
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    )}
                  </svg>
                  {item.href.startsWith("http") || item.href.startsWith("mailto:") || item.href.startsWith("tel:") ? (
                    <a href={item.href} className="hover:text-accent-orange transition-colors">{item.label}</a>
                  ) : (
                    <Link href={item.href} className="hover:text-accent-orange transition-colors">{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social media">
            <h4 className="text-white font-semibold mb-5">Follow Us</h4>
            <div className="flex gap-4">
              {footerLinks.social.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-accent-orange hover:border-accent-orange hover:text-white transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {item.icon === "linkedin-in" && <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>}
                    {item.icon === "facebook-f" && <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/>}
                    {item.icon === "instagram" && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.199-1.281-.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.199-1.281-.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.199-1.281-.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947z"/>}
                    {item.icon === "x-twitter" && <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24H16.17l-5.214-6.37L5.577 15.29H2.233l7.96-8.86L0 2.25h3.128l4.212 5.1 4.731-5.1h3.27L8.1 9.63l4.924 5.84H24l-7.756-9.38 3.875-4.17h-3.8z"/>}
                  </svg>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-slate-500">
          <p>&copy; {currentYear} Trust Link Heavy Equipment Spare Parts Trading LLC. All rights reserved.</p>
          <p className="mt-1">Built for industrial excellence.</p>
        </div>
      </div>
    </footer>
  );
}