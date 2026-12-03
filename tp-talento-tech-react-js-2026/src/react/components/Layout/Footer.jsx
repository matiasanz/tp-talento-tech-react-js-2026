import employeesRepo from "../../../js/repositories/employees_repo"
import { useEffect, useState } from "react"
import { useErrorHandler } from "../../context/error_handler"

export default () => {
    const [employees, setEmployees] = useState([])
    const { handleError } = useErrorHandler()

    useEffect(() => {
        employeesRepo.findAll()
            .then(setEmployees)
            .catch(handleError)
    }, [])
return (
    <>
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400 pb-6 mb-6 border-b border-gray-800">
                <p>&copy; 2026 Cine Verite. Todos los derechos reservados.</p>
                <address>
                    <a href="mailto:contacto@tuempresa.com">contacto@cineverite.com</a>
                    <span> | </span>
                    <a href="tel:+541112345678">+54 11 1234-5678</a>
                </address>
            </div>

            <section>
                <h2 className="text-xs uppercase text-gray-400 mb-4">
                    Atendido por
                </h2>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    { employees.map(PersonCard) }
                </ul>
            </section>
        </div>
    </>
)
}
    const PersonCard = ({ id, name, lastname, role }) => (
    <li key={id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <hgroup>
            <h3 className="text-white font-semibold">
                {name} {lastname}
            </h3>
            <p className="text-sm text-indigo-400 mt-1">
                {role}
            </p>
        </hgroup>
    </li>
)
