<script>
	import { tick } from 'svelte';

	/** @type {{ src: string; alt: string } | null} */
	export let image = null;
	/** @type {() => void} */
	export let onClose = () => {};

	/** @type {HTMLButtonElement | null} */
	let closeBtn = null;

	$: if (image) {
		tick().then(() => closeBtn?.focus());
	}

	/** @param {KeyboardEvent} event */
	function handleKeydown(event) {
		if (!image) return;
		if (event.key === 'Escape') {
			onClose();
			return;
		}
		if (event.key === 'Tab') {
			event.preventDefault();
			closeBtn?.focus();
		}
	}
</script>

<svelte:window on:keydown={handleKeydown} />

{#if image}
	<div class="lightbox-backdrop" role="dialog" aria-modal="true" aria-label="Expanded image preview">
		<button
			type="button"
			class="lightbox-dismiss"
			aria-label="Close image preview"
			tabindex="-1"
			on:click={onClose}
		></button>
		<button
			bind:this={closeBtn}
			type="button"
			class="lightbox-close"
			aria-label="Close image preview"
			on:click={onClose}
		>
			&times;
		</button>
		<figure class="lightbox-figure">
			<img src={image.src} alt={image.alt} />
			{#if image.alt}
				<figcaption>{image.alt}</figcaption>
			{/if}
		</figure>
	</div>
{/if}

<style>
	.lightbox-backdrop {
		position: fixed;
		inset: 0;
		z-index: 300;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background: rgba(2, 6, 23, 0.92);
	}

	.lightbox-dismiss {
		position: absolute;
		inset: 0;
		border: none;
		padding: 0;
		background: transparent;
		cursor: default;
	}

	.lightbox-close {
		position: fixed;
		top: 1rem;
		right: 1rem;
		z-index: 2;
		width: 42px;
		height: 42px;
		border-radius: var(--radius-sm);
		border: 1px solid #253044;
		background: #171f2e;
		color: #e8edf5;
		font-size: 1.6rem;
		line-height: 1;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.lightbox-close:hover {
		color: var(--color-accent-bright);
		border-color: var(--color-accent);
	}

	.lightbox-figure {
		position: relative;
		z-index: 1;
		margin: 0;
		max-width: min(1100px, 94vw);
		max-height: 90vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.lightbox-figure img {
		max-width: 100%;
		max-height: 82vh;
		width: auto;
		height: auto;
		border-radius: var(--radius-md);
		border: 1px solid #253044;
		box-shadow: var(--shadow-lg);
	}

	.lightbox-figure figcaption {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 0.92rem;
		color: #9aa7bc;
		text-align: center;
	}
</style>
