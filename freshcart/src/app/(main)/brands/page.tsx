import { catalogService } from "@/services/catalog.service";
import Image from "next/image";
import Link from "next/link";

export default async function BrandsPage() {
  const res = await catalogService.getBrands();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Brands</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {res.data.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="group bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-green-300 transition text-center"
          >
            <div className="relative w-full h-32 mb-3">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-contain group-hover:scale-105 transition duration-300"
              />
            </div>
            <h2 className="font-semibold text-gray-900 group-hover:text-green-600 transition">
              {brand.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
