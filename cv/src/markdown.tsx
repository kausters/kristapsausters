import { Lexer, type Token, type Tokens } from 'marked';
import type { ReactNode } from 'react';

/** Markdown source text, limited to paragraphs, lists, links, emphasis and strong text. */
export class Markdown {
	constructor(readonly source: string) {}
}

/**
 * Tagged template for `Markdown`. Backslashes stay literal (markdown escapes), and the common leading
 * indentation plus surrounding blank lines are removed so indented source doesn't parse as code blocks.
 */
export function md(strings: TemplateStringsArray, ...values: readonly string[]): Markdown {
	const lines = String.raw({ raw: strings.raw }, ...values).split('\n');
	const indents = lines.filter((line) => line.trim() !== '').map((line) => /^\s*/.exec(line)?.[0].length ?? 0);
	const indent = Math.min(...indents);
	return new Markdown(lines.map((line) => line.slice(indent)).join('\n').trim());
}

type SupportedToken =
	| Tokens.Paragraph
	| Tokens.List
	| Tokens.ListItem
	| Tokens.Text
	| Tokens.Link
	| Tokens.Em
	| Tokens.Strong
	| Tokens.Escape
	| Tokens.Space;

const supportedTypes: ReadonlySet<string> = new Set<SupportedToken['type']>([
	'paragraph',
	'list',
	'list_item',
	'text',
	'link',
	'em',
	'strong',
	'escape',
	'space',
]);

function isSupported(token: Token): token is SupportedToken {
	return supportedTypes.has(token.type);
}

/** Renders tokens to React nodes; `context` names the content in errors about unsupported markdown. */
function renderTokens(tokens: readonly Token[], context: string): ReactNode[] {
	return tokens.map((token, index) => {
		if (!isSupported(token)) {
			throw new Error(`Unsupported markdown "${token.type}" in ${context}: ${JSON.stringify(token.raw)}`);
		}

		switch (token.type) {
			case 'paragraph':
				return <p key={index}>{renderTokens(token.tokens, context)}</p>;
			case 'list': {
				const items = renderTokens(token.items, context);
				return token.ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>;
			}
			case 'list_item':
				return <li key={index}>{renderTokens(token.tokens, context)}</li>;
			case 'text':
				return token.tokens ? renderTokens(token.tokens, context) : token.text;
			case 'link':
				return (
					<a key={index} href={token.href} title={token.title ?? undefined} target="_blank" rel="nofollow noreferrer">
						{renderTokens(token.tokens, context)}
					</a>
				);
			case 'em':
				return <em key={index}>{renderTokens(token.tokens, context)}</em>;
			case 'strong':
				return <strong key={index}>{renderTokens(token.tokens, context)}</strong>;
			case 'escape':
				return token.text;
			case 'space':
				return null;
		}
	});
}

interface MarkdownProps {
	content: Markdown;
	/** Names the content in errors about unsupported markdown, e.g. "2016 Front-end development (en)". */
	context: string;
	/** Parse as inline content only (no paragraphs or lists). */
	inline?: boolean;
}

export function MarkdownContent({ content, context, inline = false }: MarkdownProps) {
	const tokens = inline ? Lexer.lexInline(content.source) : Lexer.lex(content.source);
	return <>{renderTokens(tokens, context)}</>;
}
