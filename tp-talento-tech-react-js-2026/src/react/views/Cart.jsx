import { useCart } from "../context/cart"
import { Purchase } from "../../js/domain/purchases"
import PurchaseRepo from "../../js/repositories/purchase_write_repo"
import { useState, useEffect } from "react"
import { withPreventDefault } from "../components/utils"
import { onAuthStateChange, useSessionUser } from "../context/session"
import Item from "../components/features/Items"
import paths from "../router/paths"
import { useNavigate } from "react-router-dom"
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

    return cart.items.length > 0 ? (
        <>
            <ul>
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

            {!user.isLoaded ? (
                "Verificando sesión..."
            ) : !user.exists ? (
                <p>Aún no has iniciado sesión, hazlo para poder confirmar la compra.</p>
            ) : (
                <div>
                    <button
                        type="button"
                        onClick={onClickConfirmPurchase}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Procesando compra..." : "Confirmar Compra"}
                    </button>
                    <p>{message}</p>
                </div>
            )}

            <button
                type="button"
                onClick={() => onClickClearCart(cart)}
                disabled={isSubmitting}
            >
                <img src="/assets/icons/delete.svg" alt="Vaciar carrito" />
                Vaciar carrito
            </button>
        </>
    ) : (
        <p>Aún no has marcado ningún item. ¿Qué esperas?</p>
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
