import { browser } from '$app/environment';
import { writable } from 'svelte/store';

const STORAGE_KEY = 'color-theme';

/** @returns {'light' | 'dark' | 'system'} */
function getInitialTheme() {
	if (!browser) return 'system';
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === 'light' || stored === 'dark') {
			return stored;
		}
	} catch {
		/* ignore storage access errors */
	}
	return 'system';
}

/** @param {'light' | 'dark' | 'system'} value */
function applyTheme(value) {
	if (!browser) return;
	try {
		if (value === 'system') {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, value);
		}
	} catch {
		/* ignore storage access errors */
	}

	const resolved =
		value === 'system'
			? window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light'
			: value;
	document.documentElement.setAttribute('data-theme', resolved);
}

const theme = writable(getInitialTheme());

if (browser) {
	theme.subscribe(applyTheme);
	const mq = window.matchMedia('(prefers-color-scheme: dark)');
	mq.addEventListener('change', () => {
		if (getInitialTheme() === 'system') {
			applyTheme('system');
		}
	});
}

export default theme;
