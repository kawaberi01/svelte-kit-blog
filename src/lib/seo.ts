/**
 * SEO最適化のためのメタデータとヘルパー関数
 */

export interface SEOData {
	title: string;
	description: string;
	canonical?: string;
	openGraph?: {
		title?: string;
		description?: string;
		image?: string;
		type?: 'website' | 'article';
		url?: string;
		site_name?: string;
	};
	twitter?: {
		card?: 'summary' | 'summary_large_image';
		site?: string;
		creator?: string;
		title?: string;
		description?: string;
		image?: string;
	};
	schema?: any;
}

export const DEFAULT_SEO = {
	title: 'SvelteKit Blog',
	description: 'SvelteKitで構築された技術ブログ。プログラミング、Web開発、テクノロジーに関する記事を発信しています。',
	canonical: 'https://your-domain.com',
	openGraph: {
		site_name: 'SvelteKit Blog',
		type: 'website' as const,
		image: '/og-image.png',
	},
	twitter: {
		card: 'summary_large_image' as const,
		site: '@your_twitter',
	},
} satisfies SEOData;

export function generateSEOData(data: Partial<SEOData>): SEOData {
	return {
		title: data.title ? `${data.title} | ${DEFAULT_SEO.title}` : DEFAULT_SEO.title,
		description: data.description || DEFAULT_SEO.description,
		canonical: data.canonical || DEFAULT_SEO.canonical,
		openGraph: {
			...DEFAULT_SEO.openGraph,
			...data.openGraph,
			title: data.openGraph?.title || data.title || DEFAULT_SEO.title,
			description: data.openGraph?.description || data.description || DEFAULT_SEO.description,
		},
		twitter: {
			...DEFAULT_SEO.twitter,
			...data.twitter,
			title: data.twitter?.title || data.title || DEFAULT_SEO.title,
			description: data.twitter?.description || data.description || DEFAULT_SEO.description,
		},
		schema: data.schema,
	};
}

export function generateArticleSchema(post: {
	title: string;
	excerpt?: string;
	content?: any;
	publishedAt: string;
	updatedAt?: string;
	cover?: string;
	tags?: string[];
	slug: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.excerpt || '',
		image: post.cover || DEFAULT_SEO.openGraph.image,
		datePublished: post.publishedAt,
		dateModified: post.updatedAt || post.publishedAt,
		author: {
			'@type': 'Person',
			name: 'ブログ作者',
			url: DEFAULT_SEO.canonical + '/profile',
		},
		publisher: {
			'@type': 'Organization',
			name: DEFAULT_SEO.title,
			logo: {
				'@type': 'ImageObject',
				url: DEFAULT_SEO.canonical + '/logo.png',
			},
		},
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': DEFAULT_SEO.canonical + '/posts/' + post.slug,
		},
		keywords: post.tags?.join(', ') || '',
	};
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

export function generateWebsiteSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: DEFAULT_SEO.title,
		description: DEFAULT_SEO.description,
		url: DEFAULT_SEO.canonical,
		potentialAction: {
			'@type': 'SearchAction',
			target: {
				'@type': 'EntryPoint',
				urlTemplate: DEFAULT_SEO.canonical + '/search?q={search_term_string}',
			},
			'query-input': 'required name=search_term_string',
		},
	};
}

export function generateProfileSchema(profile: {
	name: string;
	bio?: string;
	avatar?: string;
	social?: Record<string, string>;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		description: profile.bio || '',
		image: profile.avatar || '',
		url: DEFAULT_SEO.canonical + '/profile',
		sameAs: profile.social ? Object.values(profile.social).filter(Boolean) : [],
	};
}