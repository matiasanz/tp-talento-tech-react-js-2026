import Footer from "./Footer";
import Header from "./Header";
import './index.css'

export default ({children}) => (
    <>
        <header>
            <Header></Header>
        </header>
        <main>
            {children}
        </main>
       <footer>
            <Footer></Footer>
        </footer>
    </>
)
