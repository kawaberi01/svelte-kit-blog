// ExtendedRecordMapを直接定義
export interface ExtendedRecordMap {
	[key: string]: any;
}

export interface Post {
	id: string;
	title: string;
	slug: string;
	date: string;
	publishedAt?: string;
	updatedAt?: string;
	description: string;
	excerpt: string;
	content: ExtendedRecordMap;
	author: Author;
	coverImage: string;
	tags: string[];
	featured: boolean;
	icon?: string | null;
}

export interface Author {
	name: string;
	image: string;
	bio: string;
}

export interface Profile {
	name: string;
	bio: string;
	avatar: string;
	role: string;
	social: SocialLinks;
	skills: string[];
	content: ExtendedRecordMap;
}

export interface SocialLinks extends Record<string, string | undefined> {
	twitter?: string;
	github?: string;
	linkedin?: string;
}

export interface DatabaseInfo {
	title: string;
	description: string;
	icon?: string;
	cover?: string;
	author?: string;
}

export interface SearchResult {
	posts: Post[];
	query: string;
	totalCount: number;
}

export interface PageInfo {
	currentPage: number;
	totalPages: number;
	postsPerPage: number;
	totalPosts: number;
}

export interface SEOData {
	title: string;
	description: string;
	canonical?: string;
	openGraph?: OpenGraphData;
	twitter?: TwitterData;
	structuredData?: any;
}

export interface OpenGraphData {
	title: string;
	description: string;
	url: string;
	image: string;
	type: string;
}

export interface TwitterData {
	card: string;
	title: string;
	description: string;
	image: string;
}

export interface NavigationItem {
	name: string;
	href: string;
}