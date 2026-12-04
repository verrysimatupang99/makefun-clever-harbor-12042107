import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const reviewParts = [
  'One star.',
  'My hunger aria interrupted his 3:00 video call;',
  'lunch was 9 minutes late.',
  'Dinner at 5.',
  'Service is slipping.',
];
const review = reviewParts.join(' ');
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputFile = join(outputDirectory, 'entry.txt');
const entryBytes = Buffer.byteLength(review, 'utf8');

if (entryBytes < 1 || entryBytes > 130) {
  throw new Error(`entry.txt would be ${entryBytes} bytes; the gate allows 1 to 130`);
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, review, 'utf8');
