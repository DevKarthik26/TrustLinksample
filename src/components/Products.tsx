"use client";

import Image from "next/image";
import Link from "next/link";

const products = [
  {
    title: "Heavy Equipment Parts",
    description: "Excavators, bulldozers, wheel loaders, dump trucks. Undercarriage, hydraulic pumps, engine components, filters.",
    image: "https://images.unsplash.com/photo-1652303713917-2666b8bee507?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Heavy equipment spare parts",
  },
  {
    title: "Truck Parts",
    description: "Volvo, Mercedes, MAN, Scania, IVECO. Brake systems, transmission, clutches, suspension, electrical parts.",
    image: "https://plus.unsplash.com/premium_photo-1661899348136-a794c71495ab?q=80&w=1199&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Truck spare parts",
  },
  {
    title: "Off-road Tires",
    description: "Radial & bias tires for loaders, graders, articulated trucks. Sizes 17.5R25 up to 35/65R33. Extreme durability.",
    image: "https://media.istockphoto.com/id/172268149/photo/super-trucks.jpg?s=2048x2048&w=is&k=20&c=vBb5QV5ZZlfWcNSgLwRIfnVzBjuC1-dz0Fq2WeeoE8w=",
    alt: "Off-road tires for heavy equipment",
  },
  {
    title: "Technical Sourcing & Support",
    description: "Expert part identification, cross-referencing, and technical consultation. Custom sourcing for hard-to-find components.",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Technical sourcing and support services",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="section bg-gray-light"
      aria-labelledby="products-title"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="products-title" className="section-title mx-auto">
            Products & Services
          </h2>
          <p className="section-sub">
            Engineered for durability, sourced for Middle East conditions
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <article
              key={index}
              className="service-card group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  quality={85}
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-accent-orange transition-colors">
                {product.title}
              </h3>
              <p className="text-gray-dark text-sm leading-relaxed">
                {product.description}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 lg:mt-16">
          <Link href="#contact" className="btn-primary inline-flex">
            Request a Quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}