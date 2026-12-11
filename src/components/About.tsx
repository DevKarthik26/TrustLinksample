"use client";

import Image from "next/image";

const values = [
  { icon: "gem", text: "Reliability" },
  { icon: "chart-line", text: "Efficiency" },
  { icon: "handshake", text: "Partnership" },
];

const features = [
  "Local UAE warehouse & fast delivery to GCC countries",
  "15+ years combined industry expertise",
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start lg:items-center">
          <div className="lg:w-1/2">
            <h2 id="about-title" className="section-title">
              About Trust Link
            </h2>
            <p className="text-lg text-gray-dark leading-relaxed mt-6">
              Based in the heart of Dubai, Trust Link is a leading aftermarket spare parts provider
              specializing in heavy equipment, trucks, and quarry machinery. We combine global sourcing
              expertise with local inventory to eliminate downtime for operators across the Middle East.
            </p>
            <p className="text-gray-dark leading-relaxed mt-4">
              Our team understands the harsh working conditions of construction sites, quarries, and
              logistics fleets. That's why we only supply tested, durable aftermarket components that
              match OEM standards at competitive pricing.
            </p>

            <div className="flex flex-wrap gap-3 mt-8" role="list" aria-label="Company values">
              {values.map((value, i) => (
                <span
                  key={i}
                  className="value-item text-gray-dark"
                  role="listitem"
                >
                  <svg className="w-5 h-5 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {value.icon === "gem" && (
                      <path d="M12 2L4.5 8.5V19a2 2 0 002 2h11a2 2 0 002-2V8.5L12 2zm0 2.18l5.5 4.09V17a1 1 0 01-1 1H7.5a1 1 0 01-1-1V8.27L12 4.18z" />
                    )}
                    {value.icon === "chart-line" && (
                      <path d="M3 17V5a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2zm14-9l-6 6-4-4-3 3" />
                    )}
                    {value.icon === "handshake" && (
                      <path d="M16.5 5.5a3 3 0 013 3v1H14v-1a1 1 0 00-1-1H7a1 1 0 00-1 1v1H4v-1a3 3 0 013-3h1.5zm0 0h1.5a2 2 0 012 2v1H2v2h2v2h12v-2h2v-2H12v-1a2 2 0 012-2h1.5z" />
                    )}
                  </svg>
                  {value.text}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 text-gray-dark">
              {features.map((feature, i) => (
                <p key={i} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-accent-orange flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                  <strong>{feature}</strong>
                </p>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="rounded-4xl overflow-hidden shadow-[0_20px_30px_-12px_rgba(0,0,0,0.1)] aspect-[4/3]">
              <Image
                src="/images/Hero_img.avif"
                alt="Heavy duty trucks and construction equipment in UAE quarry"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 lg:-left-10 bg-white rounded-3xl p-6 lg:p-8 shadow-[0_20px_30px_-12px_rgba(0,0,0,0.1)] max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent-orange/10 flex items-center justify-center">
                  <svg className="w-7 h-7 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-mid font-medium">24/7</p>
                  <p className="text-lg font-bold text-primary-dark">Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}