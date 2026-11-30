import type { Localizable } from './locale';
import type { Markdown } from './markdown';

/** Section value for ongoing jobs, headed by the locale's "current" label. */
export const CURRENT = 'current';

export interface Job {
	/** Jobs with equal adjacent `section` values share one `<section>`, headed by the year or the "current" label. */
	section: typeof CURRENT | number;
	title: Localizable<string>;
	/** Second heading line, rendered in `<small>`. */
	subtitle?: Localizable<string>;
	/** Inline markdown, usually a single link. */
	company?: Localizable<Markdown>;
	when: Localizable<string>;
	where: string;
	/** Paragraphs and an optional project list. */
	body: Localizable<Markdown>;
}

export interface LocaleStrings {
	lang: string;
	/** Page name, appended to the person's name in the title. */
	page: string;
	/** Résumé PDF, relative to the page. */
	cv: { href: string; label: string };
	/** Section heading for current jobs. */
	current: string;
	year: (year: number) => string;
}
