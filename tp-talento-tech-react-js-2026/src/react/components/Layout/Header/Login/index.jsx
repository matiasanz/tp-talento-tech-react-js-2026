import { useState, useEffect } from 'react';
import { logout } from '../../../../../js/repositories/firebase/login';
import { useErrorHandler } from '../../../../context/error_handler';
import { onAuthStateChange, useSessionUser } from '../../../../context/session';
import LoginForm from './Form';

const Login = () => {
	const { user } = useSessionUser()
	const [email, setEmail] = useState("")

	useEffect(() => {
		const unsubscribe = onAuthStateChange(user => setEmail(user?.email ?? ""))
		return unsubscribe
	}, [])

	const { handleError } = useErrorHandler()

	return !user.isLoaded ? (<p className="text-sm text-gray-400">Cargando...</p>)
		: !user.exists ? <LoginForm />
		: (
			<div className="flex flex-wrap items-center justify-between gap-4">
				<h2 className="text-sm font-medium text-gray-200">
					Bienvenido <span className="text-indigo-400 font-semibold">{email}</span>
				</h2>
				<button
					onClick={handleLogout(handleError)}
					className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/30 cursor-pointer transition"
				>
					Cerrar sesión
				</button>
			</div>
		)
};

export default Login;

const handleLogout = (handleError) => event => {
	event.preventDefault()
	logout().catch(handleError)
}
