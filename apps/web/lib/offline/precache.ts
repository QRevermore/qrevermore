/** What the offline worker leaves out when it installs. Used by scripts/pages-build.ts. */

export interface StaticFile {
  /** "/_next/static/chunks/a.js" */
  path: string;
  source: string;
}

/** Its name, which the package keeps in its code: it marks the files that start the decoders. */
const MARK = '@imgalchemy/heic';

const nameOf = (path: string) => path.slice(path.lastIndexOf('/') + 1);

/**
 * The files that only the reader's image decoders need (lib/reader/photo.ts): megabytes that most
 * visitors never use. They are kept for offline use once downloaded, like any other file.
 * `pages` is the HTML of the site, which names the scripts it starts with.
 */
export function decoderOnly(files: readonly StaticFile[], pages: readonly string[]): Set<string> {
  const names = files.map((file) => nameOf(file.path));
  const mentions = (text: string) => files.filter((_, i) => text.includes(names[i] as string));
  const reach = (from: readonly StaticFile[], skip: ReadonlySet<StaticFile>) => {
    const seen = new Set(from.filter((file) => !skip.has(file)));
    // A set also visits what is added on the way.
    for (const file of seen) {
      for (const next of mentions(file.source)) if (!skip.has(next)) seen.add(next);
    }
    return seen;
  };
  const start = new Set(files.filter((file) => file.source.includes(MARK)));
  const others = reach([...new Set(pages.flatMap(mentions))], start);
  const only = [...reach([...start], new Set())].filter((file) => !others.has(file));
  return new Set(only.map((file) => file.path));
}
