<script>
	import { tick } from 'svelte';

	export let open = false;
	export let inviteUrl = '';
	/** @type {() => void} */
	export let onClose = () => {};

	/** @type {HTMLDivElement | null} */
	let modalEl = null;

	$: if (open) {
		focusPrimaryAction();
	}

	async function focusPrimaryAction() {
		await tick();
		const primaryBtn = modalEl?.querySelector(
			'.modal-card .modal-btn-primary, .modal-card a[href], .modal-card button'
		);
		if (primaryBtn instanceof HTMLElement) {
			primaryBtn.focus();
		}
	}

	/** @param {KeyboardEvent} event */
	function handleWindowKeydown(event) {
		if (!open) return;
		if (event.key === 'Escape') {
			onClose();
			return;
		}
		if (event.key === 'Tab' && modalEl) {
			const focusables = Array.from(
				modalEl.querySelectorAll(
					'.modal-card a[href], .modal-card button:not([disabled]), .modal-card [tabindex]:not([tabindex="-1"])'
				)
			).filter((el) => el instanceof HTMLElement);
			if (focusables.length === 0) return;
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}
	}
</script>

<svelte:window on:keydown={handleWindowKeydown} />

{#if open}
	<div
		bind:this={modalEl}
		class="modal-backdrop"
		role="dialog"
		aria-modal="true"
		aria-labelledby="cot-discord-title"
		tabindex="-1"
	>
		<button
			type="button"
			class="modal-dismiss"
			aria-label="Close dialog"
			tabindex="-1"
			on:click={onClose}
		></button>
		<div class="modal-card">
			<button type="button" class="modal-close" aria-label="Close dialog" on:click={onClose}>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.65"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M18 6 6 18M6 6l12 12" />
				</svg>
			</button>
			<h2 id="cot-discord-title">Join the City of Traitors Discord</h2>
			<p class="modal-body">
				This link is a <strong>temporary invite</strong> to the City of Traitors Discord server.
				Once you arrive, please <strong>select a role</strong> in the server so your membership
				sticks permanently.
			</p>
			<div class="modal-actions">
				<button type="button" class="modal-btn modal-btn-secondary" on:click={onClose}>
					Cancel
				</button>
				<a
					href={inviteUrl}
					class="modal-btn modal-btn-primary"
					target="_blank"
					rel="noopener noreferrer"
					on:click={onClose}
				>
					Continue to Discord
				</a>
			</div>
		</div>
	</div>
{/if}

<style>
	.modal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 300;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.25rem;
		background: var(--color-backdrop);
	}

	.modal-dismiss {
		position: absolute;
		inset: 0;
		border: none;
		padding: 0;
		background: transparent;
		cursor: default;
	}

	.modal-card {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: 460px;
		padding: 1.85rem;
		border-radius: var(--radius-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		box-shadow: var(--shadow-lg);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.modal-close {
		position: absolute;
		top: 0.85rem;
		right: 0.85rem;
		width: 36px;
		height: 36px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: transparent;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		color: var(--color-text-muted);
		font-size: 1.35rem;
		line-height: 1;
		cursor: pointer;
		transition:
			color 0.2s ease,
			background-color 0.2s ease,
			border-color 0.2s ease;
	}

	.modal-close:hover {
		color: var(--color-primary);
		background: var(--color-surface-hover);
		border-color: var(--color-border);
	}

	.modal-card h2 {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 1.25rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		color: var(--color-primary);
	}

	.modal-body {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.96rem;
		line-height: 1.65;
		color: var(--color-text);
	}

	.modal-body strong {
		color: var(--color-primary);
	}

	.modal-actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	.modal-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.65rem 1.2rem;
		border-radius: var(--radius-sm);
		font-family: var(--font-sans);
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.modal-btn-primary {
		background: var(--color-accent);
		color: var(--color-text-on-accent);
		border: 1px solid var(--color-accent);
	}

	.modal-btn-primary:hover {
		background: var(--color-accent-bright);
		border-color: var(--color-accent-bright);
		color: var(--color-text-on-accent);
	}

	.modal-btn-secondary {
		background: var(--color-bg-secondary);
		color: var(--color-primary);
		border: 1px solid var(--color-border);
	}

	.modal-btn-secondary:hover {
		background: var(--color-surface-hover);
		border-color: var(--color-border-hover);
	}

	@media (max-width: 640px) {
		.modal-card {
			padding: 1.4rem;
		}

		.modal-actions {
			flex-direction: column-reverse;
		}

		.modal-btn {
			width: 100%;
			min-height: 44px;
		}
	}
</style>
