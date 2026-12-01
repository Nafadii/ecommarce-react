import { catalogService } from "@/services/catalog.service";
import Image from "next/image";
import Link from "next/link";

export default async function CategoriesPage() {
  const res = await catalogService.getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Categories</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {res.data.map((cat) => (
          <Link
            key={cat._id}
            href={`/categories/${cat._id}`}
            className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-green-300 transition"
          >
            <div className="relative w-full h-48 bg-gray-50">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-4 text-center">
              <h2 className="font-semibold text-gray-900 group-hover:text-green-600 transition">
                {cat.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
