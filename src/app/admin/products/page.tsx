import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";

const products = [
  {
    id: "1",
    name: "FC Barcelona Home Jersey 2025/26",
    slug: "barcelona-home-jersey-2526",
    price: 89.99,
    brand: "Nike",
    category: "jersey",
    images: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500"],
    inStock: true,
  },
  {
    id: "2",
    name: "Real Madrid Away Jersey 2025/26",
    slug: "real-madrid-away-jersey-2526",
    price: 84.99,
    brand: "Adidas",
    category: "jersey",
    images: ["https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=500"],
    inStock: true,
  },
  {
    id: "3",
    name: "Nike Mercurial Superfly 10",
    slug: "nike-mercurial-superfly-10",
    price: 249.99,
    brand: "Nike",
    category: "shoes",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
    inStock: true,
  },
  {
    id: "4",
    name: "Adidas UCL Ball 2026",
    slug: "adidas-ucl-ball-2026",
    price: 49.99,
    brand: "Adidas",
    category: "accessories",
    images: ["https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500"],
    inStock: true,
  },
];

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Products</h1>
          <p className="text-gray-500">{products.length} products total</p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-600 transition flex items-center gap-2 whitespace-nowrap"
        >
          <Plus size={20} /> Add New Product
        </Link>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-sm text-gray-900">{product.name}</div>
                    <div className="text-xs text-gray-500">{product.brand}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-lg font-bold text-green-700">
                      ${product.price}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {product.inStock ? (
                      <span className="text-green-600 font-semibold text-sm">In Stock</span>
                    ) : (
                      <span className="text-red-500 font-semibold text-sm">Out of Stock</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-xs rounded-full capitalize">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-blue-600 hover:text-blue-900 text-sm font-medium p-2 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit size={16} />
                    </Link>
                    <button className="text-red-600 hover:text-red-900 text-sm font-medium p-2 hover:bg-red-50 rounded-lg transition">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
