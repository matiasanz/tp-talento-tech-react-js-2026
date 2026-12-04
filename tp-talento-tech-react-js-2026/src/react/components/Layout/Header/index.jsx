import { useState } from "react"
import Link from "./Link"
import paths from "../../../router/paths"
import Login from "./Login"
import Navbar from "./Navbar"

export default function HeaderContent() {
    const [loginVisible, setLoginVisible] = useState(false)
    const onClickLogin = () => {
        setLoginVisible(!loginVisible)
    }

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-center md:justify-between gap-4">
                <Link
                    to={paths.HOME}
                    className="text-xl font-bold tracking-wider text-white uppercase hover:opacity-90 transition aria-disabled:hover:opacity-100 aria-disabled:select-none"
                >
                    Cine <span className="text-indigo-500">Verité</span>
                </Link>

                <Navbar onLogin={onClickLogin} />
            </div>

            {loginVisible && (
                <div className="bg-gray-950/50 border-t border-gray-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
                        <Login />
                    </div>
                </div>
            )}
        </>
    )
}
