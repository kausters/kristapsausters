import { join, relative } from 'node:path';
import { runnerImport, type Plugin } from 'vite';
import type { Locale } from '../../cv/src/locale';

type RenderModule = typeof import('../../cv/src/render');

/**
 * Replaces the listed HTML entry files with CV pages rendered from `cv/content` by React.
 * `pages` maps entry paths relative to the Vite root (e.g. `work/index.html`) to the page locale.
 * The render module is loaded fresh on each transform, and the dev server reloads on any non-style change under `cv/`.
 */
export function cvPages(pages: Readonly<Record<string, Locale>>): Plugin {
	let root = process.cwd();

	return {
		name: 'cv-pages',
		configResolved(config) {
			root = config.root;
		},
		configureServer(server) {
			const cvDir = join(root, 'cv');
			server.watcher.on('change', (file) => {
				if (file.startsWith(cvDir) && !file.endsWith('.scss')) {
					server.ws.send({ type: 'full-reload' });
				}
			});
		},
		transformIndexHtml: {
			order: 'pre',
			async handler(_html, ctx) {
				const locale = pages[relative(root, ctx.filename)];
				if (!locale) {
					return;
				}
				const { module } = await runnerImport<RenderModule>(join(root, 'cv/src/render.tsx'), {
					configFile: false,
					root,
				});
				return module.renderPage(locale);
			},
		},
	};
}
