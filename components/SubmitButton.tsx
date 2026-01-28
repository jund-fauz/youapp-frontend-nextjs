import { useFormStatus } from 'react-dom'
import { Button } from './ui/button'
import { Spinner } from './ui/spinner'

export function SubmitButton({
	children,
	className,
	disabled,
}: {
	children: React.ReactNode
	className?: string
	disabled?: boolean
}) {
    const { pending } = useFormStatus()
    
	return (
		<Button
			className={`bg-linear-to-r from-(--button-gradient-start) to-(--button-gradient-end) text-white font-semibold py-4 px-16 shadow-xl shadow-blue-500/40 transition-all duration-300 ease-in-out ${className}`}
			type='submit'
			disabled={disabled || pending}
		>
			{pending ? (
				<>
					<Spinner /> Loading...
				</>
			) : (
				children
			)}
		</Button>
	)
}
