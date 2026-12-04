import Link from "./Link"
import paths from "../../../router/paths"
import { UserRole } from "../../../../js/domain/users"
import { useSessionUser } from "../../../context/session"
import { useCart } from "../../../context/cart"
import { withPreventDefault } from "../../utils"
import "./Navbar.css"

const { HOME, ABOUT, CART, ADMIN } = paths

export default ({ onLogin }) => {
    const { user } = useSessionUser()
    const cart = useCart()

    const onClickLogin = withPreventDefault(onLogin)
    const itemsCount = cart?.items?.length ?? 0

    return (
        <nav className="fixed bottom-0 inset-x-0 z-50 bg-gray-900/95 backdrop-blur border-t border-gray-800 px-2 py-2 text-gray-300 md:static md:bg-transparent md:backdrop-blur-none md:border-0 md:p-0">
            <div className="max-w-7xl mx-auto flex items-center justify-around md:justify-start md:gap-5">
                {user.role === UserRole.ADMIN && (
                    <Link
                        to={ADMIN}
                        className="navlink text-xs sm:text-sm px-2.5 py-2 md:border-r md:border-gray-800 md:pr-5 md:rounded-r-none"
                    >
                        Admin
                    </Link>
                )}

                <Link to={HOME} className="navlink text-xs sm:text-sm px-2.5 py-2">
                    Cartelera
                </Link>

                <Link to={CART} className="navlink text-xs sm:text-sm px-2.5 py-2 inline-flex items-center gap-1.5">
                    <span>Carrito</span>
                    {itemsCount > 0 && (
                        <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {itemsCount}
                        </span>
                    )}
                </Link>

                <Link to={ABOUT} className="navlink text-xs sm:text-sm px-2.5 py-2">
                    Acerca de
                </Link>

                <div className="flex items-center gap-2 md:ml-auto md:pl-5 md:border-l md:border-gray-800">
                    {user.isLoaded && (
                        !user.exists ? (
                            <button
                                onClick={onClickLogin}
                                className="px-3 py-1.5 md:px-3.5 md:py-2 rounded-lg text-xs sm:text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-sm"
                            >
                                Ingresar
                            </button>
                        ) : (
                            <button
                                onClick={onClickLogin}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 md:px-3.5 md:py-2 rounded-lg text-xs sm:text-sm font-medium bg-gray-800 text-gray-200 border border-gray-700 hover:bg-gray-700 hover:text-white transition"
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
