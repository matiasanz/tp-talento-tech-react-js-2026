import { NavLink, Link } from "react-router-dom"
import paths from "../../../router/paths"
import { UserRole } from "../../../../js/domain/users"
import { useSessionUser } from "../../../context/session"
import { useCart } from "../../../context/cart"
import "./Navbar.css"
import { withPreventDefault } from "../../utils"

const { HOME, ABOUT, CART, ADMIN } = paths

export default ({ onLogin }) => {
    const { user } = useSessionUser()
    const cart = useCart()
    
    const onClickLogin = withPreventDefault(onLogin)
    const itemsCount = cart?.items?.length ?? 0

    return (
        <nav className="text-gray-300">
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <NavLink to={HOME} end className="navlink">
                    Cartelera
                </NavLink>

                <NavLink to={CART} className="navlink inline-flex items-center gap-2">
                    <span>Carrito</span>
                    {itemsCount > 0 && (
                        <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {itemsCount}
                        </span>
                    )}
                </NavLink>

                <NavLink to={ABOUT} className="navlink">
                    Acerca de
                </NavLink>

                <div className="sm:ml-auto flex items-center gap-3 pl-3 sm:pl-5 sm:border-l sm:border-gray-800">
                    {user.role === UserRole.ADMIN && (
                        <Link 
                            to={ADMIN} 
                            className="px-3.5 py-2 rounded-lg text-sm font-medium bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition"
                        >
                            Administración
                        </Link>
                    )}

                    {user.isLoaded && (
                        !user.exists ? (
                            <button
                                onClick={onClickLogin}
                                className="px-3.5 py-2 rounded-lg text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-sm"
                            >
                                Iniciar sesión
                            </button>
                        ) : (
                            <button
                                onClick={onClickLogin}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-gray-800 text-gray-200 border border-gray-700 hover:bg-gray-700 hover:text-white transition"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                                <span>Sesión</span>
                            </button>
                        )
                    )}
                </div>
            </div>
        </nav>
    )
}
