import { browser } from '$app/environment';
import { writable } from 'svelte/store';

const STORAGE_KEY = 'color-theme';
const COOKIE_NAME = 'cot_theme';

/** @returns {'light' | 'dark' | 'system' | null} */
function readThemeCookie() {
	if (!browser) return null;
	try {
		const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
		if (match) {
			const val = decodeURIComponent(match[1]);
			if (val === 'light' || val === 'dark' || val === 'system') {
				return val;
			}
		}
	} catch {
		/* ignore cookie access errors */
	}
	return null;
}

/** @param {'light' | 'dark' | 'system'} value */
function writeThemeCookie(value) {
	if (!browser) return;
	try {
		const host = window.location.hostname;
		const domainAttr =
			host === 'cityoftraitors.com' || host.endsWith('.cityoftraitors.com')
				? '; Domain=.cityoftraitors.com'
				: '';
		const secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';
		document.cookie = `${COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax${domainAttr}${secureAttr}`;
	} catch {
		/* ignore cookie access errors */
	}
}

/** @returns {'light' | 'dark' | 'system'} */
function getInitialTheme() {
	if (!browser) return 'system';
	const fromCookie = readThemeCookie();
	if (fromCookie) return fromCookie;
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === 'light' || stored === 'dark' || stored === 'system') {
			return stored;
		}
	} catch {
		/* ignore storage access errors */
	}
	return 'system';
}

/** @param {'light' | 'dark' | 'system'} value
 *  @param {boolean} persist */
function applyTheme(value, persist = true) {
	if (!browser) return;
	if (persist) {
		try {
			if (value === 'system') {
				localStorage.removeItem(STORAGE_KEY);
			} else {
				localStorage.setItem(STORAGE_KEY, value);
			}
		} catch {
			/* ignore storage access errors */
		}
		writeThemeCookie(value);
	}

	const resolved =
		value === 'system'
			? window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light'
			: value;
	document.documentElement.setAttribute('data-theme', resolved);
	const themeColorMeta = document.querySelector('meta[name="theme-color"]:not([media])');
	if (themeColorMeta) {
		themeColorMeta.setAttribute('content', resolved === 'dark' ? '#0b0e14' : '#f4f3ef');
	}
}

const initialTheme = getInitialTheme();
const theme = writable(initialTheme);

if (browser) {
	let initialized = false;
	let currentTheme = initialTheme;
	theme.subscribe((value) => {
		currentTheme = value;
		applyTheme(value, initialized);
		initialized = true;
	});
	const mq = window.matchMedia('(prefers-color-scheme: dark)');
	mq.addEventListener('change', () => {
		if (currentTheme === 'system') {
			applyTheme('system', false);
		}
	});
}

export default theme;
