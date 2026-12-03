import { Link } from "react-router-dom"
import paths from "../../router/paths"
import { ShowingItem } from "../../../js/domain/cart"
import { formatDateTime } from "../../../js/domain/formatters"
import { formatRowLabel } from "./SeatMap/utils"

export default ({ canEdit, item, cart, index }) => {
    const id = item.id ?? index

    return (
        <article className="w-full flex gap-4 items-start sm:items-center justify-between">
            {item instanceof ShowingItem ? (
                <ShowingItemDetail {...item} />
            ) : (
                <GenericItemDetail item={item} index={index} />
            )}

            {canEdit && (
                <button
                    type="button"
                    onClick={() => onClickDeleteItem(id, cart)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-red-400 hover:bg-gray-800/80 transition shrink-0"
                >
                    <img
                        src="/assets/icons/delete.svg"
                        alt=""
                        className="w-4 h-4 invert opacity-75"
                    />
                    <span className="hidden sm:inline">Eliminar</span>
                </button>
            )}
        </article>
    )
}

const ShowingItemDetail = ({ movie, showing, seats }) => (
    <div className="flex-1 flex gap-4 items-start sm:items-center min-w-0">
        <Link to={paths.PRODUCT(movie.id)} className="shrink-0 group">
            <img
                src={movie.poster || "/assets/placeholders/movie-poster.jpg"}
                alt={movie.title}
                className="w-16 h-24 object-cover rounded-lg border border-gray-800 bg-gray-800 group-hover:border-indigo-500/60 transition"
            />
        </Link>

        <div className="space-y-1.5 min-w-0">
            <h3 className="font-semibold text-gray-100 text-base truncate">
                <Link
                    to={paths.PRODUCT(movie.id)}
                    className="hover:text-indigo-400 transition-colors"
                >
                    {movie.title}
                </Link>
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="text-indigo-400 font-medium">
                    {formatDateTime(showing.dateTime)}
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-300 font-medium">
                    Sala {showing.auditorium.name}
                </span>
            </div>

            <p className="text-xs text-gray-400 pt-0.5">
                <span className="font-medium text-gray-300">
                    {seats.length} butaca{seats.length > 1 ? "s" : ""}:
                </span>{" "}
                {formatSeats(showing, seats)}
            </p>
        </div>
    </div>
)

const GenericItemDetail = ({ item, index }) => (
    <div className="flex-1 space-y-1 min-w-0">
        <h3 className="font-semibold text-gray-100 text-base truncate">
            {item.title ?? item.name ?? `Ítem #${index + 1}`}
        </h3>
    </div>
)

function onClickDeleteItem(itemId, cart) {
    cart.removeItemById(itemId)
}

function formatSeats(showing, seats) {
    const s = seats.map(s => formatSeatLabel(showing, s))
    let suffix = ""
    if (s.length > 1) {
        const lastSeat = s.pop()
        suffix = " & " + lastSeat
    }

    return s.join(", ") + suffix
}

function formatSeatLabel(showing, seat) {
    const { seatsPerRow } = showing.auditorium
    const row = Math.floor((seat - 1) / seatsPerRow) + 1
    const column = ((seat - 1) % seatsPerRow) + 1
    return `${formatRowLabel(row)}-${column}`
}
