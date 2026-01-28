'use server'

import { BASE_URL } from '@/lib/global'

export async function register(prevState: any, formData: FormData) {
	const response = await fetch(`${BASE_URL}/register`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email: formData.get('email')?.toString(),
			username: formData.get('username')?.toString(),
			password: formData.get('password')?.toString(),
		}),
	})
	const data = await response.json()
	return { ...prevState, data }
}
