import { getAllPosts, getPostBySlug, getDatabase, getProfile } from '../notion';
import type { DataStore } from './index';

export default {
	getAllPosts,
	getPostBySlug,
	getDatabase,
	getProfile
} as DataStore;
