import { Link as RouterLink, useLocation } from "react-router-dom"

export default function Link({ to, className = "", disabledClassName = "", children, ...props }) {
    const { pathname } = useLocation()
    const isCurrentPage = pathname === to

    if (isCurrentPage) {
        return (
            <span
                aria-disabled="true"
                aria-current="page"
                className={`${className} ${disabledClassName}`.trim()}
            >
                {children}
            </span>
        )
    }

    return (
        <RouterLink to={to} className={className} {...props}>
            {children}
        </RouterLink>
    )
}
