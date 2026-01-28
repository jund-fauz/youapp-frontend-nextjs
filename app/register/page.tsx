'use client'

import { Background } from '@/components/Background'
import { SubmitButton } from '@/components/SubmitButton'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff } from 'lucide-react'
import Form from 'next/form'
import { useActionState, useEffect, useState } from 'react'
import { register } from './action'
import { redirect } from 'next/navigation'
import { BackButton } from '@/components/BackButton'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Register() {
	const [valid, setValid] = useState(false)
	const [email, setEmail] = useState('')
	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [formState, formAction] = useActionState(register, null)
	const [error, setError] = useState('')

	useEffect(() => {
		if (formState)
			if (formState.data.message !== 'User has been created successfully')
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
				<h1 className='font-bold text-2xl ms-4'>Register</h1>
				<Form action={formAction} className='flex flex-col gap-4'>
					<Input
						name='email'
						type='email'
						placeholder='Enter Email'
						value={email}
						onChange={(e) => {
							setEmail(e.target.value)
							setValid(
								e.target.value !== '' &&
									username !== '' &&
									password !== '' &&
									confirmPassword !== '' &&
									password === confirmPassword,
							)
						}}
					/>
					<Input
						name='username'
						type='text'
						placeholder='Create Username'
						value={username}
						onChange={(e) => {
							setUsername(e.target.value)
							setValid(
								email !== '' &&
									e.target.value !== '' &&
									password !== '' &&
									confirmPassword !== '' &&
									password === confirmPassword,
							)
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
								setValid(
									email !== '' &&
										username !== '' &&
										e.target.value !== '' &&
										confirmPassword !== '' &&
										e.target.value === confirmPassword,
								)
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
					<div className='relative'>
						<Input
							type={showConfirmPassword ? 'text' : 'password'}
							placeholder='Confirm Password'
							value={confirmPassword}
							onChange={(e) => {
								setConfirmPassword(e.target.value)
								setValid(
									email !== '' &&
										username !== '' &&
										password !== '' &&
										e.target.value !== '' &&
										password === e.target.value,
								)
							}}
						/>
						<button
							type='button'
							onClick={() => setShowConfirmPassword(!showConfirmPassword)}
							className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground hover:cursor-pointer'
						>
							{showConfirmPassword ? (
								<EyeOff className='h-4 w-4' />
							) : (
								<Eye className='h-4 w-4' />
							)}
						</button>
					</div>
					{error && <p className='text-red-500 text-sm'>{error}</p>}
					<SubmitButton className='mt-4' disabled={!valid}>
						Register
					</SubmitButton>
				</Form>
				<p className='text-center'>
					Have an account? <Link href='/login' className='text-(--gold) underline'>Login here</Link>
				</p>
			</div>
			<div></div>
		</Background>
	)
}
