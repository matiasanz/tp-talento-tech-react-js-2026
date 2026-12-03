import { useState, useEffect } from "react";

export default ({children, isLoaded, delay = 300}) => {
    const [show, setShow] = useState(false);
    
    useEffect(() => {
        if(!isLoaded){
            const timer = setTimeout(() => setShow(true), delay);
            return () => clearTimeout(timer);
        }

    }, [isLoaded, delay]);

    return isLoaded? (children instanceof Function? children(): children)
        : show? (<img src="/assets/content/loading.gif" alt="loading"/>)
        : null
}