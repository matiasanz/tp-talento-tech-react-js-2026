import { useState, useRef } from "react"
import { MovieDraft, PersonDraft } from "../../../../js/domain/movie"
import imagesRepo from "../../../../js/repositories/images_repo"
import moviesRepo from "../../../../js/repositories/movies_write_repo"
import { useNavigate } from "react-router-dom"
import paths from "../../../router/paths"
import { updateAttributes } from "../../utils"

export default () => {
    const [movie, setMovie] = useState(() => new MovieDraft())
    const [resultMessage, setResultMessage] = useState('')
    const nextPersonId = useRef(2)
    const navigate = useNavigate()

    const onSubmitForm = event => sendValue(event, movie, setResultMessage, navigate)
    const onChangeInputValue = updateAttributes(setMovie)

    return (
        <>
            <form onSubmit={onSubmitForm}>
                <label htmlFor="title">Título</label>
                <input required
                    placeholder="Título..." 
                    id="title" name="title"
                    type="text" value={movie.title}
                    onChange={onChangeInputValue}
                />

                <label htmlFor="summary">Resumen</label>
                <textarea required
                    placeholder="Había una vez..."
                    id="summary" name="summary"
                    value={movie.summary}
                    onChange={onChangeInputValue}
                />

                <label htmlFor="durationMinutes">Duración</label>
                <input min="00:01"
                    id="durationMinutes" name="durationMinutes"
                    type="time" value={movie.durationMinutes}
                    onChange={onChangeInputValue}
                />

                <label htmlFor="poster">Imagen:</label>
                <input required
                    id="poster" name="poster"
                    type="file" accept="image/*"
                    onChange={updateFile(setMovie)}
                />

                <FormCast 
                    cast={movie.cast} 
                    setMovie={setMovie} 
                    nextPersonId={nextPersonId} 
                />

                <input type="submit" value="Enviar"/>
            </form>

            <p>{resultMessage}</p>
        </>
    )
}

function FormCast({ cast = [], setMovie, nextPersonId }) {
    const onAddCast = () => addCastMember(setMovie, nextPersonId)
    const onChangeCast = (id) => updateCastMember(setMovie, id)
    const onRemoveCast = (id) => removeCastMember(setMovie, id)

    return (
        <fieldset>
            <legend>Reparto</legend>

            <button type="button" onClick={onAddCast}>
                + Agregar actor
            </button>

            <div>
                <table>
                    {cast.length === 0 ? (
                        <tbody>
                            <tr>
                                <td colSpan={4}>No hay actores cargados en el reparto.</td>
                            </tr>
                        </tbody>
                    ) : (
                        <>
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Apellido</th>
                                    <th>Incluir película en resultados de búsqueda por actor</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {cast.map((member) => (
                                    <tr key={member.id}>
                                        <td>
                                            <input
                                                required
                                                placeholder="Nombre..."
                                                name="name"
                                                type="text"
                                                value={member.name}
                                                onChange={onChangeCast(member.id)}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                required
                                                placeholder="Apellido..."
                                                name="lastName"
                                                type="text"
                                                value={member.lastName}
                                                onChange={onChangeCast(member.id)}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                type="checkbox"
                                                name="includeInSearch"
                                                aria-label={`Incluir a ${member.name || 'actor'} ${member.lastName || ''} en resultados de búsqueda`.trim()}
                                                checked={member.includeInSearch}
                                                onChange={onChangeCast(member.id)}
                                            />
                                        </td>
                                        <td>
                                            <button type="button" onClick={() => onRemoveCast(member.id)}>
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
                <button type="button" onClick={onAddCast}>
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

function updateFile(setState) {
    return async (event) => {
        const { target: { name, files } } = event
        const result = await imagesRepo.saveImage(files[0])
            
        setState(current => ({
            ...current,
            [name]: result.data.url
        }))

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