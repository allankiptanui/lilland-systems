// Run once from the project root:  node scripts/apply-patch.mjs
// Makes the 3 small edits to existing files (idempotent).
import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const wr = (p, s) => fs.writeFileSync(path.join(root, p), s);

// 1) globals.css: append input/select theme block
let css = rd('app/globals.css');
if (!css.includes('Form controls: follow light/dark theme')) {
  css += '\n' + rd('theme-inputs.css');
  wr('app/globals.css', css);
  console.log('globals.css updated');
}
fs.rmSync(path.join(root, 'theme-inputs.css'), { force: true });

// 2) site-header.tsx: add AuthButton
let h = rd('components/site-header.tsx');
if (!h.includes('AuthButton')) {
  h = h.replace("import { useSettings }", "import { AuthButton } from '@/components/auth-button';\nimport { useSettings }");
  h = h.replace('<Link href="/contact" className="btn-primary !py-2.5 !px-5">', '<AuthButton />\n            <Link href="/contact" className="btn-primary !py-2.5 !px-5">');
  wr('components/site-header.tsx', h);
  console.log('site-header.tsx updated');
}

// 3) lint: allow apostrophes in JSX text
const rc = JSON.parse(rd('.eslintrc.json'));
rc.rules = { ...(rc.rules ?? {}), 'react/no-unescaped-entities': 'off' };
wr('.eslintrc.json', JSON.stringify(rc, null, 2) + '\n');
console.log('eslintrc updated');
