import { Link } from "react-router-dom"
import paths from "../../../router/paths"
import { UserRole } from "../../../../js/domain/users"
import { useSessionUser } from "../../../context/session"
const { HOME, ABOUT, CART, ADMIN } = paths

import "./Navbar.css"

export default () => {
    const { user } = useSessionUser()
    
    return (
        <nav className="bg-gray-900 text-gray-300 px-4 sm:px-6 py-3 mb-5 border-b border-gray-800 shadow-md">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 sm:gap-4">
                <Link to={HOME} className="navlink">
                    Inicio
                </Link>
                <Link to={ABOUT} className="navlink">
                    Acerca de
                </Link>
                <Link to={CART} className="navlink">
                    Carrito
                </Link>
                { 
                    user.role === UserRole.ADMIN && (
                        <Link to={ADMIN} className="sm:ml-auto px-3 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition">
                            Administración
                        </Link>
                    )
                }
            </div>
        </nav>
    )
}
