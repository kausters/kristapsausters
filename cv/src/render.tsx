import { renderToStaticMarkup } from 'react-dom/server';
import { jobs } from '../content/jobs';
import { name, strings } from '../content/locales';
import { CvPage } from './components/CvPage';
import type { Locale } from './locale';

export function renderPage(locale: Locale): string {
	const markup = renderToStaticMarkup(<CvPage locale={locale} name={name} strings={strings[locale]} jobs={jobs} />);
	return `<!DOCTYPE html>${markup}`;
}
