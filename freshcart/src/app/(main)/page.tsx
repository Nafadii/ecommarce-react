import { catalogService } from "@/services/catalog.service";
import { CategorySlider, MainHeroSlider } from "@/components/HomeSliders";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function HomePage() {
  const [categoriesRes, productsRes] = await Promise.all([
    catalogService.getCategories(),
    catalogService.getProducts("limit=12"),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 1. Hero Slider + Side Banners */}
      <MainHeroSlider />

      {/* 2. Categories Carousel */}
      <CategorySlider categories={categoriesRes.data} />

      {/* 3. Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Products</h2>
          <Link
            href="/products"
            className="text-sm font-medium text-green-600 hover:underline"
          >
            All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {productsRes.data.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
