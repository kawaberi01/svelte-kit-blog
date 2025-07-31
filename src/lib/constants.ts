// ページネーション設定
export const POSTS_PER_PAGE = 6;

// SEO設定
export const SITE_CONFIG = {
	title: 'SvelteKit Blog',
	description: 'NotionベースのブログアプリケーションをSvelteKitで構築',
	url: 'https://your-domain.com',
	author: 'Blog Author',
	email: 'author@example.com',
	ogImage: '/og-image.png',
	favicon: '/favicon.ico'
};

// ナビゲーション設定
export const NAVIGATION_ITEMS = [
	{ name: 'ホーム', href: '/' },
	{ name: 'タグ', href: '/tags' },
	{ name: 'プロフィール', href: '/profile' }
];

// ソーシャルリンク
export const SOCIAL_LINKS = {
	twitter: 'https://twitter.com/yourhandle',
	github: 'https://github.com/yourusername',
	linkedin: 'https://linkedin.com/in/yourprofile'
};

// テーマ設定
export const THEME_OPTIONS = [
	{ value: 'light', label: 'ライト' },
	{ value: 'dark', label: 'ダーク' },
	{ value: 'system', label: 'システム' }
] as const;

// 検索設定
export const SEARCH_CONFIG = {
	placeholder: '記事を検索...',
	minQueryLength: 2,
	debounceMs: 300,
	maxResults: 50
};

// アニメーション設定
export const ANIMATION_CONFIG = {
	duration: 200,
	easing: 'ease-out'
};

// エラーメッセージ
export const ERROR_MESSAGES = {
	notFound: 'ページが見つかりません',
	serverError: 'サーバーエラーが発生しました',
	networkError: 'ネットワークエラーが発生しました',
	noResults: '検索結果が見つかりません',
	loadingError: 'データの読み込みに失敗しました'
};

// ローカルストレージキー
export const STORAGE_KEYS = {
	theme: 'blog-theme',
	lastVisited: 'blog-last-visited',
	searchHistory: 'blog-search-history'
};