import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';
import { parseContent } from '../src/content/parse.ts';

const VIRTUAL_ID = 'virtual:topics';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

export interface TopicsPluginOptions {
  /** Folder of Markdown outline files, relative to the Vite root. */
  dir?: string;
}

/**
 * Turns `content/*.md` into the `virtual:topics` module (an array of TopicRecord).
 * Content errors fail the build and show in the dev-server overlay with file:line.
 */
export function topicsPlugin(options: TopicsPluginOptions = {}): Plugin {
  let dir = '';

  const readFiles = () =>
    readdirSync(dir)
      .filter((name) => name.endsWith('.md'))
      .sort()
      .map((name) => ({ name, path: join(dir, name), text: readFileSync(join(dir, name), 'utf8') }));

  const isContentFile = (file: string) => file.startsWith(dir) && file.endsWith('.md');

  const reload = (server: ViteDevServer) => {
    const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
    if (mod) server.moduleGraph.invalidateModule(mod);
    server.ws.send({ type: 'full-reload' });
  };

  return {
    name: 'engineering-mind-map:topics',

    configResolved(config) {
      dir = resolve(config.root, options.dir ?? 'content');
    },

    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },

    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      const files = readFiles();
      files.forEach((f) => this.addWatchFile(f.path));
      const records = parseContent(files);
      return `export default ${JSON.stringify(records)};`;
    },

    configureServer(server) {
      server.watcher.add(dir);
      const onFile = (file: string) => {
        if (isContentFile(file)) reload(server);
      };
      server.watcher.on('add', onFile);
      server.watcher.on('change', onFile);
      server.watcher.on('unlink', onFile);
    },
  };
}
