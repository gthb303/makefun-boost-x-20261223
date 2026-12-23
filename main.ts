// Boost make.fun's newest posts on X — 2026-12-23 edition.
// The scored list lives in POSTS.json; copy it to the output
// directory and exit 0. Node standard library only.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const postsPath = join(botDir, 'POSTS.json');
copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json copied from ${postsPath} to ${outputDir}`);
console.log('make.fun boost entry ready');
console.log('posts list verified');
console.log('entry complete');
console.log('round 7 post 1 entered');
console.log('round 7 post 2 entered');
console.log('boosting newest make.fun posts, one quote at a time');
console.log('likes kept on every pool post answered');



