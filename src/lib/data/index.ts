import type { Post, Profile, DatabaseInfo } from '$lib/types';

export interface DataStore {
	getAllPosts(): Promise<Post[]>;
	getPostBySlug(slug: string): Promise<Post | null>;
	getDatabase(): Promise<DatabaseInfo>;
	getProfile(): Promise<Profile>;
}

function getEnvVar(key: string): string {
	if (typeof process !== 'undefined' && process.env) {
		return process.env[key] || '';
	}
	if (typeof globalThis !== 'undefined' && (globalThis as any).env) {
		return (globalThis as any).env[key] || '';
	}
	return '';
}

async function createDataStore(): Promise<DataStore> {
	const provider = getEnvVar('DATA_PROVIDER') || 'notion';
	switch (provider) {
		case 'mock':
			return (await import('./mock')).default;
		case 'notion':
		default:
			return (await import('./notion')).default;
	}
}

export const dataStore: DataStore = await createDataStore();

export type { DataStore as IDataStore };
