import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { directoryRedirect } from './lib/plugins/directory-redirect';

export default defineConfig({
	base: './',
	appType: 'mpa',
	plugins: [directoryRedirect],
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
