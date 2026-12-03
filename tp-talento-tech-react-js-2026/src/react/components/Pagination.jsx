import { useEffect, useState } from "react"
import { withPreventDefault } from "./utils"

export default function Pagination({ onFetchNext, canFetchNext, elements, alt, children }) {
    const [lastElement, setLastElement] = useState(null)
    const [enabledButton, setEnabledButton] = useState(canFetchNext)

    useEffect(() => {
        const elementsSize = elements.length
        if (elementsSize > 0) {
            setLastElement(elements[elementsSize - 1])
            setEnabledButton(canFetchNext)
        }
    }, [elements, canFetchNext])

    const onClickShowMore = withPreventDefault(() => {
        onFetchNext(lastElement)
        setEnabledButton(false)
    })

    return elements.length ? (
        <div className="w-full flex flex-col">
            {/* Grilla responsiva con ancho mínimo de 220px por tarjeta */}
            <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
                {elements.map((e, index) => (
                    <div key={e.id ?? index} className="flex">
                        {children(e)}
                    </div>
                ))}
            </div>

            {/* Botón Mostrar más centrado abajo */}
            {canFetchNext && enabledButton && (
                <div className="w-full mt-8 flex justify-center">
                    <button
                        onClick={onClickShowMore}
                        className="px-6 py-2.5 rounded-lg text-sm font-medium bg-gray-900 text-gray-200 border border-gray-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition cursor-pointer"
                    >
                        Mostrar más
                    </button>
                </div>
            )}
        </div>
    ) : alt
}
