<script>
	import theme from '$lib/stores/theme.js';

	/** @type {Array<{ value: 'light' | 'dark' | 'system'; label: string }>} */
	const themes = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'system', label: 'System' }
	];
</script>

<div class="theme-toggle" role="radiogroup" aria-label="Color theme selector">
	{#each themes as { value, label } (value)}
		<button
			type="button"
			class="theme-option"
			class:active={$theme === value}
			role="radio"
			aria-checked={$theme === value}
			on:click={() => ($theme = value)}
			aria-label="Set theme to {label}"
			title="Set theme to {label}"
		>
			{#if value === 'light'}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
				</svg>
			{:else if value === 'dark'}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
				</svg>
			{:else}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<rect width="20" height="14" x="2" y="3" rx="2" />
					<line x1="8" x2="16" y1="21" y2="21" />
					<line x1="12" x2="12" y1="17" y2="21" />
				</svg>
			{/if}
		</button>
	{/each}
</div>

<style>
	.theme-toggle {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		gap: 0.25rem;
		background-color: var(--color-bg-secondary);
		border-radius: var(--radius-sm);
		padding: 0.2rem;
		border: 1px solid var(--color-border);
	}

	.theme-option {
		padding: 0.35rem 0.5rem;
		border: 1px solid transparent;
		background: none;
		cursor: pointer;
		border-radius: var(--radius-xs);
		color: var(--color-text-muted);
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.theme-option:hover:not(.active) {
		background-color: var(--color-surface-hover);
		color: var(--color-primary);
	}

	.theme-option.active {
		background-color: var(--color-bg-elevated);
		color: var(--color-primary);
		border-color: var(--color-border-hover);
		box-shadow: var(--shadow-sm);
	}
</style>
