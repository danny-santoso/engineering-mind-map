import { escapeHtml } from './markdown';

/**
 * A small regex tokenizer: enough to colour comments, strings, keywords,
 * numbers, annotations and type names in the snippets this map ships with.
 * It is not a parser; swap in Shiki or Prism if you need more.
 */
const KEYWORDS: Record<string, string> = {
  js: 'const let var function return if else switch case default break continue try catch finally throw new await async import export from as type interface class extends implements typeof of in for while do null undefined true false this void',
  swift:
    'func struct class enum protocol extension var let guard self Self return if else switch case default some any async await throws throw try init deinit final private public internal fileprivate static weak unowned import in for while true false nil override mutating where actor nonisolated',
  kotlin:
    'fun val var class data object sealed interface override suspend private public internal return if else when is in try catch finally throw null true false import companion this by lazy',
  python: 'def class return if elif else try except finally raise import from as with for while in not and or is None True False self lambda pass yield async await',
  sql: 'select from where and or not order by limit create index on update set insert into values begin commit as desc asc explain analyze qualify over partition rows between null is in case when then else end join left inner group having with distinct',
  dockerfile: 'FROM AS WORKDIR COPY RUN ENTRYPOINT CMD ENV ARG EXPOSE USER',
  http: 'POST GET PUT DELETE PATCH',
  dart: 'void var final const late required class abstract extends implements with mixin enum extension sealed base interface return if else switch case default break continue for while do in is as try catch finally throw rethrow new await async yield import export library part show hide null true false this super static get set typedef dynamic Function Future Stream factory operator covariant',
  java: 'public private protected class interface extends implements static final void return if else switch case default break continue for while do new try catch finally throw throws null true false this super import package abstract var record',
  bash: 'if then else elif fi for while do done case esac in function return export local echo sudo set',
  yaml: 'true false null',
  hcl: 'resource variable output provider module data locals terraform true false null for in if',
  nginx: 'server location listen server_name proxy_pass proxy_set_header root index return rewrite upstream include http events ssl_certificate ssl_certificate_key try_files add_header limit_req',
  groovy: 'pipeline agent stages stage steps post always success failure environment when def return if else for in try catch finally true false null node sh echo script parallel withCredentials',
  ruby: 'def end do lane desc platform default_platform if else elsif unless true false nil require module class self yield return',
};
const ALIASES: Record<string, string> = { ts: 'js', tsx: 'js', jsx: 'js', javascript: 'js', typescript: 'js', sh: 'bash', shell: 'bash', yml: 'yaml', tf: 'hcl', terraform: 'hcl' };
const KEYWORD_SETS = Object.fromEntries(Object.entries(KEYWORDS).map(([lang, words]) => [lang, new Set(words.split(' '))]));
const HASH_COMMENT_LANGS = new Set(['python', 'dockerfile', 'http', 'bash', 'yaml', 'hcl', 'nginx', 'ruby']);

const tokenPattern = (lang: string): RegExp => {
  const parts: string[] = [];
  if (HASH_COMMENT_LANGS.has(lang)) parts.push('#[^\\n]*');
  else if (lang === 'sql') parts.push('--[^\\n]*', '\\{\\{[\\s\\S]*?\\}\\}', '\\{%[\\s\\S]*?%\\}');
  else parts.push('\\/\\/[^\\n]*', '\\/\\*[\\s\\S]*?\\*\\/');
  parts.push('"(?:\\\\.|[^"\\\\\\n])*"', "'(?:\\\\.|[^'\\\\\\n])*'", '`(?:\\\\.|[^`\\\\])*`');
  parts.push('@[A-Za-z_]\\w*', '\\b\\d[\\d_.]*\\b', '[A-Za-z_]\\w*');
  return new RegExp(parts.join('|'), 'g');
};

function classify(token: string, lang: string): string {
  const first = token[0];
  if (token.startsWith('//') || token.startsWith('/*') || token.startsWith('--') || (first === '#' && HASH_COMMENT_LANGS.has(lang))) return 'c';
  if (token.startsWith('{{') || token.startsWith('{%')) return 'a';
  if (first === '"' || first === "'" || first === '`') return lang === 'sql' && first === '`' ? '' : 's';
  if (first === '@') return 'a';
  if (/\d/.test(first)) return 'n';
  const keywords = KEYWORD_SETS[lang];
  if (keywords?.has(lang === 'sql' ? token.toLowerCase() : token)) return 'k';
  if (/^[A-Z][a-z0-9]/.test(token) && !['sql', 'dockerfile', 'http', 'bash', 'yaml', 'hcl', 'nginx'].includes(lang)) return 't';
  return '';
}

/** Returns HTML with `<span class="tk-*">` wrappers; all text is escaped. */
export function highlight(source: string, language: string): string {
  const lang = ALIASES[language] ?? language;
  const re = tokenPattern(lang);
  let html = '';
  let last = 0;
  for (let m = re.exec(source); m; m = re.exec(source)) {
    const token = m[0];
    html += escapeHtml(source.slice(last, m.index));
    const cls = classify(token, lang);
    html += cls ? `<span class="tk-${cls}">${escapeHtml(token)}</span>` : escapeHtml(token);
    last = m.index + token.length;
  }
  return html + escapeHtml(source.slice(last));
}
