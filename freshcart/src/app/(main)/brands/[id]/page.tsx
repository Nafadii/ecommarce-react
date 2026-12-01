import { catalogService } from "@/services/catalog.service";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default async function BrandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [brandRes, productsRes] = await Promise.all([
    catalogService.getBrandById(id),
    catalogService.getProducts(`brand=${id}`),
  ]);

  const brand = brandRes.data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Brand Header */}
      <div className="flex items-center gap-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            sizes="96px"
            className="object-contain p-2"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{brand.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {productsRes.results} products available from this brand
          </p>
        </div>
      </div>

      {/* Brand Products */}
      {productsRes.data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {productsRes.data.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-12">
          No products found for this brand.
        </p>
      )}
    </div>
  );
}
