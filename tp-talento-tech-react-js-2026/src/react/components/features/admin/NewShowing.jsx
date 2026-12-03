import { useState, useEffect } from "react"
import { updateAttributes, withPreventDefault } from "../../utils"
import moviesRepo from "../../../../js/repositories/movies_read_repo"
import { useErrorHandler } from "../../../context/error_handler"
import auditoriumsRepo from "../../../../js/repositories/static_json/auditoriums_read_repo"
import showingsRepo from "../../../../js/repositories/showings_create_repo"
import { Showing } from "../../../../js/domain/showings"

const inputClass =
    "w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"

const labelClass = "block text-xs font-medium text-gray-300 mb-1.5"

export default function NewShowing() {
    const [movies, setMovies] = useState([])
    const [auditoriums, setAuditoriums] = useState([])

    const [showing, setShowing] = useState(new Draft())
    const onChangeInputValue = updateAttributes(setShowing)

    const { handleError } = useErrorHandler()

    useEffect(() => {
        moviesRepo.findAll()
            .then(setMovies)
            .catch(handleError)

        auditoriumsRepo.findAll()
            .then(setAuditoriums)
            .catch(handleError)
    }, [])

    const onSubmit = withPreventDefault(() => {
        const movie = movies.find(a => a.id === showing.movieId)
        if (!movie) {
            handleError(new Error("movie not found"))
            return
        }

        const auditorium = auditoriums.find(a => a.id == showing.auditoriumId)
        if (!auditorium) {
            handleError(new Error("auditorium not found"))
            return
        }

        showingsRepo.insert(
            new Showing({
                dateTime: showing.dateTime,
                movieId: movie.id,
                auditorium,
                soldSeats: []
            }, { skipId: true })
        ).then(() => {
            setShowing(new Draft())
        })
    })

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label htmlFor="movieId" className={labelClass}>
                    Película
                </label>
                <select
                    required
                    id="movieId"
                    name="movieId"
                    value={showing.movieId}
                    onChange={onChangeInputValue}
                    className={inputClass}
                >
                    <option hidden value="">
                        Selecciona una película...
                    </option>
                    {movies.map((movie) => (
                        <option key={movie.id} value={movie.id} className="bg-gray-950 text-gray-100">
                            {movie.title}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="auditoriumId" className={labelClass}>
                        Sala
                    </label>
                    <select
                        required
                        id="auditoriumId"
                        name="auditoriumId"
                        value={showing.auditoriumId}
                        onChange={onChangeInputValue}
                        className={inputClass}
                    >
                        <option hidden value="">
                            Selecciona una sala...
                        </option>
                        {auditoriums.map((auditorium) => (
                            <option key={auditorium.id} value={auditorium.id} className="bg-gray-950 text-gray-100">
                                {auditorium.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="dateTime" className={labelClass}>
                        Fecha
                    </label>
                    <input
                        required
                        id="dateTime"
                        name="dateTime"
                        type="datetime-local"
                        value={showing.dateTime}
                        onChange={onChangeInputValue}
                        className={`${inputClass} [color-scheme:dark]`}
                    />
                </div>
            </div>

            <div className="pt-2">
                <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 cursor-pointer transition shadow-sm"
                >
                    Crear Función
                </button>
            </div>
        </form>
    )
}

class Draft {
    constructor(movieId = "", auditoriumId = "", dateTime = "") {
        this.movieId = movieId
        this.auditoriumId = auditoriumId
        this.dateTime = dateTime
    }
}
