import { resolve, type Locale } from '../locale';
import { MarkdownContent } from '../markdown';
import type { Job } from '../types';

interface JobArticleProps {
	job: Job;
	locale: Locale;
}

export function JobArticle({ job, locale }: JobArticleProps) {
	const title = resolve(job.title, locale);
	const subtitle = job.subtitle && resolve(job.subtitle, locale);
	const company = job.company && resolve(job.company, locale);
	const context = `${job.section} "${title}" (${locale})`;

	return (
		<article>
			<h1>
				{title}
				{subtitle && (
					<>
						{' '}
						<small>{subtitle}</small>
					</>
				)}
			</h1>
			<ul className="info">
				{company && (
					<li className="what">
						<MarkdownContent content={company} context={context} inline />
					</li>
				)}
				<li className="when">{resolve(job.when, locale)}</li>
				<li className="where">{job.where}</li>
			</ul>
			<MarkdownContent content={resolve(job.body, locale)} context={context} />
		</article>
	);
}
