import { Link } from "react-router-dom"
import paths from "../../../router/paths"
import { UserRole } from "../../../../js/domain/users"
import { useSessionUser } from "../../../context/session"
import "./Navbar.css"
import { withPreventDefault } from "../../utils"

const { HOME, ABOUT, CART, ADMIN } = paths

export default ({ onLogin }) => {
    const { user } = useSessionUser()
    
    const onClickLogin = withPreventDefault(onLogin)

    return (
        <nav className="text-gray-300">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <Link to={HOME} className="navlink">
                    Inicio
                </Link>
                <Link to={ABOUT} className="navlink">
                    Acerca de
                </Link>
                <Link to={CART} className="navlink">
                    Carrito
                </Link>

                <div className="sm:ml-auto flex items-center gap-2 sm:gap-3">
                    {user.role === UserRole.ADMIN && (
                        <Link 
                            to={ADMIN} 
                            className="px-3 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition"
                        >
                            Administración
                        </Link>
                    )}

                    {user.isLoaded && (
                        !user.exists ? (
                            <button
                                onClick={onClickLogin}
                                className="px-3 py-2 rounded-md text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer transition"
                            >
                                Iniciar sesión
                            </button>
                        ) : (
                            <button
                                onClick={onClickLogin}
                                className="px-3 py-2 rounded-md text-sm font-medium bg-slate-800 text-white border border-slate-700 hover:bg-slate-700 cursor-pointer transition"
                            >
                                Sesión
                            </button>
                        )
                    )}
                </div>
            </div>
        </nav>
    )
}
