import { ChevronLeft } from 'lucide-react'
import { Button } from './ui/button'

export function BackButton() {
	return (
		<Button variant='ghost' className='w-fit'>
			<ChevronLeft /> Back
		</Button>
	)
}
