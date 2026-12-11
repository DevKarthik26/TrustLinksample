"use client";

const reasons = [
  {
    icon: "map-marker-alt",
    title: "Local UAE Presence",
    description: "Strategically located in Dubai with direct access to Jebel Ali Port. Rapid dispatch to Saudi, Qatar, Oman, Kuwait, and Bahrain.",
  },
  {
    icon: "clock",
    title: "Fast Delivery",
    description: "Next-day delivery across UAE and 2–3 days to major GCC cities. Minimize equipment downtime with our logistics network.",
  },
  {
    icon: "certificate",
    title: "High-Quality Aftermarket",
    description: "Rigorous quality control. ISO-compliant partners, all parts tested for heavy duty performance in quarries & construction.",
  },
  {
    icon: "headset",
    title: "24/7 Customer Support",
    description: "Dedicated account managers & technical support team to assist with part identification and urgent orders.",
  },
  {
    icon: "chart-simple",
    title: "Cost Efficiency",
    description: "Competitive pricing without compromising reliability, reducing total cost of ownership for fleet operators.",
  },
  {
    icon: "truck-ramp-box",
    title: "Massive Inventory",
    description: "Thousands of SKUs covering leading brands: Caterpillar, Komatsu, Volvo, Hitachi, Mercedes, and more.",
  },
];

const iconPaths: Record<string, string> = {
  "map-marker-alt": "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
  "clock": "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  "certificate": "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  "headset": "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
  "chart-simple": "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  "truck-ramp-box": "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1zm7-13a1 1 0 011 1v4a1 1 0 01-1 1h-2.586l-1.293 1.293a1 1 0 01-1.414 0L9 9.414V17a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h2a1 1 0 011 1v2.586l2.293-2.293a1 1 0 011.414 0L16 7.414V6a1 1 0 011-1h2a1 1 0 011 1v2.586l-1.293 1.293a1 1 0 010 1.414L19.586 13H22a1 1 0 010 2H6a1 1 0 010-2h13.586l-2.293-2.293a1 1 0 010-1.414L17 5.414V3a1 1 0 011-1h2z",
};

export default function WhyChooseUs() {
  return (
    <section id="whyus" className="section" aria-labelledby="whyus-title">
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="whyus-title" className="section-title mx-auto">
            Why Choose Trust Link
          </h2>
          <p className="section-sub">
            Your trusted partner across the Middle East
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <article key={index} className="why-card">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-accent-orange group-hover:text-white transition-all duration-300">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={iconPaths[reason.icon]} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-dark leading-relaxed">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}