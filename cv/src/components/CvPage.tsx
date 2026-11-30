import type { Locale } from '../locale';
import { CURRENT, type Job, type LocaleStrings } from '../types';
import { JobArticle } from './JobArticle';

interface CvPageProps {
	locale: Locale;
	name: string;
	strings: LocaleStrings;
	jobs: readonly Job[];
}

interface JobGroup {
	section: Job['section'];
	jobs: Job[];
}

/** Groups adjacent jobs with equal `section` values, keeping their order. */
function groupBySection(jobs: readonly Job[]): JobGroup[] {
	const groups: JobGroup[] = [];
	for (const job of jobs) {
		const last = groups.at(-1);
		if (last?.section === job.section) {
			last.jobs.push(job);
		} else {
			groups.push({ section: job.section, jobs: [job] });
		}
	}
	return groups;
}

export function CvPage({ locale, name, strings, jobs }: CvPageProps) {
	const title = `${name}: ${strings.page}`;

	return (
		<html lang={strings.lang}>
			<head>
				<meta charSet="utf-8" />
				<meta name="description" content={title} />
				<title>{title}</title>
				<link href="/cv/src/style.scss" rel="stylesheet" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			</head>
			<body>
				<header>
					<h1>{name}</h1>
					<a href={strings.cv.href}>{strings.cv.label}</a>
				</header>
				{groupBySection(jobs).map(({ section, jobs }) => (
					<section key={section}>
						<h1>{section === CURRENT ? strings.current : strings.year(section)}</h1>
						{jobs.map((job, index) => (
							<JobArticle key={index} job={job} locale={locale} />
						))}
					</section>
				))}
			</body>
		</html>
	);
}
