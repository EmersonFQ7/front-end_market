import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/" className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                        ProductStore<span className="text-indigo-600">.</span>
                    </Link>
                    
                    <div className="flex gap-6 items-center">
                        <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors">
                            Tienda
                        </Link>
                        <Link href="/admin" className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/20 transition-all duration-200">
                            Panel Admin
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}