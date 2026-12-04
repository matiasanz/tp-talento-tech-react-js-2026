import { Link } from "react-router-dom"

export default ({ status }) => {
    const { detail, message, imgSrc } = wellKnownErrors[status] ?? defaultError

    const title = [
        status ? `Error ${status}` : "Error",
        detail
    ].filter(Boolean).join(": ")

    return (
        <section className="max-w-xl mx-auto my-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg text-center space-y-6">
            {/* Insignia de estado e ícono */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>Inconveniente técnico</span>
            </div>

            {/* Título y mensaje */}
            <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-100">
                    {title}
                </h2>
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    {message}
                </p>
            </div>

            {/* Imagen / GIF ilustrativo */}
            <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-950 flex items-center justify-center">
                <img
                    src={"/assets/content/errors/" + imgSrc}
                    alt={detail || "Error en la aplicación"}
                    className="max-h-64 w-auto object-contain"
                />
            </div>

            {/* Acciones de salida */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Link
                    to="/"
                    className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition shadow-sm"
                >
                    Volver a la cartelera
                </Link>

                {status !== 404 && status !== 429 && (
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="px-4 py-2.5 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 text-sm font-medium hover:bg-gray-700 hover:text-white transition"
                    >
                        Reintentar
                    </button>
                )}
            </div>
        </section>
    )
}

class ErrorData {
    constructor(imgSrc, detail, message) {
        this.message = message
        this.imgSrc = imgSrc
        this.detail = detail
    }
}

const wellKnownErrors = {
    404: new ErrorData("not-found.gif", "Página no encontrada", "El recurso que ud. está buscando no se encuentra disponible."),
    429: new ErrorData("too-many-requests.jfif", "Demasiados pedidos", "En este momento estamos procesando demasiados pedidos. Recargar la página puede empeorar el problema. Intente de nuevo en 15 minutos y disculpe las molestias."),
    408: new ErrorData("gateway-timeout.jpg", "Tiempo de espera agotado", "El servidor tardó demasiado en responder. Pruebe recargar la página y si el error persiste reintente en 15 minutos. Disculpe las molestias.")
}

const defaultError = new ErrorData("internal-server-error.jfif", "", "Algo malió sal. Pruebe recargar la página y si el error persiste reintente en 15 minutos. Disculpe las molestias.")
