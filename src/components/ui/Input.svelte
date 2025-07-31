<script lang="ts">
	import { cn } from '$lib/utils';
	
	export let type: string = 'text';
	export let value: string = '';
	export let placeholder: string = '';
	export let disabled = false;
	export let error = false;
	export let size: 'sm' | 'default' | 'lg' = 'default';
	
	// id属性を追加
	export let id: string | undefined = undefined;
	
	const sizes = {
		sm: 'px-2.5 py-1.5 text-sm',
		default: 'px-3 py-2',
		lg: 'px-4 py-3 text-lg'
	};
	
	const baseClasses = 'w-full rounded-md border bg-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
	const normalClasses = 'border-gray-300 focus:border-gray-500 focus:ring-gray-500 dark:border-gray-600 dark:focus:border-gray-400 dark:focus:ring-gray-400';
	const errorClasses = 'border-red-500 focus:border-red-500 focus:ring-red-500';
	
	$: classes = cn(baseClasses, sizes[size], error ? errorClasses : normalClasses);
</script>

<input
	{id}
	{type}
	{placeholder}
	{disabled}
	bind:value
	class={classes}
	on:input
	on:change
	on:focus
	on:blur
	on:keydown
/>