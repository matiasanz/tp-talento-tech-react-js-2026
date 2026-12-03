import NewMovie from "../components/features/admin/NewMovie"
import NewShowing from "../components/features/admin/NewShowing"

export default () => (
    <div className="max-w-7xl mx-auto space-y-6">
        <div className="border-b border-gray-200 pb-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="inline-flex items-center justify-center p-2 rounded-lg bg-indigo-600/10 text-indigo-600 border border-indigo-600/20">
                    <svg
                        xmlns="http://w3.org"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-6 h-6"
                        aria-hidden="true"
                    >
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M7 3v18" />
                        <path d="M3 7.5h4" />
                        <path d="M3 12h18" />
                        <path d="M3 16.5h4" />
                        <path d="M17 3v18" />
                        <path d="M17 7.5h4" />
                        <path d="M17 16.5h4" />
                    </svg>
                </span>
                <span>Administración</span>
            </h2>
            <p className="text-sm text-gray-600 mt-1">
                Gestioná el catálogo de películas y programá nuevas funciones en sala.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <section className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-md space-y-4">
                <div className="border-b border-gray-800 pb-3">
                    <h3 className="text-lg font-semibold text-indigo-400">
                        Crear película
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        Agregá un nuevo título a la cartelera.
                    </p>
                </div>
                <NewMovie />
            </section>

            <section className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-md space-y-4">
                <div className="border-b border-gray-800 pb-3">
                    <h3 className="text-lg font-semibold text-indigo-400">
                        Crear función
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        Asigná película, sala, fecha y horario.
                    </p>
                </div>
                <NewShowing />
            </section>
        </div>
    </div>
)
