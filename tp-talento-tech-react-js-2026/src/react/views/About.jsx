const branches = [
    {
        id: "palermo",
        name: "Cine Verité — Sede Palermo",
        address: "Plaza Serrano, Palermo, CABA",
        hours: "Todos los días de 13:00 a 01:00 hs",
        rooms: "4 salas • Proyección 4K Láser y Sonido Dolby Atmos",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.115695847501!2d-58.45797868505155!3d-34.626516466211235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca25b5e966c7%3A0x17cfea4674ce4bfd!2sRivadavia%206350%2C%20C1406%20GLT%2C%20Buenos%20Aires!5e0!3m2!1sen!2sar!4v1663888684255!5m2!1sen!2sar"
    },
    {
        id: "flores",
        name: "Cine Verité — Sede Flores",
        address: "Plaza Flores, CABA",
        hours: "Todos los días de 13:30 a 00:30 hs",
        rooms: "3 salas • Ciclos de cine independiente y estrenos",
        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.115695847501!2d-58.46345!3d-34.62885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM3JzQzLjkiUyA1OMKwMjcnNDguNCJX!5e0!3m2!1ses!2sar!4v1663888684255!5m2!1ses!2sar"
    }
]

export default function About() {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="border-b border-gray-200 pb-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Acerca de Cine Verité
                </h2>
                <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-3xl">
                    Somos un espacio cultural dedicado a la exhibición de grandes éxitos del cine mundial a la gorra, reviviendo clásicos inolvidables en pantalla grande con proyección digital de alta fidelidad.
                </p>
            </div>

            <section className="space-y-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">
                        Nuestras Sucursales
                    </h3>
                    <p className="text-sm text-gray-600">
                        Dónde podés encontrarnos y retirar tus entradas en boletería.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {branches.map(({id, name, address, rooms, hours, mapSrc}) => (
                        <article
                            key={id}
                            className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-md flex flex-col"
                        >
                            <div className="p-5 sm:p-6 space-y-2">
                                <h4 className="text-lg font-semibold text-indigo-400">
                                    {name}
                                </h4>
                                <p className="text-sm font-medium text-gray-200">
                                    {address}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {rooms}
                                </p>
                                <p className="text-xs text-emerald-400 font-medium pt-1">
                                    {hours}
                                </p>
                            </div>

                            <div className="w-full h-64 sm:h-72 bg-gray-800 border-t border-gray-800 mt-auto">
                                <iframe
                                    title={`Mapa de ${name}`}
                                    src={mapSrc}
                                    className="w-full h-full border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-md grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1.5">
                    <h4 className="font-semibold text-gray-100">Boletería y Retiro</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">
                        Podés ingresar directamente mostrando tu comprobante digital o retirar tus tickets físicos en boletería hasta 15 minutos antes de la función.
                    </p>
                </div>

                <div className="space-y-1.5">
                    <h4 className="font-semibold text-gray-100">Contacto</h4>
                    <p className="text-indigo-400 font-medium">
                        contacto@cineverite.com.ar
                    </p>
                    <p className="text-gray-400 text-xs">
                        Atención telefónica: (011) 4800-1920
                    </p>
                </div>

                <div className="space-y-1.5">
                    <h4 className="font-semibold text-gray-100">Seguinos</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">
                        Enterate de los ciclos especiales, funciones con debate y estrenos semanales en nuestras redes como <span className="text-gray-200 font-medium">@cineverite.ar</span>.
                    </p>
                </div>
            </section>
        </div>
    )
}
