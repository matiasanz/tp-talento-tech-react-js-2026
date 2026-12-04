import { useState, useRef } from "react"
import { MovieDraft, PersonDraft } from "../../../../js/domain/movie"
import imagesRepo from "../../../../js/repositories/images_repo"
import moviesRepo from "../../../../js/repositories/movies_write_repo"
import { useNavigate } from "react-router-dom"
import paths from "../../../router/paths"
import { updateAttributes } from "../../utils"
import { ErrPayloadTooLarge, TimeoutError } from "../../../../js/repositories/netlify_server/images_repo"
const inputClass = "w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
const labelClass = "block text-xs font-medium text-gray-300 mb-1.5"

export default () => {
    const [movie, setMovie] = useState(() => new MovieDraft([ new PersonDraft({ id: 1 }) ]))
    const [resultMessage, setResultMessage] = useState('')
    const nextPersonId = useRef(2)
    const navigate = useNavigate()

    const onSubmitForm = event => sendValue(event, movie, setResultMessage, navigate)
    const onChangeInputValue = updateAttributes(setMovie)

    const onUpdateFile = updateFile(m => {
        setResultMessage('')
        setMovie(m)
    }, err => {
        const msg = 
            err instanceof ErrPayloadTooLarge? "El archivo del poster es demasiado grande."
            : err instanceof TimeoutError? "La subida tardó demasiado. Intenta con una imagen más liviana o revisa tu conexión."
            : "Se produjo un error al crear el archivo. Reintente y si el error persiste, vuelva en unos minutos.";
        
        
        setResultMessage(msg)
    })

    return (
        <div className="space-y-4">
            <form onSubmit={onSubmitForm} className="space-y-4">
                <div>
                    <label htmlFor="title" className={labelClass}>Título</label>
                    <input
                        required
                        placeholder="Título..."
                        id="title"
                        name="title"
                        type="text"
                        value={movie.title}
                        onChange={onChangeInputValue}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="summary" className={labelClass}>Sinopsis</label>
                    <textarea
                        required
                        rows={3}
                        placeholder="Había una vez..."
                        id="summary"
                        name="summary"
                        value={movie.summary}
                        onChange={onChangeInputValue}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="releaseDate" className={labelClass}>Fecha de estreno</label>
                    <input
                        required
                        id="releaseDate"
                        name="releaseDate"
                        type="date"
                        value={movie.releaseDate}
                        onChange={onChangeInputValue}
                        className={inputClass}
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="durationMinutes" className={labelClass}>Duración</label>
                        <input
                            min="00:01"
                            id="durationMinutes"
                            name="durationMinutes"
                            type="time"
                            value={movie.durationMinutes}
                            onChange={onChangeInputValue}
                            className={`${inputClass} [color-scheme:dark]`}
                        />
                    </div>

                    <div>
                        <label htmlFor="poster" className={labelClass}>Imagen:</label>
                        <input
                            required
                            id="poster"
                            name="poster"
                            type="file"
                            accept="image/*"
                            onChange={onUpdateFile}
                            className="w-full text-xs text-gray-400 bg-gray-950 border border-gray-700 rounded-lg p-1.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-indigo-600 file:text-white hover:file:bg-indigo-500 file:cursor-pointer transition"
                        />
                    </div>
                </div>

                <FormCast
                    cast={movie.cast}
                    setMovie={setMovie}
                    nextPersonId={nextPersonId}
                />

                {resultMessage && (
                    <p className="p-3 rounded-lg bg-red-950/50 border border-red-500/30 text-sm text-red-300">
                        {resultMessage}
                    </p>
                )}

                <input
                    type="submit"
                    value="Enviar"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 cursor-pointer transition shadow-sm"
                />
            </form>
        </div>
    )
}

function FormCast({ cast = [], setMovie, nextPersonId }) {
    const onAddCast = () => addCastMember(setMovie, nextPersonId)
    const onChangeCast = (id) => updateCastMember(setMovie, id)
    const onRemoveCast = (id) => removeCastMember(setMovie, id)

    return (
        <fieldset className="border border-gray-800 bg-gray-950/60 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
                <legend className="text-sm font-semibold text-gray-200 px-1">Reparto</legend>
                <button
                    type="button"
                    onClick={onAddCast}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-800 text-indigo-400 border border-gray-700 hover:bg-gray-700 hover:text-indigo-300 transition"
                >
                    + Agregar actor
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-800">
                <table className="w-full text-left border-collapse">
                    {cast.length === 0 ? (
                        <tbody>
                            <tr>
                                <td colSpan={4} className="py-4 px-3 text-center text-xs text-gray-500">
                                    No hay actores cargados en el reparto.
                                </td>
                            </tr>
                        </tbody>
                    ) : (
                        <>
                            <thead className="bg-gray-900/90 border-b border-gray-800 text-[11px] uppercase tracking-wider text-gray-400">
                                <tr>
                                    <th className="py-2.5 px-3">Nombre</th>
                                    <th className="py-2.5 px-3">Apellido</th>
                                    <th className="py-2.5 px-3 text-center">Incluir película en resultados de búsqueda por actor</th>
                                    <th className="py-2.5 px-3"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800 bg-gray-900/40">
                                {cast.map((member) => (
                                    <tr key={member.id}>
                                        <td className="p-2">
                                            <input
                                                required
                                                placeholder="Nombre..."
                                                name="name"
                                                type="text"
                                                value={member.name}
                                                onChange={onChangeCast(member.id)}
                                                className={inputClass}
                                            />
                                        </td>
                                        <td className="p-2">
                                            <input
                                                required
                                                placeholder="Apellido..."
                                                name="lastName"
                                                type="text"
                                                value={member.lastName}
                                                onChange={onChangeCast(member.id)}
                                                className={inputClass}
                                            />
                                        </td>
                                        <td className="p-2 text-center">
                                            <input
                                                type="checkbox"
                                                name="includeInSearch"
                                                aria-label={`Incluir a ${member.name || 'actor'} ${member.lastName || ''} en resultados de búsqueda`.trim()}
                                                checked={member.includeInSearch}
                                                onChange={onChangeCast(member.id)}
                                                className="w-4 h-4 rounded border-gray-700 bg-gray-950 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                            />
                                        </td>
                                        <td className="p-2 text-right">
                                            <button
                                                type="button"
                                                onClick={() => onRemoveCast(member.id)}
                                                className="px-2.5 py-1.5 rounded-md text-xs font-medium text-gray-400 hover:text-red-400 hover:bg-gray-800 transition"
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </>
                    )}
                </table>
            </div>

            {cast.length > 0 && (
                <button
                    type="button"
                    onClick={onAddCast}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-800 text-indigo-400 border border-gray-700 hover:bg-gray-700 hover:text-indigo-300 transition"
                >
                    + Agregar otro actor
                </button>
            )}
        </fieldset>
    )
}


// --- utils ---

function addCastMember(setState, nextPersonId) {
    const newMember = new PersonDraft({ id: nextPersonId.current++ })
    setState(current => ({
        ...current,
        cast: [...(current.cast || []), newMember]
    }))
}

function updateCastMember(setState, id) {
    return (event) => {
        const { target } = event
        const value = target.type === 'checkbox' ? target.checked : target.value

        setState(current => ({
            ...current,
            cast: current.cast.map(member => 
                member.id === id 
                    ? new PersonDraft({ ...member, [target.name]: value }) 
                    : member
            )
        }))
    }
}

function removeCastMember(setState, id) {
    setState(current => ({
        ...current,
        cast: current.cast.filter(member => member.id !== id)
    }))
}

function updateFile(setState, handleError) {
    return async (event) => {
        const { target: { name, files } } = event

        try{
            const result = await imagesRepo.saveImage(files[0])
            setState(current => ({
                ...current,
                [name]: result.data.url
            }))
        } catch(err){
            handleError(err)
        }
    }
}

function sendValue(event, value, setResultMessage, navigate) {  
    event.preventDefault()
    moviesRepo.insert(value)
        .then(({ id }) => navigate(paths.PRODUCT(id)))
        .catch(err => {
            setResultMessage('Se produjo un error: ' + err.message)
        })
}