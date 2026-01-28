'use client'

import { BackButton } from '@/components/BackButton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BASE_URL } from '@/lib/global'
import { EllipsisVertical, X } from 'lucide-react'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { useEffect, useState } from 'react'

type ProfileData = {
	_id: string
	name: string
	gender: 'male' | 'female'
	birthday: string
	height: number
	weight: number
	horoscope: string
	zodiac: string
	interests: string[]
	profilePictureUrl: string
	user: {
		email: string
		username: string
	}
}

type EditData = {
	name: string
	gender: 'male' | 'female'
	birthday: string
	height: string
	weight: string
	profilePictureUrl: string
	profilePicture?: File
}

const HOROSCOPES = [
	'Aries',
	'Taurus',
	'Gemini',
	'Cancer',
	'Leo',
	'Virgo',
	'Libra',
	'Scorpius',
	'Sagittarius',
	'Capricornus',
	'Aquarius',
	'Pisces',
]

const ZODIACS = [
	'Rat',
	'Ox',
	'Tiger',
	'Rabbit',
	'Dragon',
	'Snake',
	'Horse',
	'Goat',
	'Monkey',
	'Rooster',
	'Dog',
	'Boar',
]

const INTERESTS = [
	'Music',
	'Basketball',
	'Fitness',
	'Gymming',
	'Reading',
	'Gaming',
	'Travel',
	'Art',
	'Cooking',
	'Swimming',
	'Cycling',
	'Hiking',
]

export default function Profile() {
	const [profile, setProfile] = useState<ProfileData | null>(null)
	const [editingAbout, setEditingAbout] = useState(false)
	const [editingInterests, setEditingInterests] = useState(false)
	const [editData, setEditData] = useState<EditData>({
		name: '',
		gender: 'male',
		birthday: '',
		height: '',
		weight: '',
		profilePictureUrl: '',
	})
	const [selectedInterests, setSelectedInterests] = useState<string[]>([])
	const [loading, setLoading] = useState(false)
	const [imagePreview, setImagePreview] = useState<string>('')

	useEffect(() => {
		const token = localStorage.getItem('token')
		if (!token) redirect('/login')
		else
			fetch(`${BASE_URL}/getProfile`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			})
				.then((res) => res.json())
				.then((data) => {
					if (data.data) {
						setProfile(data.data)
						setEditData({
							name: data.data.name || '',
							gender: data.data.gender || 'male',
							birthday: formatDateForInput(data.data.birthday),
							height: data.data.height?.toString() || '',
							weight: data.data.weight?.toString() || '',
							profilePictureUrl: data.data.profilePictureUrl || '',
						})
						setSelectedInterests(data.data.interests || [])
						if (data.data.profilePictureUrl) {
							setImagePreview(data.data.profilePictureUrl)
						}
					}
				})
	}, [])

	const formatDateForInput = (dateString: string) => {
		if (!dateString) return ''
		const date = new Date(dateString)
		return date.toISOString().split('T')[0]
	}

	const getAge = (birthDate: string) => {
		if (!birthDate) return '?'
		const today = new Date()
		const birth = new Date(birthDate)
		let age = today.getFullYear() - birth.getFullYear()
		const monthDiff = today.getMonth() - birth.getMonth()
		if (
			monthDiff < 0 ||
			(monthDiff === 0 && today.getDate() < birth.getDate())
		) {
			age--
		}
		return age
	}

	const formatDateDisplay = (dateString: string) => {
		if (!dateString) return ''
		const date = new Date(dateString)
		return date
			.toLocaleDateString('en-GB', {
				day: '2-digit',
				month: '2-digit',
				year: 'numeric',
			})
			.replace(/\//g, ' ')
	}

	const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			const reader = new FileReader()
			reader.onloadend = () => {
				setImagePreview(reader.result as string)
			}
			reader.readAsDataURL(file)
			setEditData({ ...editData, profilePicture: file })
		}
	}

	const handleUpdateAbout = async () => {
		if (editData.name === '' || editData.birthday === '' || editData.height === '' || editData.weight === ''){
			alert('Please fill all the form')
			return
		}
		setLoading(true)
		try {
			const token = localStorage.getItem('token')
			const formData = new FormData()

			formData.append('name', editData.name)
			formData.append('gender', editData.gender)
			formData.append('birthday', editData.birthday)
			formData.append('height', editData.height)
			formData.append('weight', editData.weight)

			if (editData.profilePicture) {
				formData.append('profilePicture', editData.profilePicture)
			}

			const response = await (profile ? fetch(`${BASE_URL}/updateProfile`, {
				method: 'PUT',
				headers: {
					Authorization: `Bearer ${token}`,
				},
				body: formData,
			}) : fetch(`${BASE_URL}/createProfile`, {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${token}`,
				},
				body: formData,
			}))

			if (response.ok) {
				const data = await response.json()
				setProfile(data.data)
				setEditingAbout(false)
			}
		} catch (error) {
			console.error('Error updating profile:', error)
		} finally {
			setLoading(false)
		}
	}

	const handleUpdateInterests = async () => {
		setLoading(true)
		try {
			const token = localStorage.getItem('token')
			const formData = new FormData()

			// Append interests as JSON string
			formData.append('interests', JSON.stringify(selectedInterests))

			const response = await fetch(`${BASE_URL}/updateProfile`, {
				method: 'PUT',
				headers: {
					'Authorization': `Bearer ${token}`,
				},
				body: formData,
			})

			if (response.ok) {
				const data = await response.json()
				setProfile(data.data)
				setEditingInterests(false)
			}
		} catch (error) {
			console.error('Error updating interests:', error)
		} finally {
			setLoading(false)
		}
	}

	const toggleInterest = (interest: string) => {
		setSelectedInterests((prev) =>
			prev.includes(interest)
				? prev.filter((i) => i !== interest)
				: [...prev, interest],
		)
	}

	return (
		<div className='min-h-screen bg-[#09141A] px-2 py-4 md:py-2'>
			{/* Header */}
			<div className='flex justify-between items-center mb-6'>
				<BackButton />
				<p className='text-white font-semibold'>
					@{profile && profile.user.username}
				</p>
				<Button variant='ghost' size='icon-sm'>
					<EllipsisVertical className='w-5 h-5' />
				</Button>
			</div>

			{/* Profile Picture Section */}
			<div className='mb-6'>
				{profile && profile.profilePictureUrl && !editingAbout && (
					<div className='relative h-64 w-full rounded-2xl overflow-hidden mb-4'>
						<Image
							src={`http://localhost:3000/${profile && profile.profilePictureUrl}`}
							alt='Profile'
							fill
							className='object-cover'
						/>
						<div className='absolute inset-0 bg-linear-to-t from-black/60 to-transparent'></div>
						<div className='absolute bottom-4 left-4 text-white'>
							<h2 className='text-xl font-bold'>
								@{profile && profile.user.username},{' '}
								{getAge(profile && profile.birthday)}
							</h2>
							<p className='text-sm text-gray-300'>
								{profile && profile.gender === 'male' ? 'Male' : 'Female'}
							</p>
							<div className='flex gap-3 mt-2 text-xs'>
								<span className='flex items-center gap-1'>
									♎ {profile && profile.horoscope}
								</span>
								<span className='flex items-center gap-1'>
									{getZodiacEmoji(profile && profile.zodiac)}{' '}
									{profile && profile.zodiac}
								</span>
							</div>
						</div>
					</div>
				)}
			</div>

			{/* About Section */}
			<div className='bg-[#112d3b] rounded-2xl p-4 mb-6'>
				<div className='flex justify-between items-center mb-4'>
					<h3 className='text-white font-bold text-lg'>About</h3>
					<button
						onClick={() => {
							setEditingAbout(!editingAbout)
							if (editingAbout) {
								setImagePreview('')
								setEditData({
									name: (profile && profile.name) || '',
									gender: (profile && profile.gender) || 'male',
									birthday: formatDateForInput(profile?.birthday as string),
									height: (profile && profile.height?.toString()) || '',
									weight: (profile && profile.weight?.toString()) || '',
									profilePictureUrl:
										(profile && profile.profilePictureUrl) || '',
								})
							}
						}}
						className='text-blue-400 hover:text-blue-300 text-sm'
					>
						{editingAbout ? 'Cancel' : 'Edit'}
					</button>
				</div>

				{editingAbout ? (
					<div className='space-y-4'>
						{/* Image Upload */}
						<div>
							<label className='block text-gray-300 text-sm mb-2'>
								Profile Picture
							</label>
							<div className='flex items-center gap-3'>
								{imagePreview && (
									<div className='relative w-16 h-16 rounded-lg overflow-hidden'>
										<Image
											src={imagePreview}
											alt='Preview'
											fill
											className='object-cover'
										/>
									</div>
								)}
								<label className='flex items-center justify-center w-16 h-16 rounded-lg bg-[#1a3f4f] border border-dashed border-gray-500 cursor-pointer hover:border-gray-400'>
									<span className='text-2xl'>+</span>
									<input
										type='file'
										accept='image/*'
										onChange={handleImageChange}
										className='hidden'
									/>
								</label>
							</div>
						</div>

						{/* Display Name */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>
								Display name
							</label>
							<Input
								value={editData.name}
								onChange={(e) =>
									setEditData({ ...editData, name: e.target.value })
								}
								placeholder='Enter name'
								className='bg-[#1a3f4f] border-gray-600 text-white'
							/>
						</div>

						{/* Gender */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>Gender</label>
							<select
								value={editData.gender}
								onChange={(e) =>
									setEditData({
										...editData,
										gender: e.target.value as 'male' | 'female',
									})
								}
								className='w-full bg-[#1a3f4f] border border-gray-600 text-white rounded px-3 py-2'
							>
								<option value='male'>Male</option>
								<option value='female'>Female</option>
							</select>
						</div>

						{/* Birthday */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>
								Birthday
							</label>
							<Input
								type='date'
								value={editData.birthday}
								onChange={(e) =>
									setEditData({ ...editData, birthday: e.target.value })
								}
								className='bg-[#1a3f4f] border-gray-600 text-white'
							/>
						</div>

						{/* Horoscope (Auto-filled) */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>
								Horoscope
							</label>
							<p className='bg-[#1a3f4f] border border-gray-600 text-gray-400 rounded px-3 py-2'>
								{editData.birthday
									? getHoroscope(new Date(editData.birthday))
									: '--'}
							</p>
						</div>

						{/* Zodiac (Auto-filled) */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>Zodiac</label>
							<p className='bg-[#1a3f4f] border border-gray-600 text-gray-400 rounded px-3 py-2'>
								{editData.birthday
									? getZodiac(new Date(editData.birthday))
									: '--'}
							</p>
						</div>

						{/* Height */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>Height</label>
							<div className='flex items-center'>
								<Input
									type='number'
									value={editData.height}
									onChange={(e) =>
										setEditData({ ...editData, height: e.target.value })
									}
									placeholder='0'
									className='bg-[#1a3f4f] border-gray-600 text-white'
								/>
								<span className='text-gray-400 ml-2'>cm</span>
							</div>
						</div>

						{/* Weight */}
						<div>
							<label className='block text-gray-400 text-sm mb-2'>Weight</label>
							<div className='flex items-center'>
								<Input
									type='number'
									value={editData.weight}
									onChange={(e) =>
										setEditData({ ...editData, weight: e.target.value })
									}
									placeholder='0'
									className='bg-[#1a3f4f] border-gray-600 text-white'
								/>
								<span className='text-gray-400 ml-2'>kg</span>
							</div>
						</div>

						{/* Save Button */}
						<Button
							onClick={handleUpdateAbout}
							disabled={loading}
							className='w-full bg-blue-600 hover:bg-blue-700 text-white'
						>
							{loading ? 'Saving...' : 'Save & Update'}
						</Button>
					</div>
				) : profile ? (
					<div className='text-gray-300 space-y-3'>
						<div>
							<p className='text-gray-500 text-sm'>Display name</p>
							<p>{(profile && profile.name) || '-'}</p>
						</div>
						<div className='grid grid-cols-2 gap-4'>
							<div>
								<p className='text-gray-500 text-sm'>Gender</p>
								<p className='capitalize'>
									{(profile && profile.gender) || '-'}
								</p>
							</div>
							<div>
								<p className='text-gray-500 text-sm'>Birthday</p>
								<p>
									{profile && profile.birthday
										? formatDateDisplay(profile && profile.birthday)
										: '-'}
								</p>
							</div>
						</div>
						<div className='grid grid-cols-2 gap-4'>
							<div>
								<p className='text-gray-500 text-sm'>Horoscope</p>
								<p>{(profile && profile.horoscope) || '-'}</p>
							</div>
							<div>
								<p className='text-gray-500 text-sm'>Zodiac</p>
								<p>{(profile && profile.zodiac) || '-'}</p>
							</div>
						</div>
						<div className='grid grid-cols-2 gap-4'>
							<div>
								<p className='text-gray-500 text-sm'>Height</p>
								<p>
									{profile && profile.height
										? `${profile && profile.height} cm`
										: '-'}
								</p>
							</div>
							<div>
								<p className='text-gray-500 text-sm'>Weight</p>
								<p>
									{profile && profile.weight
										? `${profile && profile.weight} kg`
										: '-'}
								</p>
							</div>
						</div>
					</div>
				) : (
					<div>
						<p className='text-gray-400'>
							Add in your your to help others know you better
						</p>
					</div>
				)}
			</div>

			{/* Interest Section */}
			<div className='bg-[#112d3b] rounded-2xl p-4'>
				<div className='flex justify-between items-center mb-4'>
					<h3 className='text-white font-bold text-lg'>Interest</h3>
					<button
						onClick={() => {
							setEditingInterests(!editingInterests)
							if (editingInterests) {
								setSelectedInterests((profile && profile.interests) || [])
							}
						}}
						className='text-blue-400 hover:text-blue-300 text-sm'
					>
						{editingInterests ? 'Cancel' : 'Edit'}
					</button>
				</div>

				{editingInterests ? (
					<div>
						<div className='flex flex-wrap gap-2 mb-4'>
							{selectedInterests.map((interest) => (
								<div
									key={interest}
									className='bg-[#1a3f4f] text-white px-3 py-1 rounded-full text-sm flex items-center gap-2'
								>
									{interest}
									<button
										onClick={() => toggleInterest(interest)}
										className='hover:text-red-400'
									>
										<X className='w-3 h-3' />
									</button>
								</div>
							))}
						</div>

						<div className='flex flex-wrap gap-2 mb-4'>
							{INTERESTS.filter((i) => !selectedInterests.includes(i)).map(
								(interest) => (
									<button
										key={interest}
										onClick={() => toggleInterest(interest)}
										className='bg-[#0a1f26] text-gray-400 hover:bg-[#1a3f4f] hover:text-white px-3 py-1 rounded-full text-sm transition'
									>
										{interest}
									</button>
								),
							)}
						</div>

						<Button
							onClick={handleUpdateInterests}
							disabled={loading}
							className='w-full bg-blue-600 hover:bg-blue-700 text-white'
						>
							{loading ? 'Saving...' : 'Save'}
						</Button>
					</div>
				) : (
					<div className='flex flex-wrap gap-2'>
						{profile &&
						profile.interests &&
						profile &&
						profile.interests.length > 0 ? (
							profile &&
							profile.interests.map((interest) => (
								<span
									key={interest}
									className='bg-[#1a3f4f] text-white px-3 py-1 rounded-full text-sm'
								>
									{interest}
								</span>
							))
						) : (
							<p className='text-gray-400'>
								Add in your interest to find a better match
							</p>
						)}
					</div>
				)}
			</div>
		</div>
	)
}

// Helper functions for horoscope and zodiac
function getHoroscope(birthDate: Date): string {
	const month = birthDate.getMonth() + 1
	const day = birthDate.getDate()

	const horoscopes = [
		{ name: 'Capricornus', start: [12, 22], end: [1, 19] },
		{ name: 'Aquarius', start: [1, 20], end: [2, 18] },
		{ name: 'Pisces', start: [2, 19], end: [3, 20] },
		{ name: 'Aries', start: [3, 21], end: [4, 19] },
		{ name: 'Taurus', start: [4, 20], end: [5, 20] },
		{ name: 'Gemini', start: [5, 21], end: [6, 20] },
		{ name: 'Cancer', start: [6, 21], end: [7, 22] },
		{ name: 'Leo', start: [7, 23], end: [8, 22] },
		{ name: 'Virgo', start: [8, 23], end: [9, 22] },
		{ name: 'Libra', start: [9, 23], end: [10, 22] },
		{ name: 'Scorpius', start: [10, 23], end: [11, 21] },
		{ name: 'Sagittarius', start: [11, 22], end: [12, 21] },
	]

	for (const h of horoscopes) {
		const [startMonth, startDay] = h.start
		const [endMonth, endDay] = h.end

		if (startMonth === endMonth) {
			if (month === startMonth && day >= startDay && day <= endDay) {
				return h.name
			}
		} else {
			if (
				(month === startMonth && day >= startDay) ||
				(month === endMonth && day <= endDay)
			) {
				return h.name
			}
		}
	}

	return 'Unknown'
}

function getZodiac(birthDate: Date): string {
	const year = birthDate.getFullYear()
	const zodiacs = [
		'Rat',
		'Ox',
		'Tiger',
		'Rabbit',
		'Dragon',
		'Snake',
		'Horse',
		'Goat',
		'Monkey',
		'Rooster',
		'Dog',
		'Boar',
	]
	return zodiacs[(year - 4) % 12]
}

function getZodiacEmoji(zodiac: string): string {
	const emojis: { [key: string]: string } = {
		Rat: '🐭',
		Ox: '🐂',
		Tiger: '🐯',
		Rabbit: '🐰',
		Dragon: '🐲',
		Snake: '🐍',
		Horse: '🐴',
		Goat: '🐐',
		Monkey: '🐵',
		Rooster: '🐓',
		Dog: '🐶',
		Boar: '🐗',
	}
	return emojis[zodiac] || '•'
}
