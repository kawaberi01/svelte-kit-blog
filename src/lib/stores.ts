import { writable, derived, type Writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { Post } from './types';

// テーマ管理
export const theme: Writable<'light' | 'dark' | 'system'> = writable('system');

// 検索状態
export const searchQuery: Writable<string> = writable('');
export const searchResults: Writable<Post[]> = writable([]);
export const isSearching: Writable<boolean> = writable(false);

// ナビゲーション状態
export const currentPage: Writable<number> = writable(1);
export const totalPages: Writable<number> = writable(1);

// モバイルメニューの状態
export const isMobileMenuOpen: Writable<boolean> = writable(false);

// ローディング状態
export const isLoading: Writable<boolean> = writable(false);

// 派生ストア：ダークモードの判定
export const isDarkMode = derived([theme], ([$theme]) => {
	if (!browser) return false;
	
	if ($theme === 'system') {
		return window.matchMedia('(prefers-color-scheme: dark)').matches;
	}
	return $theme === 'dark';
});

// テーマの初期化と永続化
export function initializeTheme(): void {
	if (!browser) return;

	const stored = localStorage.getItem('theme');
	if (stored && ['light', 'dark', 'system'].includes(stored)) {
		theme.set(stored as 'light' | 'dark' | 'system');
		updateThemeClass(stored as 'light' | 'dark' | 'system');
	} else {
		updateThemeClass('system');
	}

	// システムテーマの変更を監視
	const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
	mediaQuery.addEventListener('change', () => {
		// systemテーマの場合のみ再計算を強制
		const currentTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'system' || 'system';
		if (currentTheme === 'system') {
			updateThemeClass('system');
		}
	});
}

// テーマの変更
export function setTheme(newTheme: 'light' | 'dark' | 'system'): void {
	if (!browser) return;
	
	theme.set(newTheme);
	localStorage.setItem('theme', newTheme);
	
	// HTML要素のクラスを更新
	updateThemeClass(newTheme);
}

// HTMLクラスの更新
function updateThemeClass(currentTheme: 'light' | 'dark' | 'system'): void {
	if (!browser) return;

	const root = document.documentElement;
	root.classList.remove('light', 'dark');

	if (currentTheme === 'system') {
		if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
			root.classList.add('dark');
		} else {
			root.classList.add('light');
		}
	} else {
		root.classList.add(currentTheme);
	}
}

// 検索の実行
export function performSearch(posts: Post[], query: string): void {
	if (!query.trim()) {
		searchResults.set([]);
		searchQuery.set('');
		return;
	}
	
	isSearching.set(true);
	searchQuery.set(query);
	
	const lowercaseQuery = query.toLowerCase();
	const filtered = posts.filter((post) =>
		post.title.toLowerCase().includes(lowercaseQuery) ||
		post.description.toLowerCase().includes(lowercaseQuery) ||
		post.excerpt.toLowerCase().includes(lowercaseQuery) ||
		post.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
	);
	
	searchResults.set(filtered);
	isSearching.set(false);
}

// 検索のクリア
export function clearSearch(): void {
	searchQuery.set('');
	searchResults.set([]);
	isSearching.set(false);
}

// モバイルメニューの切り替え
export function toggleMobileMenu(): void {
	isMobileMenuOpen.update((open) => !open);
}

// モバイルメニューを閉じる
export function closeMobileMenu(): void {
	isMobileMenuOpen.set(false);
}

// ページネーションの更新
export function updatePagination(current: number, total: number): void {
	currentPage.set(current);
	totalPages.set(total);
}

// ローディング状態の管理
export function setLoading(loading: boolean): void {
	isLoading.set(loading);
}