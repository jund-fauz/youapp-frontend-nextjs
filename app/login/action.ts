'use server'

import { BASE_URL } from '@/lib/global'

export async function login(prevState: any, formData: FormData) {
	const response = await fetch(`${BASE_URL}/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email: formData.get('identifier')?.toString().includes('@')
				? formData.get('identifier')?.toString()
				: '',
			username: formData.get('identifier')?.toString().includes('@')
				? ''
				: formData.get('identifier')?.toString(),
			password: formData.get('password')?.toString(),
		}),
	})
    const data = await response.json()
    return {...prevState, data}
}
