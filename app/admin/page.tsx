'use client';

import { useState, useEffect } from 'react';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        nombre: '',
        precio: '',
        descripcion: '',
    });
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${API_URL}/products`);
            const data: ApiResponse<Product[]> = await res.json();
            if (data.success) setProducts(data.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId 
            ? `${API_URL}/products/${editingId}` 
            : `${API_URL}/products`;
        const method = editingId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nombre: formData.nombre,
                    precio: parseFloat(formData.precio),
                    descripcion: formData.descripcion || undefined,
                }),
            });

            if (res.ok) {
                setFormData({ nombre: '', precio: '', descripcion: '' });
                setEditingId(null);
                fetchProducts();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleEdit = (product: Product) => {
        setFormData({
            nombre: product.nombre,
            precio: product.precio.toString(),
            descripcion: product.descripcion || '',
        });
        setEditingId(product.id);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Estás seguro de eliminar este producto?')) return;

        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) fetchProducts();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleCancel = () => {
        setFormData({ nombre: '', precio: '', descripcion: '' });
        setEditingId(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-md font-bold text-gray-400 animate-pulse">Cargando panel de administración...</div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">
                    Administración de Inventario
                </h1>
                <p className="text-gray-500 mt-1">Agrega, modifica o da de baja artículos del sistema de manera inmediata.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Formulario */}
                <div className="lg:col-span-1">
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${editingId ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                            {editingId ? 'Modificar Registro' : 'Nuevo Registro'}
                        </h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                                    Nombre del Producto
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Ej. Teclado Mecánico"
                                    value={formData.nombre}
                                    onChange={(e) =>
                                        setFormData({ ...formData, nombre: e.target.value })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-gray-900 placeholder-gray-400 text-sm font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                                    Precio de Venta (S/)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    placeholder="0.00"
                                    value={formData.precio}
                                    onChange={(e) =>
                                        setFormData({ ...formData, precio: e.target.value })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-gray-900 placeholder-gray-400 text-sm font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                                    Descripción Breve
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Detalles sobre características, componentes..."
                                    value={formData.descripcion}
                                    onChange={(e) =>
                                        setFormData({ ...formData, descripcion: e.target.value })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-gray-900 placeholder-gray-400 text-sm font-medium resize-none"
                                />
                            </div>

                            <div className="flex gap-2.5 pt-2">
                                <button
                                    type="submit"
                                    className={`flex-1 text-white text-sm font-semibold py-2.5 rounded-xl transition-all shadow-sm ${
                                        editingId 
                                            ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10' 
                                            : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/10'
                                    }`}
                                >
                                    {editingId ? 'Guardar Cambios' : 'Registrar'}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="px-4 py-2.5 border border-gray-200 bg-white text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors text-gray-500"
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* Tabla de Datos */}
                <div className="lg:col-span-2">
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-50/70 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                            Producto
                                        </th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                            Precio base
                                        </th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">
                                            Operaciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {products.length === 0 ? (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-10 text-center text-sm font-medium text-gray-400">
                                                No hay registros cargados. Crea uno nuevo desde el panel izquierdo.
                                            </td>
                                        </tr>
                                    ) : (
                                        products.map((product) => (
                                            <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-4 text-sm font-bold text-gray-800">
                                                    {product.nombre}
                                                </td>
                                                <td className="px-6 py-4 text-sm font-semibold text-gray-600">
                                                    S/ {Number(product.precio).toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-right space-x-1.5 whitespace-nowrap">
                                                    <button
                                                        onClick={() => handleEdit(product)}
                                                        className="bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-amber-100 transition-colors"
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(product.id)}
                                                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}