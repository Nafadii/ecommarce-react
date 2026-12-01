import { catalogService } from "@/services/catalog.service";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [categoryRes, subcategoriesRes, productsRes] = await Promise.all([
    catalogService.getCategoryById(id),
    catalogService.getSubcategoriesByCategory(id),
    catalogService.getProducts(`category[in]=${id}`),
  ]);

  const category = categoryRes.data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Category Header */}
      <div className="flex items-center gap-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {productsRes.results} products available in this category
          </p>
        </div>
      </div>

      {/* Subcategories Pills */}
      {subcategoriesRes.data.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Subcategories
          </h2>
          <div className="flex flex-wrap gap-2">
            {subcategoriesRes.data.map((sub) => (
              <span
                key={sub._id}
                className="px-3.5 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium"
              >
                {sub.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Category Products */}
      {productsRes.data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {productsRes.data.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-12">
          No products found in this category.
        </p>
      )}
    </div>
  );
}
