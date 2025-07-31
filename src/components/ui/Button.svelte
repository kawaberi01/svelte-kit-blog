<script lang="ts">
	import { cn } from '$lib/utils';
	
	export let variant: 'default' | 'secondary' | 'outline' | 'ghost' = 'default';
	export let size: 'sm' | 'default' | 'lg' = 'default';
	export let disabled = false;
	export let href: string | undefined = undefined;
	export let type: 'button' | 'submit' | 'reset' = 'button';
	
	// Svelte特有の属性を受け取る
	let className = '';
	export { className as class };
	
	// aria-label属性を追加
	export let ariaLabel: string | undefined = undefined;
	export { ariaLabel as 'aria-label' };
	
	const variants = {
		default: 'bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100',
		secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700',
		outline: 'border border-gray-300 bg-transparent hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800',
		ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800'
	};
	
	const sizes = {
		sm: 'px-3 py-1.5 text-sm',
		default: 'px-4 py-2',
		lg: 'px-6 py-3 text-lg'
	};
	
	const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:pointer-events-none';
	
	$: classes = cn(baseClasses, variants[variant], sizes[size], className);
</script>

{#if href}
	<a {href} class={classes} role="button" tabindex={disabled ? -1 : 0} aria-label={ariaLabel} on:click>
		<slot />
	</a>
{:else}
	<button {type} {disabled} class={classes} aria-label={ariaLabel} on:click>
		<slot />
	</button>
{/if}