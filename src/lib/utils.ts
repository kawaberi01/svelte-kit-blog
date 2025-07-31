import { clsx, type ClassValue } from 'clsx';
import type { Post, SEOData, OpenGraphData, TwitterData } from './types';

export function cn(...inputs: ClassValue[]) {
	return clsx(inputs);
}

export function formatDate(date: string): string {
	return date.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$1/$2/$3');
}

export function formatDateLong(date: string): string {
	const dateObj = new Date(date);
	return dateObj.toLocaleDateString('ja-JP', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}

export function createSlug(title: string): string {
	return title
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.replace(/[\s_-]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function truncateText(text: string, maxLength: number): string {
	if (text.length <= maxLength) return text;
	return text.slice(0, maxLength) + '...';
}

export function getExcerpt(content: string, maxLength: number = 160): string {
	const plainText = content.replace(/<[^>]*>/g, '').replace(/\n/g, ' ');
	return truncateText(plainText, maxLength);
}

export function filterPostsByTag(posts: Post[], tag: string): Post[] {
	return posts.filter((post) => post.tags.includes(tag));
}

export function searchPosts(posts: Post[], query: string): Post[] {
	const lowercaseQuery = query.toLowerCase();
	return posts.filter(
		(post) =>
			post.title.toLowerCase().includes(lowercaseQuery) ||
			post.description.toLowerCase().includes(lowercaseQuery) ||
			post.excerpt.toLowerCase().includes(lowercaseQuery) ||
			post.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
	);
}

export function getAllTags(posts: Post[]): { tag: string; count: number }[] {
	const tagCounts: Record<string, number> = {};

	posts.forEach((post) => {
		post.tags.forEach((tag) => {
			tagCounts[tag] = (tagCounts[tag] || 0) + 1;
		});
	});

	return Object.entries(tagCounts)
		.map(([tag, count]) => ({ tag, count }))
		.sort((a, b) => b.count - a.count);
}

export function paginatePosts(posts: Post[], page: number, postsPerPage: number = 6) {
	const startIndex = (page - 1) * postsPerPage;
	const endIndex = startIndex + postsPerPage;
	const paginatedPosts = posts.slice(startIndex, endIndex);

	return {
		posts: paginatedPosts,
		currentPage: page,
		totalPages: Math.ceil(posts.length / postsPerPage),
		totalPosts: posts.length,
		postsPerPage
	};
}

export function generateSEOData(
	title: string,
	description: string,
	path: string,
	image?: string,
	baseUrl: string = 'https://your-domain.com'
): SEOData {
	const canonical = `${baseUrl}${path}`;
	const defaultImage = `${baseUrl}/og-image.png`;

	const openGraph: OpenGraphData = {
		title,
		description,
		url: canonical,
		image: image || defaultImage,
		type: 'website'
	};

	const twitter: TwitterData = {
		card: 'summary_large_image',
		title,
		description,
		image: image || defaultImage
	};

	return {
		title,
		description,
		canonical,
		openGraph,
		twitter
	};
}

export function debounce<T extends (...args: any[]) => any>(
	func: T,
	wait: number
): (...args: Parameters<T>) => void {
	let timeout: NodeJS.Timeout;
	return (...args: Parameters<T>) => {
		clearTimeout(timeout);
		timeout = setTimeout(() => func(...args), wait);
	};
}

export function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function slugify(text: string): string {
	return text
		.toString()
		.toLowerCase()
		.trim()
		.replace(/\s+/g, '-')
		.replace(/[^\w\-]+/g, '')
		.replace(/\-\-+/g, '-')
		.replace(/^-+/, '')
		.replace(/-+$/, '');
}