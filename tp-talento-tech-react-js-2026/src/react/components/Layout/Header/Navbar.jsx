import { Link } from "react-router-dom"
import paths from "../../../router/paths"
import { UserRole } from "../../../../js/domain/users"
import { useSessionUser } from "../../../context/session"
import "./Navbar.css"
import { withPreventDefault } from "../../utils"

const { HOME, ABOUT, CART, ADMIN } = paths

export default ({onLogin}) => {
    const { user } = useSessionUser()
    
    const onClickLogin = withPreventDefault(onLogin)

    return (
        <nav className="bg-gray-900 text-gray-300 px-4 sm:px-6 py-3 mb-5 border-b border-gray-800 shadow-md">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 sm:gap-4">
                {/* Enlaces principales (izquierda) */}
                <Link to={HOME} className="navlink">
                    Inicio
                </Link>
                <Link to={ABOUT} className="navlink">
                    Acerca de
                </Link>
                <Link to={CART} className="navlink">
                    Carrito
                </Link>

                {/* Acciones de usuario (derecha) */}
                <div className="sm:ml-auto flex items-center gap-2 sm:gap-3">
                    {user.role === UserRole.ADMIN && (
                        <Link 
                            to={ADMIN} 
                            className="px-3 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition"
                        >
                            Administración
                        </Link>
                    )}

                    {!user.exists && user.isLoaded ? (
                        <button onClick={onClickLogin}
                            className="px-3 py-2 rounded-md text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition"
                        >
                            Iniciar sesión
                        </button>
                    ) : (
                        <span className="text-sm text-gray-400">
                            Hola, {user.name || "Usuario"}
                        </span>
                    )}
                </div>
            </div>
        </nav>
    )
}
