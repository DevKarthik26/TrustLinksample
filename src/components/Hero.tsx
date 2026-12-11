"use client";

import Link from "next/link";
import Image from "next/image";

const badges = [
  { icon: "tachometer-alt", text: "24/7 Support" },
  { icon: "shipping-fast", text: "UAE Express Delivery" },
  { icon: "wrench", text: "Technical Sourcing" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Hero_img.avif"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-blue/85 to-primary-dark/75" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="max-w-3xl">
          <h1
            id="hero-title"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-6 text-balance"
          >
            Reliable Spare Parts & Solutions for Heavy Equipment and Trucks
          </h1>
          <p className="text-lg sm:text-xl text-slate-200/90 leading-relaxed mb-8 max-w-2xl">
            Trust Link delivers premium aftermarket parts for heavy machinery, trucks, and quarry
            equipment across UAE & Middle East. Maximize uptime with genuine quality and rapid
            logistics.
          </p>

          <div className="flex flex-wrap gap-3 mb-10" role="list" aria-label="Service highlights">
            {badges.map((badge, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white border border-white/20"
                role="listitem"
              >
                <svg
                  className="w-4 h-4 text-accent-gold"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {badge.icon === "tachometer-alt" && (
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  )}
                  {badge.icon === "shipping-fast" && (
                    <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H18V9l3 4z" />
                  )}
                  {badge.icon === "wrench" && (
                    <path d="M14.7 16.3c-.2.2-.2.5 0 .7l1.5 1.5c.2.2.5.2.7 0l2.3-2.3c.2-.2.2-.5 0-.7L14.7 16.3zm-6.7 4.2c-.2.2-.5.2-.7 0l-2.3-2.3c-.2-.2-.2-.5 0-.7l1.5-1.5c.2-.2.5-.2.7 0l2.3 2.3c.2.2.2.5 0 .7L8 20.5zm13.3-2.2c-.2.2-.2.5 0 .7l1.5 1.5c.2.2.5.2.7 0l3.1-3.1c.2-.2.2-.5 0-.7l-1.5-1.5c-.2-.2-.5-.2-.7 0L14.6 19.5zM6.8 7.5l4.3 4.3-2.8 2.8-4.3-4.3 2.8-2.8zm11.4-4.2l-1.5-1.5-2.8 2.8 1.5 1.5 2.8-2.8z" />
                  )}
                </svg>
                {badge.text}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="btn-primary w-full sm:w-auto"
            >
              Contact Us
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#products"
              className="btn-outline w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary-dark"
            >
              View Products
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}