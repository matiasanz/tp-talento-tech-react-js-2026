import Footer from "./Footer";
import Header from "./Header";
import './index.css'

export default ({ children }) => (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-gray-900 text-gray-300 border-b border-gray-800 shadow-md mb-6">
            <Header />
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-12">
            {children}
        </main>

        <footer className="bg-gray-900 text-gray-300 p-6 pb-20 md:pb-6 border-t border-gray-800 mt-auto">
            <Footer />
        </footer>

    </div>
)
