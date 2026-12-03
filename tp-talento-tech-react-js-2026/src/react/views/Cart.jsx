import { useCart } from "../context/cart"
import { Purchase } from "../../js/domain/purchases"
import PurchaseRepo from "../../js/repositories/purchase_write_repo"
import { useState, useEffect } from "react"
import { withPreventDefault } from "../components/utils"
import { onAuthStateChange, useSessionUser } from "../context/session"
import Item from "../components/features/Items"
import paths from "../router/paths"
import { useNavigate, Link } from "react-router-dom"
import showingsRepo from "../../js/repositories/firebase/showings_update_repo"
import { ShowingItem } from "../../js/domain/cart"

export default () => {
    const cart = useCart()
    const [message, setMessage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const unsubscribe = onAuthStateChange(() => {
            setMessage("")
        })

        return unsubscribe
    }, [])

    const { user } = useSessionUser()

    const onClickConfirmPurchase = withPreventDefault(() => {
        onConfirmPurchase(setMessage, setIsSubmitting, navigate)(user, cart)
    })

    const totalAmount = cart.total ?? cart.items.reduce((acc, item) => acc + (item.totalPrice ?? item.price ?? 0), 0)

    return (
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Tu carrito
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Revisá tus entradas seleccionadas antes de confirmar la compra.
                </p>
            </div>

            {cart.items.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Columna izquierda: Lista de productos */}
                    <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6 shadow-xl text-gray-100">
                        <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-800">
                            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                                {cart.items.length} {cart.items.length === 1 ? "ítem seleccionado" : "ítems seleccionados"}
                            </span>

                            <button
                                type="button"
                                onClick={() => onClickClearCart(cart)}
                                disabled={isSubmitting}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-red-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                <img
                                    src="/assets/icons/delete.svg"
                                    alt=""
                                    className="w-3.5 h-3.5 invert opacity-75"
                                />
                                <span>Vaciar carrito</span>
                            </button>
                        </div>

                        <ul className="divide-y divide-gray-800">
                            {cart.items.map((item, index) => (
                                <Item
                                    key={item.id ?? index}
                                    canEdit={!isSubmitting}
                                    item={item}
                                    cart={cart}
                                    index={index}
                                />
                            ))}
                        </ul>
                    </div>

                    {/* Columna derecha: Resumen y pago */}
                    <aside className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl text-gray-100 lg:sticky lg:top-6 space-y-5">
                        <h2 className="text-lg font-semibold text-gray-100 border-b border-gray-800 pb-3">
                            Resumen de compra
                        </h2>

                        {totalAmount > 0 && (
                            <div className="flex items-baseline justify-between">
                                <span className="text-sm text-gray-400">Total a pagar</span>
                                <span className="text-2xl font-bold text-white">
                                    ${totalAmount.toLocaleString("es-AR")}
                                </span>
                            </div>
                        )}

                        {message && (
                            <p className="bg-red-950/80 border border-red-800 text-red-200 text-xs leading-relaxed px-3.5 py-3 rounded-xl">
                                {message}
                            </p>
                        )}

                        <div className="pt-2">
                            {!user.isLoaded ? (
                                <p className="text-sm text-center text-gray-400 animate-pulse py-2">
                                    Verificando sesión...
                                </p>
                            ) : !user.exists ? (
                                <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-4 text-center space-y-2">
                                    <p className="text-xs text-amber-200">
                                        Aún no has iniciado sesión, hazlo para poder confirmar la compra.
                                    </p>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={onClickConfirmPurchase}
                                    disabled={isSubmitting}
                                    className="w-full py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-950/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                >
                                    {isSubmitting ? "Procesando compra..." : "Confirmar Compra"}
                                </button>
                            )}
                        </div>
                    </aside>
                </div>
            ) : (
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center shadow-xl space-y-4">
                    <p className="text-gray-300 text-base">
                        Aún no has marcado ningún item. ¿Qué esperas?
                    </p>
                    <Link
                        to="/"
                        className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
                    >
                        Explorar cartelera
                    </Link>
                </div>
            )}
        </section>
    )
}

const onConfirmPurchase = (setMessage, setIsSubmitting, navigate) => (user, cart, dateTime = new Date()) => {
    if (!user.exists) {
        setMessage("Primero debe iniciar sesión")
        return
    }

    setIsSubmitting(true)
    setMessage("")

    const { items } = cart
    const purchase = new Purchase(items, user.id, dateTime)

    const availabilityUpdates = items
        .filter(item => item instanceof ShowingItem)
        .map(item => showingsRepo.updateAvailability(item.showing, item.seats))

    Promise.all([
        PurchaseRepo.insert(purchase),
        ...availabilityUpdates
    ])
        .then(([{ id }]) => {
            cart.clear()
            navigate(paths.PURCHASE(id))
        })
        .catch(err => {
            console.error(err)
            setMessage("Se ha producido un error. Verifique si se realizó la transferencia, reintente y si el problema persiste, comuníquese con la boletería del local.")
        })
        .finally(() => {
            setIsSubmitting(false)
        })
}

function onClickClearCart(cart) {
    cart.clear()
}
