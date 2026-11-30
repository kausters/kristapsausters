import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Connect, Plugin } from 'vite';

/**
 * Redirects `/dir` to `/dir/` when `dir/index.html` exists under `servedRoot`, matching GitHub Pages.
 * Pages use relative URLs (`base: './'`), so they only resolve correctly from the trailing-slash URL.
 */
function redirectToDirectory(servedRoot: string): Connect.NextHandleFunction {
	return (req, res, next) => {
		const url = new URL(req.url ?? '/', 'http://localhost');
		if (!url.pathname.endsWith('/') && existsSync(join(servedRoot, decodeURIComponent(url.pathname), 'index.html'))) {
			res.writeHead(301, { Location: `${url.pathname}/${url.search}` });
			res.end();
			return;
		}
		next();
	};
}

export const directoryRedirect: Plugin = {
	name: 'directory-redirect',
	configureServer(server) {
		server.middlewares.use(redirectToDirectory(server.config.root));
	},
	configurePreviewServer(server) {
		server.middlewares.use(redirectToDirectory(resolve(server.config.root, server.config.build.outDir)));
	},
};
