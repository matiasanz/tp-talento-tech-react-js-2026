import Footer from "./Footer";
import Header from "./Header";
import './index.css'

export default ({children}) => (
    <>
        <header className="bg-gray-900 text-gray-300 border-b border-gray-800 shadow-md mb-6">
            <Header></Header>
        </header>
        <main>
            {children}
        </main>
       <footer className="bg-gray-900 text-gray-300 p-6">
            <Footer></Footer>
        </footer>
    </>
)
