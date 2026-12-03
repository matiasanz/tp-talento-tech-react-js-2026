import { useState } from "react";
import Login from "./Login";
import Navbar from "./Navbar";

export default function HeaderContent() {
    const [loginVisible, setLoginVisible] = useState(false)
    const onClickLogin = () => {
        setLoginVisible(!loginVisible)
    }

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xl font-bold tracking-wider text-white uppercase">
                    Cine <span className="text-indigo-500">Verité</span>
                </span>
                
                <Navbar onLogin={onClickLogin} />
            </div>

            {
                loginVisible && (
                    <div className="bg-gray-950/50 border-t border-gray-800/80">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
                            <Login />
                        </div>
                    </div>
                )
            }
        </>
    );
}