import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useErrorHandler } from "../context/error_handler"
import { useSessionUser } from "../context/session"
import Loading from "../components/Loading"
import Item from "../components/features/Items"
import purchaseRepo from "../../js/repositories/firebase/purchase_read_repo"
import AuditoriumsRepo from "../../js/repositories/auditoriums_read_repo"
import { NotFoundError } from "../../js/repositories/firebase/client/errors"
import { Showing } from "../../js/domain/showings"
import { UserRole } from "../../js/domain/users"

export default () => {
    const { handleError } = useErrorHandler()
    const { user } = useSessionUser()
    const { purchaseId } = useParams()
    const [purchase, setPurchase] = useState(null)

    useEffect(() => {
        if (!user.isLoaded || !user.role) {
            return
        }

        purchaseRepo.findById(purchaseId)
            .then(async (p) => {
                if (p.userId !== user.id && user.role !== UserRole.ADMIN) {
                    throw new NotFoundError()
                }

                const auditoriumsById = await AuditoriumsRepo.findManyById(
                    p.items.map(getAuditoriumId)
                )

                p.items.forEach(item => {
                    const showing = item.showing
                    showing.auditorium = auditoriumsById.get(getAuditoriumId(item))
                    showing.movieId = item.movie.id
                    item.showing = new Showing(showing)
                })

                return p
            })
            .then(setPurchase)
            .catch(handleError)

    }, [user.isLoaded, user.exists, user.role, purchaseId])

    return (
        <Loading isLoaded={purchase}>
            {purchase && (
                <section className="max-w-3xl mx-auto space-y-6">
                    {/* Encabezado del comprobante */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-md space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                Compra confirmada
                            </span>
                            <span className="text-xs font-mono text-gray-400">
                                ID: {purchase.id ?? purchaseId}
                            </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold text-gray-100">
                            Comprobante de entradas
                        </h2>

                        <p className="text-sm text-indigo-300 bg-indigo-950/50 border border-indigo-500/30 rounded-lg px-4 py-3">
                            Muestre este enlace al ingresar al establecimiento.
                        </p>
                    </div>

                    {/* Detalle de ítems comprados */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-md">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                            Detalle de la compra
                        </h3>

                        <ul className="divide-y divide-gray-800">
                            {purchase.items.map((item, index) => (
                                <li key={item.id ?? index} className="py-4 first:pt-0 last:pb-0">
                                    <Item
                                        canEdit={false}
                                        item={item}
                                        index={index}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}
        </Loading>
    )
}

const getAuditoriumId = item => item.showing.auditorium.id
