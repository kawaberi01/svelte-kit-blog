import { dataStore } from '$lib/data';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	try {
		const profile = await dataStore.getProfile();

		return {
			profile
		};
	} catch (error) {
		console.error('Error loading profile:', error);
		// エラーが発生してもプロフィールページは表示する（デフォルト値で）
		return {
			profile: {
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
				content: {} as any
			}
		};
	}
};
