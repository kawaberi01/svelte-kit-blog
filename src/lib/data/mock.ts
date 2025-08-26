import { mockPosts, mockProfile, mockDatabase } from '../mock-data';
import type { DataStore } from './index';

export default {
	async getAllPosts() {
		return mockPosts;
	},
	async getPostBySlug(slug: string) {
		return mockPosts.find((post) => post.slug === slug) || null;
	},
	async getDatabase() {
		return mockDatabase;
	},
	async getProfile() {
		return mockProfile;
	}
} satisfies DataStore;
