import { useState } from "react"
import { Link, useMatch } from "react-router-dom"
import paths from "../../../router/paths"
import Login from "./Login"
import Navbar from "./Navbar"

export default function HeaderContent() {
    const [loginVisible, setLoginVisible] = useState(false)
    const isHome = Boolean(useMatch({ path: paths.HOME, end: true }))

    const onClickLogin = () => {
        setLoginVisible(!loginVisible)
    }

    const logoContent = (
        <>
            Cine <span className="text-indigo-500">Verité</span>
        </>
    )

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
                {isHome ? (
                    <span className="text-xl font-bold tracking-wider text-white uppercase select-none">
                        {logoContent}
                    </span>
                ) : (
                    <Link
                        to={paths.HOME}
                        className="text-xl font-bold tracking-wider text-white uppercase hover:opacity-90 transition"
                    >
                        {logoContent}
                    </Link>
                )}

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
