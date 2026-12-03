import { useState, useEffect } from "react";

export default ({ children, isLoaded, delay = 300, text = "Trazando ruta..." }) => {
    const [show, setShow] = useState(false);
    
    useEffect(() => {
        if (!isLoaded) {
            const timer = setTimeout(() => setShow(true), delay);
            return () => clearTimeout(timer);
        }
        setShow(false);
    }, [isLoaded, delay]);

    return isLoaded 
        ? (children instanceof Function ? children() : children)
        : show ? (
            <div className="flex flex-col items-center justify-center min-h-[320px] w-full p-6 select-none">
                <div className="relative bg-[#f5ebd6] border-2 border-amber-900/40 rounded-lg p-3 shadow-2xl shadow-black/30 max-w-sm w-full transition-all duration-500">
                    
                    <div className="relative overflow-hidden rounded border border-amber-950/30 bg-amber-950/10">
                        <img 
                            src="/assets/content/loading.gif" 
                            alt="Cargando mapa..." 
                            className="w-full h-44 object-cover sepia-[.2] contrast-105"
                        />
                        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(69,26,3,0.35)] pointer-events-none" />
                    </div>

                    <div className="mt-3 flex items-center justify-center gap-2.5 text-amber-950">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-700" />
                        </span>
                        <span className="font-serif text-xs font-bold uppercase tracking-[0.2em]">
                            {text}
                        </span>
                    </div>
                </div>
            </div>
        )
        : null;
}
