// Production build used by Hostinger and GitHub Actions.
// - With TINA_CLIENT_ID + TINA_TOKEN set: builds the TinaCMS editor (/admin) and the site.
// - Without them: builds the site only, so a deploy never fails because of missing CMS keys.
import { execSync } from 'node:child_process';

const run = (cmd) => execSync(cmd, { stdio: 'inherit', env: process.env });
const hasTina = Boolean(process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN);

if (hasTina) {
  console.log('▶ Building TinaCMS editor (/admin)…');
  run('npx tinacms build --noTelemetry');
} else {
  console.warn('⚠ TINA_CLIENT_ID / TINA_TOKEN not set: skipping the /admin editor. The website still builds normally.');
}
console.log('▶ Building the Astro site…');
run('npx astro build');
