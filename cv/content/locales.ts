import type { Locale } from '../src/locale';
import type { LocaleStrings } from '../src/types';

export const name = 'Kristaps Austers';

export const strings: Record<Locale, LocaleStrings> = {
	en: {
		lang: 'en',
		page: 'work',
		cv: { href: 'CV (EN).pdf', label: 'Résumé.pdf' },
		current: 'Current',
		year: (year) => `${year}`,
	},
	lv: {
		lang: 'lv',
		page: 'darbs',
		cv: { href: 'CV.pdf', label: 'CV.pdf' },
		current: 'Pašlaik',
		year: (year) => `${year}.`,
	},
};
