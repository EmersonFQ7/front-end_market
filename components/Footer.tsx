export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <p className="text-center text-sm text-gray-400 font-medium">
                    &copy; {new Date().getFullYear()} ProductStore. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}