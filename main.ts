import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `I have reread this same sentence four times, still do not understand it, and I am now too embarrassed to ask you to repeat it.`;

const words = entry.split(/\s+/).filter(Boolean).length;
if (entry.length > 250) throw new Error(`entry is ${entry.length} characters, limit 250`);
if (words > 25) throw new Error(`entry is ${words} words, limit 25`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
