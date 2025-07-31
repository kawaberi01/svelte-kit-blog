<script lang="ts">
	import { onMount } from 'svelte';
	import { theme, isDarkMode, setTheme, initializeTheme } from '$lib/stores';
	import Button from './ui/Button.svelte';
	
	let mounted = false;
	
	onMount(() => {
		initializeTheme();
		mounted = true;
	});
	
	function toggleTheme() {
		const currentTheme = $theme;
		if (currentTheme === 'light') {
			setTheme('dark');
		} else if (currentTheme === 'dark') {
			setTheme('system');
		} else {
			setTheme('light');
		}
	}
	
	function getThemeIcon(currentTheme: string, isDark: boolean): string {
		if (currentTheme === 'system') {
			return isDark ? '🌙' : '☀️';
		}
		return currentTheme === 'dark' ? '🌙' : '☀️';
	}
	
	function getThemeLabel(currentTheme: string): string {
		switch (currentTheme) {
			case 'light':
				return 'ライト';
			case 'dark':
				return 'ダーク';
			case 'system':
				return 'システム';
			default:
				return 'システム';
		}
	}
</script>

{#if mounted}
	<Button
		variant="ghost"
		size="sm"
		on:click={toggleTheme}
		aria-label="テーマを切り替える"
		title={`現在のテーマ: ${getThemeLabel($theme)}`}
	>
		<span class="text-lg" role="img" aria-hidden="true">
			{getThemeIcon($theme, $isDarkMode)}
		</span>
		<span class="sr-only">テーマを切り替える</span>
	</Button>
{:else}
	<!-- サーバーサイドレンダリング中は何も表示しない -->
	<div class="w-8 h-8"></div>
{/if}