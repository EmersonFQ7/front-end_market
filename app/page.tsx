import Link from 'next/link';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProducts(): Promise<Product[]> {
    try {
        const res = await fetch(`${API_URL}/products`, {
            cache: 'no-store',
        });

        if (!res.ok) return [];

        const data: ApiResponse<Product[]> = await res.json();
        return data.success ? data.data : [];
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export default async function HomePage() {
    const products = await getProducts();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10">
                <h1 className="text-4xl font-black tracking-tight text-gray-900">
                    Descubre Productos
                </h1>
                <p className="text-gray-500 mt-2 text-lg">Explora nuestro catálogo completo de tecnologías disponibles.</p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-gray-400 text-lg font-medium">No hay productos disponibles por el momento.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                        >
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                                    {product.nombre}
                                </h2>
                                {product.descripcion && (
                                    <p className="text-gray-500 text-sm line-clamp-3 mb-4 leading-relaxed">
                                        {product.descripcion}
                                    </p>
                                )}
                            </div>
                            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                                <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Precio</span>
                                <p className="text-xl font-black text-indigo-600 bg-indigo-50/70 px-3 py-1 rounded-xl">
                                    S/ {Number(product.precio).toFixed(2)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}