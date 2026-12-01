import { catalogService } from "@/services/catalog.service";
import ProductDetailsView from "@/components/ProductDetailsView";
import ProductCard from "@/components/ProductCard";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productRes = await catalogService.getProductById(id);
  const product = productRes.data;

  const relatedRes = await catalogService.getProducts(
    `category[in]=${product.category._id}&limit=4`,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <ProductDetailsView product={product} />

      {relatedRes.data.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {relatedRes.data
              .filter((p) => p._id !== product._id)
              .slice(0, 4)
              .map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
