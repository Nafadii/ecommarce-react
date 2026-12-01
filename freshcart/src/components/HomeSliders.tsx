"use client";

import Image from "next/image";
import Link from "next/link";
import { Category } from "@/types/catalog";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export function MainHeroSlider() {
  const slides = [
    {
      title: "Fresh Groceries Delivered Daily",
      subtitle: "Up to 30% off on organic fruits & vegetables",
      bg: "bg-gradient-to-r from-green-700 to-emerald-500",
    },
    {
      title: "Latest Electronics & Gadgets",
      subtitle: "Best deals on smartphones, laptops & accessories",
      bg: "bg-gradient-to-r from-slate-800 to-slate-600",
    },
    {
      title: "New Season Fashion Collection",
      subtitle: "Explore top international brands at unbeatable prices",
      bg: "bg-gradient-to-r from-teal-700 to-cyan-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10">
      {/* Main Carousel (8 cols) */}
      <div className="lg:col-span-8 rounded-2xl overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-64 md:h-80"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div
                className={`w-full h-full ${slide.bg} text-white p-8 md:p-12 flex flex-col justify-center`}
              >
                <span className="text-xs uppercase tracking-wider bg-white/20 w-fit px-3 py-1 rounded-full mb-3">
                  Exclusive Offer
                </span>
                <h2 className="text-2xl md:text-4xl font-bold max-w-md mb-2">
                  {slide.title}
                </h2>
                <p className="text-sm md:text-base text-white/90 max-w-sm mb-5">
                  {slide.subtitle}
                </p>
                <Link
                  href="/products"
                  className="bg-white text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-lg w-fit hover:bg-gray-100 transition"
                >
                  Shop Now
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Side Static Banners (4 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="flex-1 bg-amber-50 border border-amber-100 rounded-2xl p-6 flex flex-col justify-center">
          <span className="text-xs font-bold text-amber-700 uppercase">
            Weekend Deal
          </span>
          <h3 className="text-lg font-bold text-gray-900 mt-1">
            Fresh Bakery & Snacks
          </h3>
          <Link
            href="/categories"
            className="text-xs font-semibold text-amber-700 mt-2 hover:underline"
          >
            Explore Categories →
          </Link>
        </div>
        <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex flex-col justify-center">
          <span className="text-xs font-bold text-emerald-700 uppercase">
            Top Brands
          </span>
          <h3 className="text-lg font-bold text-gray-900 mt-1">
            Official Brand Stores
          </h3>
          <Link
            href="/brands"
            className="text-xs font-semibold text-emerald-700 mt-2 hover:underline"
          >
            Browse Brands →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CategorySlider({ categories }: { categories: Category[] }) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          Shop Popular Categories
        </h2>
        <Link
          href="/categories"
          className="text-sm text-green-600 font-medium hover:underline"
        >
          View All
        </Link>
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
      >
        {categories.map((cat, index) => (
          <SwiperSlide key={cat._id}>
            <Link
              href={`/categories/${cat._id}`}
              className="group block text-center bg-white border border-gray-100 rounded-xl p-3 hover:border-green-300 transition"
            >
              <div className="relative w-full h-32 mb-2 overflow-hidden rounded-lg bg-gray-50">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="200px"
                  loading={index < 4 ? "eager" : "lazy"}
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <h3 className="text-xs font-semibold text-gray-800 line-clamp-1 group-hover:text-green-600">
                {cat.name}
              </h3>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
