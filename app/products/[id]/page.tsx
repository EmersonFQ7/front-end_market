import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`${API_URL}/products/${id}`, {
            cache: 'no-store',
        });

        if (!res.ok) return null;

        const data: ApiResponse<Product> = await res.json();
        return data.success ? data.data : null;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
}

export default async function ProductDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link
                href="/"
                className="inline-flex items-center gap-2 mb-6 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors group"
            >
                <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Volver al catálogo
            </Link>

            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                <div className="border-b border-gray-100 pb-6 mb-6">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-3">
                        {product.nombre}
                    </h1>
                    <div className="inline-block text-3xl font-black text-indigo-600 bg-indigo-50/60 px-4 py-1.5 rounded-2xl">
                        S/ {Number(product.precio).toFixed(2)}
                    </div>
                </div>

                {product.descripcion && (
                    <div className="mb-8">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            Descripción del artículo
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            {product.descripcion}
                        </p>
                    </div>
                )}

                <div className="pt-6 border-t border-gray-100 flex justify-between text-xs font-semibold text-gray-400">
                    <span>Garantía oficial e IVA incluido</span>
                    <span>ID Producto: #{product.id}</span>
                </div>
            </div>
        </div>
    );
}