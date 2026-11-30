import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { cvPages } from './lib/plugins/cv-pages.ts';
import { directoryRedirect } from './lib/plugins/directory-redirect.ts';

export default defineConfig({
	base: './',
	appType: 'mpa',
	plugins: [
		directoryRedirect,
		cvPages({
			'work/index.html': 'en',
			'darbs/index.html': 'lv',
		}),
	],
	build: {
		rollupOptions: {
			input: {
				main: resolve(import.meta.dirname, 'index.html'),
				darbs: resolve(import.meta.dirname, 'darbs/index.html'),
				work: resolve(import.meta.dirname, 'work/index.html'),
			},
		},
	},
});
