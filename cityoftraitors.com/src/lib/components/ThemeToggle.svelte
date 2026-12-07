<script>
	import theme from '$lib/stores/theme.js';

	/** @type {Array<{ value: 'light' | 'dark' | 'system'; label: string }>} */
	const themes = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'system', label: 'System' }
	];
	function cycleTheme() {
		const order = /** @type {const} */ (['light', 'dark', 'system']);
		const nextIndex = (order.indexOf($theme) + 1) % order.length;
		$theme = order[nextIndex];
	}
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
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M5.28 18.72l1.42-1.42M17.3 6.7l1.42-1.42" />
				</svg>
			{:else if value === 'dark'}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
				</svg>
			{:else}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<rect width="18" height="12.5" x="3" y="3.5" rx="1.5" />
					<path d="M8.5 20.5h7M12 16v4.5" />
				</svg>
			{/if}
		</button>
	{/each}
</div>

<button
	type="button"
	class="theme-cycle"
	on:click={cycleTheme}
	aria-label="Color theme: {$theme}. Switch theme"
	title="Theme: {$theme} (click to switch)"
>
	{#if $theme === 'light'}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M5.28 18.72l1.42-1.42M17.3 6.7l1.42-1.42" />
		</svg>
	{:else if $theme === 'dark'}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
		</svg>
	{:else}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<rect width="18" height="12.5" x="3" y="3.5" rx="1.5" />
			<path d="M8.5 20.5h7M12 16v4.5" />
		</svg>
	{/if}
</button>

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

	.theme-cycle {
		display: none;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		padding: 0;
		background-color: var(--color-bg-secondary);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		color: var(--color-text-muted);
		cursor: pointer;
		flex-shrink: 0;
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.theme-cycle:hover {
		background-color: var(--color-surface-hover);
		color: var(--color-primary);
		border-color: var(--color-border-hover);
	}

	@media (max-width: 640px) {
		.theme-toggle {
			display: none;
		}

		.theme-cycle {
			display: inline-flex;
		}
	}
</style>
