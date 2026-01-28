export function Background({children, className}: {children: React.ReactNode, className?: string}) {
    return (
        <div className={`bg-linear-to-bl from-gradient-start via-gradient-mid to-gradient-end min-h-screen px-2 py-4 md:py-2 ${className}`}>
            {children}
        </div>
    )
}