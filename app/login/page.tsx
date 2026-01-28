'use client'

import { Background } from '@/components/Background'
import { SubmitButton } from '@/components/SubmitButton'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff } from 'lucide-react'
import Form from 'next/form'
import { useActionState, useEffect, useState } from 'react'
import { login } from './action'
import { redirect } from 'next/navigation'
import { BackButton } from '@/components/BackButton'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Login() {
	const [valid, setValid] = useState(false)
	const [identifier, setIdentifier] = useState('')
	const [password, setPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const [formState, formAction] = useActionState(login, null)
	const [error, setError] = useState('')

	useEffect(() => {
		if (formState)
			if (formState.data.message !== 'User has been logged in successfully')
				setError(
					Array.isArray(formState.data.message)
						? formState.data.message[0]
						: formState.data.message,
				)
			else {
				localStorage.setItem('token', formState.data.token)
				redirect('/profile')
			}
	}, [formState])

	return (
		<Background className='flex flex-col justify-between'>
			<BackButton />
			<div className='mx-4 flex flex-col gap-6 md:mx-16'>
				<h1 className='font-bold text-2xl ms-4'>Login</h1>
				<Form action={formAction} className='flex flex-col gap-4'>
					<Input
						name='identifier'
						type='text'
						placeholder='Enter Username/Email'
						value={identifier}
						onChange={(e) => {
							setIdentifier(e.target.value)
							setValid(e.target.value !== '' && password !== '')
						}}
					/>
					<div className='relative'>
						<Input
							name='password'
							type={showPassword ? 'text' : 'password'}
							placeholder='Create Password'
							value={password}
							onChange={(e) => {
								setPassword(e.target.value)
								setValid(identifier !== '' && e.target.value !== '')
							}}
						/>
						<button
							type='button'
							onClick={() => setShowPassword(!showPassword)}
							className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground hover:cursor-pointer'
						>
							{showPassword ? (
								<EyeOff className='h-4 w-4' />
							) : (
								<Eye className='h-4 w-4' />
							)}
						</button>
					</div>
					{error && <p className='text-red-500 text-sm'>{error}</p>}
					<SubmitButton className='mt-4' disabled={!valid}>
						Login
					</SubmitButton>
				</Form>
				<p className='text-center'>
					No account?{' '}
					<Link href='/register' className='text-(--gold) underline'>
						Register here
					</Link>
				</p>
			</div>
			<div></div>
		</Background>
	)
}
