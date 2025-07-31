import { NotionAPI } from 'notion-client';
import { getPageImageUrls } from 'notion-utils';
import type { ExtendedRecordMap } from './types';
import type { Post, Profile, DatabaseInfo } from './types';
import { mockPosts, mockProfile, mockDatabase, shouldUseMockData } from './mock-data';

const NOTION_API_BASE = 'https://notion-api.splitbee.io/v1';

// 環境変数の取得（SvelteKit対応）
function getEnvVar(key: string): string {
	if (typeof process !== 'undefined' && process.env) {
		return process.env[key] || '';
	}
	// Cloudflare Workers環境での環境変数取得
	if (typeof globalThis !== 'undefined' && (globalThis as any).env) {
		return (globalThis as any).env[key] || '';
	}
	return '';
}

const NOTION_PAGE_ID = getEnvVar('NOTION_PAGE_ID');
const NOTION_PROFILE_ID = getEnvVar('NOTION_PROFILE_ID');

const notion = new NotionAPI();

interface NotionBlock {
	value: {
		type: string;
		format?: {
			page_cover?: string;
			page_icon?: string;
		};
		properties?: {
			title?: string[][];
			description?: string[][];
			role?: string[][];
			twitter?: string[][];
			github?: string[][];
			linkedin?: string[][];
			skills?: string[][];
		};
	};
}

// Notionの画像URLを適切な形式に変換する関数
function formatImageUrl(url: string, blockId: string): string {
	if (!url) return '/default-cover.jpg';

	// attachmentスキームの処理
	if (url.startsWith('attachment:')) {
		const attachmentId = url.split(':')[1].split(':')[0];
		return `https://www.notion.so/image/${encodeURIComponent(
			`https://prod-files-secure.s3.us-west-2.amazonaws.com/${attachmentId}`
		)}?table=block&id=${blockId}&width=3840`;
	}

	// signed URLの処理
	if (url.includes('/signed/')) {
		const signedId = url.split('/signed/')[1].split('?')[0];
		return `https://www.notion.so/image/${encodeURIComponent(
			`https://prod-files-secure.s3.us-west-2.amazonaws.com/${signedId}`
		)}?table=block&id=${blockId}&width=3840`;
	}

	if (url.startsWith('/images')) {
		return `https://www.notion.so${url}`;
	}

	if (url.startsWith('https://prod-files-secure')) {
		return `https://www.notion.so/image/${encodeURIComponent(
			url
		)}?table=block&id=${blockId}&width=3840`;
	}

	// 外部URLの場合
	if (url.startsWith('http')) {
		return `https://www.notion.so/image/${encodeURIComponent(
			url
		)}?table=block&id=${blockId}&width=3840`;
	}

	return url;
}

// キャッシュ機能（簡易版）
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 10 * 60 * 1000; // 10分

function getCachedData<T>(key: string): T | null {
	const cached = cache.get(key);
	if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
		return cached.data as T;
	}
	cache.delete(key);
	return null;
}

function setCachedData<T>(key: string, data: T): void {
	cache.set(key, { data, timestamp: Date.now() });
}

export async function getAllPosts(): Promise<Post[]> {
	// 開発環境でNotionの設定がない場合はモックデータを使用
	if (shouldUseMockData()) {
		return mockPosts;
	}

	const cacheKey = 'all-posts';
	const cached = getCachedData<Post[]>(cacheKey);
	if (cached) return cached;

	try {
		const res = await fetch(`${NOTION_API_BASE}/table/${NOTION_PAGE_ID}`);

		if (!res.ok) {
			throw new Error(`Failed to fetch posts: ${res.status}`);
		}

		const posts = await res.json();

		// 各投稿のページ情報を取得してカバー画像を取得
		const postsWithCover = await Promise.all(
			posts
				.filter((post: any) => post.Public)
				.map(async (post: any) => {
					const pageRes = await fetch(`${NOTION_API_BASE}/page/${post.id}`);
					const page = await pageRes.json();

					// ページの最初のブロックを取得し、その値を確認
					const firstBlock = Object.values(page).find(
						(block): block is NotionBlock =>
							(block as NotionBlock)?.value?.type === 'page'
					);

					// カバー画像の処理
					let coverImage = '/default-cover.jpg';
					if (firstBlock?.value?.format?.page_cover) {
						const coverUrl = firstBlock.value.format.page_cover;
						if (coverUrl.startsWith('https://prod-files-secure')) {
							// S3のURLの場合
							coverImage = `https://www.notion.so/image/${encodeURIComponent(
								coverUrl
							)}?table=block&id=${post.id}&width=3840`;
						} else if (coverUrl.startsWith('/images')) {
							// Notionの内部画像の場合
							coverImage = `https://www.notion.so${coverUrl}`;
						} else {
							// その他のURLの場合
							coverImage = `https://www.notion.so/image/${encodeURIComponent(
								coverUrl
							)}?table=block&id=${post.id}&width=3840`;
						}
					}

					// アイコンの処理
					let icon = null;
					if (firstBlock?.value?.format?.page_icon) {
						const pageIcon = firstBlock.value.format.page_icon;
						if (
							pageIcon.length === 1 ||
							pageIcon.length === 2 ||
							pageIcon.startsWith('🏺') // 絵文字の場合
						) {
							// 絵文字の場合
							icon = pageIcon;
						} else if (pageIcon.startsWith('http')) {
							// 画像URLの場合
							icon = pageIcon;
						} else if (pageIcon.includes('notion.so')) {
							// Notion内部の絵文字URLの場合
							try {
								const decodedIcon = decodeURIComponent(pageIcon);
								if (decodedIcon.startsWith('🏺')) {
									icon = decodedIcon;
								} else {
									icon = pageIcon;
								}
							} catch {
								icon = pageIcon;
							}
						}
					}

					// 著者画像の処理
					let authorImage = post.AuthorImage || '/default-avatar.png';
					if (firstBlock?.value?.format?.page_icon) {
						const pageIcon = firstBlock.value.format.page_icon;
						if (
							pageIcon.length === 1 ||
							pageIcon.length === 2 ||
							pageIcon.startsWith('🏺') // 絵文字の場合
						) {
							// 絵文字の場合
							authorImage = pageIcon;
						} else if (pageIcon.startsWith('http')) {
							// 画像URLの場合
							authorImage = pageIcon;
						} else if (pageIcon.includes('notion.so')) {
							// Notion内部の絵文字URLの場合
							try {
								const decodedIcon = decodeURIComponent(pageIcon);
								if (decodedIcon.startsWith('🏺')) {
									authorImage = decodedIcon;
								} else {
									authorImage = pageIcon;
								}
							} catch {
								authorImage = pageIcon;
							}
						}
					}

					const date = post.Published
						? new Date(post.Published).toISOString().split('T')[0]
						: new Date().toISOString().split('T')[0];

					return {
						id: post.id,
						title: post.Name || '無題',
						slug: post.Slug || `untitled-${post.id}`,
						date,
						author: {
							name: post.Author || '匿名',
							image: authorImage,
							bio: post.AuthorBio || ''
						},
						coverImage,
						tags: Array.isArray(post.Tags) ? post.Tags : [],
						description: post.Description || '',
						excerpt: post.Description || '',
						content: {} as ExtendedRecordMap,
						featured: post.Featured || false,
						icon
					};
				})
		);

		const sortedPosts = postsWithCover.sort((a, b) => {
			if (a.featured && !b.featured) return -1;
			if (!a.featured && b.featured) return 1;
			return new Date(b.date).getTime() - new Date(a.date).getTime();
		});

		setCachedData(cacheKey, sortedPosts);
		return sortedPosts;
	} catch (error) {
		console.error('Error fetching all posts:', error);
		return [];
	}
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
	// 開発環境でNotionの設定がない場合はモックデータを使用
	if (shouldUseMockData()) {
		return mockPosts.find((post) => post.slug === slug) || null;
	}

	const cacheKey = `post-${slug}`;
	const cached = getCachedData<Post>(cacheKey);
	if (cached) return cached;

	try {
		const posts = await getAllPosts();
		const post = posts.find((p: Post) => p.slug === slug);

		if (!post || !post.title) return null;

		// NotionAPIを使用してrecordMapを取得
		const recordMap = await notion.getPage(post.id);

		// アイコンの取得
		const block = Object.values(recordMap.block)[0]?.value;
		let icon = null;

		if (block?.format?.page_icon) {
			const pageIcon = block.format.page_icon;
			if (
				pageIcon.length === 1 ||
				pageIcon.length === 2 ||
				pageIcon.startsWith('🏺') // 絵文字の場合
			) {
				// 絵文字の場合
				icon = pageIcon;
			} else if (pageIcon.startsWith('http')) {
				// 画像URLの場合
				icon = pageIcon;
			} else if (pageIcon.includes('notion.so')) {
				// Notion内部の絵文字URLの場合
				try {
					const decodedIcon = decodeURIComponent(pageIcon);
					if (decodedIcon.startsWith('🏺')) {
						icon = decodedIcon;
					} else {
						icon = pageIcon;
					}
				} catch {
					icon = pageIcon;
				}
			}
		}

		const postWithContent = {
			...post,
			content: recordMap,
			icon
		};

		setCachedData(cacheKey, postWithContent);
		return postWithContent;
	} catch (error) {
		console.error(`Error fetching post with slug ${slug}:`, error);
		return null;
	}
}

export async function getDatabase(): Promise<DatabaseInfo> {
	// 開発環境でNotionの設定がない場合はモックデータを使用
	if (shouldUseMockData()) {
		return mockDatabase;
	}

	const cacheKey = 'database-info';
	const cached = getCachedData<DatabaseInfo>(cacheKey);
	if (cached) return cached;

	try {
		const recordMap = await notion.getPage(NOTION_PAGE_ID);

		getPageImageUrls(recordMap, {
			mapImageUrl: (url: string, block: any) => {
				if (url.startsWith('/images')) {
					return `https://www.notion.so${url}`;
				}

				if (url.startsWith('https://prod-files-secure')) {
					const encoded = encodeURIComponent(url);
					return `https://www.notion.so/image/${encoded}?table=block&id=${block.id}&cache=v2`;
				}

				return url;
			}
		});

		const block = Object.values(recordMap.block)[0]?.value;

		if (!block) {
			throw new Error('No block data found');
		}

		// アイコンの処理を修正
		let icon;
		if (block?.format?.page_icon) {
			// 絵文字の場合は直接その文字を使用
			if (block.format.page_icon.length === 1 || block.format.page_icon.length === 2) {
				icon = block.format.page_icon; // 絵文字をそのまま返す
			} else {
				// 画像URLの場合は変換処理
				icon = `https://www.notion.so/image/${encodeURIComponent(
					block.format.page_icon
				)}?table=block&id=${block.id}&cache=v2`;
			}
		}

		// データベースのプロパティから追加情報を取得
		const properties = block?.properties || {};
		const author = properties.author?.[0]?.[0];

		// descriptionの取得を試みる
		// 1. プロパティからの取得
		let description = properties.description?.[0]?.[0];

		// 2. プロパティになければ、最初のテキストブロックを探す
		if (!description) {
			const blocks = Object.values(recordMap.block);
			const textBlock = blocks.find(
				(block) =>
					block?.value?.type === 'text' && block?.value?.properties?.title?.[0]?.[0]
			);
			description = textBlock?.value?.properties?.title?.[0]?.[0];
		}

		const result = {
			icon,
			cover: block?.format?.page_cover
				? block.format.page_cover.startsWith('/images')
					? `https://www.notion.so${block.format.page_cover}`
					: block.format.page_cover
				: undefined,
			title: block?.properties?.title?.[0]?.[0] || 'Blog',
			author,
			description:
				description || 'SvelteKitで構築されたNotionベースのブログアプリケーション'
		};

		setCachedData(cacheKey, result);
		return result;
	} catch (error) {
		console.error('Failed to fetch database:', error);
		return {
			icon: undefined,
			cover: undefined,
			title: 'SvelteKit Blog',
			author: undefined,
			description: 'SvelteKitで構築されたNotionベースのブログアプリケーション'
		};
	}
}

export async function getProfile(): Promise<Profile> {
	// 開発環境でNotionの設定がない場合はモックデータを使用
	if (shouldUseMockData()) {
		return mockProfile;
	}

	const cacheKey = 'profile';
	const cached = getCachedData<Profile>(cacheKey);
	if (cached) return cached;

	try {
		// メインページからコンテンツを取得
		const recordMap = await notion.getPage(NOTION_PAGE_ID);

		// 画像URLを適切に処理
		getPageImageUrls(recordMap, {
			mapImageUrl: (url: string, block: any) => {
				if (url.startsWith('/images')) {
					return `https://www.notion.so${url}`;
				}

				if (url.startsWith('https://prod-files-secure')) {
					const encoded = encodeURIComponent(url);
					return `https://www.notion.so/image/${encoded}?table=block&id=${block.id}&cache=v2`;
				}

				return url;
			}
		});

		// プロフィールページのブロックを探す
		const blocks = Object.values(recordMap.block);
		const profileBlock = blocks.find((block) => {
			const value = block?.value;
			if (!value) return false;

			// より広範な検索条件を設定
			const text = JSON.stringify(value);
			const hasProfileText =
				text.includes('Profile') ||
				text.includes('プロフィール') ||
				text.includes(NOTION_PROFILE_ID);

			return hasProfileText;
		});

		if (!profileBlock) {
			throw new Error('Profile block not found in the main page');
		}

		// プロフィールページのIDを取得
		const profileId = profileBlock.value.id;

		// プロフィールページの内容を取得
		const profileRecordMap = await notion.getPage(profileId);

		// SNSリンクを探す
		const socialLinks = Object.values(profileRecordMap.block).reduce(
			(acc: any, block) => {
				const value = block?.value;
				if (!value || value.type !== 'text') return acc;

				const text = JSON.stringify(value.properties || {});

				// TwitterリンクをチェックしてURLを抽出
				if (text.includes('Twitter') || text.includes('twitter.com')) {
					const match = text.match(/https:\/\/twitter\.com\/[^\s"]+/);
					if (match) acc.twitter = match[0];
				}

				// GitHubリンクをチェックしてURLを抽出
				if (text.includes('GitHub') || text.includes('github.com')) {
					const match = text.match(/https:\/\/github\.com\/[^\s"]+/);
					if (match) acc.github = match[0];
				}

				// LinkedInリンクをチェックしてURLを抽出
				if (text.includes('LinkedIn') || text.includes('linkedin.com')) {
					const match = text.match(/https:\/\/[^\s"]*linkedin\.com[^\s"]+/);
					if (match) acc.linkedin = match[0];
				}

				return acc;
			},
			{}
		);

		// ページの基本情報を取得
		const block = Object.values(profileRecordMap.block)[0]?.value;
		const pageTitle = block?.properties?.title?.[0]?.[0] || 'Profile';

		const profile = {
			name: pageTitle,
			bio: '',
			avatar: '/default-avatar.png',
			role: '',
			social: {
				twitter: socialLinks.twitter || '',
				github: socialLinks.github || '',
				linkedin: socialLinks.linkedin || ''
			},
			skills: [],
			content: profileRecordMap
		};

		setCachedData(cacheKey, profile);
		return profile;
	} catch (error) {
		console.error('Failed to fetch profile:', error);
		return {
			name: '名前未設定',
			bio: '',
			avatar: '/default-avatar.png',
			role: '役職未設定',
			social: {
				twitter: '',
				github: '',
				linkedin: ''
			},
			skills: [],
			content: {} as ExtendedRecordMap
		};
	}
}