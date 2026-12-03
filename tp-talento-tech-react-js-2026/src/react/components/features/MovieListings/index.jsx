import { useEffect, useState, useCallback } from "react"
import { Link } from "react-router-dom"
import paths from "../../../router/paths"
import moviesRepo, { OrderBy_ReleaseDate } from "../../../../js/repositories/movies_read_repo"
import { useErrorHandler } from "../../../context/error_handler"
import Loading from "../../Loading"
import { formatDuration } from "../../../../js/domain/formatters"
import Pagination from "../../Pagination"

export default function MoviesList() {
    const [movies, setMovies] = useState([])
    const { handleError } = useErrorHandler()
    const [searchValue, setSearchValue] = useState("")
    const [canFetchNext, setCanFetchNext] = useState(true)

    const limitPerPage = 1

    const fetchMovies = useCallback((query, lastElement) => {
        const trimmed = query.trim()

        if (trimmed !== "") {
            setCanFetchNext(false)
            moviesRepo.findByText(trimmed)
                .then(setMovies)
                .catch(handleError)
            return
        }

        const pagination = {
            limit: limitPerPage + 1,
            orderBy: OrderBy_ReleaseDate,
            startAfter: lastElement?.releaseDate
        }

        moviesRepo.findAll(pagination)
            .then(fetchedMovies => {
                const hasMore = fetchedMovies.length > limitPerPage
                setCanFetchNext(hasMore)

                if (hasMore) {
                    fetchedMovies.pop()
                }

                setMovies(prevMovies =>
                    lastElement === null ? fetchedMovies : [...prevMovies, ...fetchedMovies]
                )
            })
            .catch(handleError)
    }, [handleError])

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchMovies(searchValue, null)
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [searchValue, fetchMovies])

    return (
        <Loading isLoaded={movies.length > 0 || searchValue !== ""}>
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-12">
                {/* Barra de búsqueda */}
                <form onSubmit={e => e.preventDefault()} className="mb-8 max-w-md">
                    <input
                        type="search"
                        placeholder="Buscar película por título..."
                        value={searchValue}
                        onChange={({ target: { value } }) => setSearchValue(value)}
                        className="w-full bg-gray-900 text-gray-100 placeholder-gray-400 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                    />
                </form>

                {/* Grilla paginada */}
                <Pagination
                    alt={
                        <p className="text-center text-gray-400 py-12">
                            Ninguna película coincide con su búsqueda.
                        </p>
                    }
                    elements={movies}
                    onFetchNext={(lastElement) => fetchMovies(searchValue, lastElement)}
                    canFetchNext={canFetchNext}
                >
                    {m => (
                        <Link
                            to={paths.PRODUCT(m.id)}
                            className="w-full group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md hover:border-indigo-500/60 hover:shadow-indigo-950/30 transition flex flex-col"
                        >
                            <MovieEntry {...m} />
                        </Link>
                    )}
                </Pagination>
            </section>
        </Loading>
    )
}

export const MovieEntry = ({ title, poster, durationMinutes }) => (
    <>
        <div className="aspect-[2/3] w-full overflow-hidden bg-gray-800">
            <img
                src={poster || "/assets/placeholders/movie-poster.jpg"}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
        </div>

        <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
            <h3 className="font-semibold text-gray-100 text-sm sm:text-base line-clamp-2 group-hover:text-indigo-400 transition-colors">
                {title}
            </h3>
            <p className="text-xs text-gray-400 flex items-center gap-1.5">
                <span>⏱</span>
                <span>{formatDuration(durationMinutes)}</span>
            </p>
        </div>
    </>
)
