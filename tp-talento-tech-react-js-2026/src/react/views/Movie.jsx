import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { MovieEntry } from '../components/features/MovieListings'

import paths from "../router/paths"
import { useErrorHandler } from "../context/error_handler"

import { useCart } from "../context/cart"
import { ShowingItem } from "../../js/domain/cart"

import { SeatMap } from "../components/features/SeatMap"
import Loading from "../components/Loading"

import moviesRepo from "../../js/repositories/movies_read_repo"
import showingsRepo from "../../js/repositories/showings_read_repo"

import { formatDateTime } from "../../js/domain/formatters"

export default () => {
    const { handleError } = useErrorHandler()
    const { productId } = useParams()
    const [movie, setMovie] = useState(null)
    const [showings, setShowings] = useState([])

    useEffect(() => {
        setMovie(null)
        setShowings([])

        Promise.all([
            moviesRepo.findById(productId),
            showingsRepo.findByMovieId(productId)
        ])
            .then(([fetchedMovie, fetchedShowings]) => {
                setMovie(fetchedMovie)
                setShowings(fetchedShowings)
            })
            .catch(handleError)
    }, [productId, handleError])

    return (
        <Loading isLoaded={Boolean(movie)}>
            {() => (
                <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 text-gray-100">
                    <div className="flex flex-col md:flex-row gap-8 items-start bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <div className="w-full max-w-[240px] mx-auto md:mx-0 shrink-0 bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-md">
                            <MovieEntry {...movie} />
                        </div>

                        <div className="flex-1 space-y-6">
                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                                    Sinopsis
                                </h2>
                                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                    {movie.summary}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3">
                                    Reparto
                                </h2>
                                <ul className="flex flex-wrap gap-2">
                                    {movie.cast.map(({ name, lastName }, index) => (
                                        <li
                                            key={index}
                                            className="bg-gray-800/80 border border-gray-700 text-gray-200 text-xs px-3 py-1.5 rounded-full"
                                        >
                                            {name} {lastName}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Bloque inferior: Selección de función y butacas */}
                    <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-lg font-semibold text-gray-100 mb-4">
                            Funciones disponibles
                        </h2>
                        <BuyTicketsForm movie={movie} showings={showings} />
                    </div>
                </section>
            )}
        </Loading>
    )
}

function BuyTicketsForm({ movie, showings }) {
    const [selectedShowingId, setSelectedShowingId] = useState(null)
    const navigate = useNavigate()
    const cart = useCart()

    const findShowing = showingId => showings.find(({ id }) => showingId === id)
    const onConfirmPurchase = seats => onClickAddTicketToCart(cart, movie, findShowing(selectedShowingId), seats, navigate)
    const previousSelectedSeats = showingId => cart.getItem(showingId)?.seats ?? []

    if (!showings.length) {
        return (
            <p className="text-gray-400 text-sm py-4">
                Actualmente no hay funciones disponibles para esta película.
            </p>
        )
    }

    return (
        <form className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {showings.map(({ id, dateTime }) => {
                    const isSelected = selectedShowingId === id
                    return (
                        <label
                            key={`showing-${id}`}
                            htmlFor={`showing-${id}-input`}
                            className={`cursor-pointer flex items-center gap-3 p-3.5 rounded-xl border text-sm font-medium transition ${
                                isSelected
                                    ? "bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-sm"
                                    : "bg-gray-950/60 border-gray-800 text-gray-300 hover:border-gray-700"
                            }`}
                        >
                            <input
                                type="radio"
                                id={`showing-${id}-input`}
                                name="showingSelection"
                                value={id}
                                checked={isSelected}
                                onChange={onChangeSelectedShowing(setSelectedShowingId)}
                                className="accent-indigo-500"
                            />
                            <span>{formatDateTime(dateTime)}</span>
                        </label>
                    )
                })}
            </div>

            {selectedShowingId && (
                <div className="pt-6 border-t border-gray-800">
                    <SeatMap
                        key={selectedShowingId}
                        showing={findShowing(selectedShowingId)}
                        previousSelectedSeats={previousSelectedSeats(selectedShowingId)}
                        onConfirmPurchase={onConfirmPurchase}
                    />
                </div>
            )}
        </form>
    )
}

function onClickAddTicketToCart(cart, movie, selectedShowing, seats, navigate) {
    cart.addItem(new ShowingItem(movie, selectedShowing, seats))
    navigate(paths.CART)
}

const onChangeSelectedShowing = (setSelectedShowing) => ({ target: { value } }) => {
    setSelectedShowing(value)
}
