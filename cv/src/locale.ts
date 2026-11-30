export const locales = ['en', 'lv'] as const;
export type Locale = (typeof locales)[number];

/** A value with a separate variant per locale. */
export class Localized<T> {
	constructor(readonly values: Readonly<Record<Locale, T>>) {}
}

export function localized<T>(values: Record<Locale, T>): Localized<T> {
	return new Localized(values);
}

/** A value shared by all locales, or a `Localized` set of per-locale variants. */
export type Localizable<T> = T | Localized<T>;

export function resolve<T>(value: Localizable<T>, locale: Locale): T {
	return value instanceof Localized ? value.values[locale] : value;
}
