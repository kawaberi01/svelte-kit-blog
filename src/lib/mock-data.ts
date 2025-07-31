import type { Post, Profile, DatabaseInfo } from './types';

// 開発・テスト用のモックデータ
export const mockPosts: Post[] = [
	{
		id: '1',
		title: 'SvelteKitで構築するモダンなブログ',
		slug: 'svelte-kit-modern-blog',
		date: '2024-03-21',
		description: 'SvelteKitとNotionを使用してモダンなブログアプリケーションを構築する方法を解説します。',
		excerpt: 'SvelteKitとNotionを使用してモダンなブログアプリケーションを構築する方法を解説します。',
		content: {} as any,
		author: {
			name: 'ブログ管理者',
			image: '/default-avatar.png',
			bio: 'SvelteKitとWeb開発に情熱を持つエンジニア'
		},
		coverImage: '/default-cover.jpg',
		tags: ['SvelteKit', 'Notion', 'Web開発'],
		featured: true,
		icon: '📝'
	},
	{
		id: '2',
		title: 'Cloudflare Workersでのデプロイ',
		slug: 'cloudflare-workers-deployment',
		date: '2024-03-20',
		description: 'SvelteKitアプリケーションをCloudflare Workersにデプロイする際のベストプラクティス。',
		excerpt: 'SvelteKitアプリケーションをCloudflare Workersにデプロイする際のベストプラクティス。',
		content: {} as any,
		author: {
			name: 'ブログ管理者',
			image: '/default-avatar.png',
			bio: 'SvelteKitとWeb開発に情熱を持つエンジニア'
		},
		coverImage: '/default-cover.jpg',
		tags: ['Cloudflare', 'Deployment', 'Performance'],
		featured: false,
		icon: '🚀'
	},
	{
		id: '3',
		title: 'Tailwind CSSでレスポンシブデザイン',
		slug: 'tailwind-responsive-design',
		date: '2024-03-19',
		description: 'Tailwind CSSを使用してモバイルファーストのレスポンシブデザインを実装する方法。',
		excerpt: 'Tailwind CSSを使用してモバイルファーストのレスポンシブデザインを実装する方法。',
		content: {} as any,
		author: {
			name: 'ブログ管理者',
			image: '/default-avatar.png',
			bio: 'SvelteKitとWeb開発に情熱を持つエンジニア'
		},
		coverImage: '/default-cover.jpg',
		tags: ['Tailwind CSS', 'CSS', 'レスポンシブデザイン'],
		featured: false,
		icon: '🎨'
	}
];

export const mockProfile: Profile = {
	name: 'SvelteKit Blog作成者',
	bio: 'モダンなWeb技術を使ってブログアプリケーションを構築しています。',
	avatar: '/default-avatar.png',
	role: 'フルスタック開発者',
	social: {
		twitter: 'https://twitter.com/example',
		github: 'https://github.com/example',
		linkedin: 'https://linkedin.com/in/example'
	},
	skills: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
	content: {} as any
};

export const mockDatabase: DatabaseInfo = {
	title: 'SvelteKit Blog',
	description: 'SvelteKitで構築されたNotionベースのブログアプリケーション',
	icon: '📝',
	cover: '/default-cover.jpg',
	author: 'Blog Team'
};

// 開発環境でモックデータを使用するかどうかの判定
export const shouldUseMockData = (): boolean => {
	if (typeof process !== 'undefined' && process.env) {
		return process.env.NODE_ENV === 'development' && !process.env.NOTION_PAGE_ID;
	}
	return false;
};