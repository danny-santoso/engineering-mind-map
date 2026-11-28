// Self-hosted fonts (Latin subset), so the map works offline and makes no third-party requests.
import '@fontsource/kalam/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './styles.css';

import topics from 'virtual:topics';
import { App } from './app';

async function boot(): Promise<void> {
  await new App(topics).start();
}

boot().catch((error: unknown) => {
  console.error(error);
  const overlay = document.getElementById('overlay');
  if (overlay) overlay.textContent = `The map failed to start: ${error instanceof Error ? error.message : String(error)}`;
});
