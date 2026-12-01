import { catalogService } from "@/services/catalog.service";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

interface ProductsPageProps {
  searchParams: Promise<{ page?: string; sort?: string }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const sort = params.sort || "";

  const query = new URLSearchParams({
    limit: "16",
    page: String(page),
    ...(sort ? { sort } : {}),
  }).toString();

  const productsRes = await catalogService.getProducts(query);
  const totalPages = productsRes.metadata?.numberOfPages || 1;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header & Sort Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
          <p className="text-sm text-gray-500">
            Showing {productsRes.data.length} of {productsRes.results} items
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500">Sort by:</span>
          <Link
            href="/products?sort=price"
            className={`px-3 py-1.5 rounded-lg border ${
              sort === "price"
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-700"
            }`}
          >
            Price: Low to High
          </Link>
          <Link
            href="/products?sort=-price"
            className={`px-3 py-1.5 rounded-lg border ${
              sort === "-price"
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-700"
            }`}
          >
            Price: High to Low
          </Link>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {productsRes.data.map((product, index) => (
          <ProductCard
            key={product._id}
            product={product}
            priority={index < 4}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (pageNum) => (
              <Link
                key={pageNum}
                href={`/products?page=${pageNum}${sort ? `&sort=${sort}` : ""}`}
                className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                  pageNum === page
                    ? "bg-green-600 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-green-600"
                }`}
              >
                {pageNum}
              </Link>
            ),
          )}
        </div>
      )}
    </div>
  );
}
