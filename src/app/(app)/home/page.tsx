import type { Metadata } from 'next'

import PageTemplate, { generateMetadata as generatePageMetadata } from '../[slug]/page'

export default async function HomePage() {
	return PageTemplate({
		params: Promise.resolve({ slug: 'home' }),
	})
}

export async function generateMetadata(): Promise<Metadata> {
	return generatePageMetadata({
		params: Promise.resolve({ slug: 'home' }),
	})
}

