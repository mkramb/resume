import { renderToFile } from '@react-pdf/renderer';
import { mkdir, rename, rm } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Cv } from './Cv.js';

const outputPath = fileURLToPath(new URL('../output/mitja.kramberger-resume.pdf', import.meta.url));

// Replace only complete PDFs, so a failed render preserves the previous output.
const temporaryPath = `${outputPath}.${process.pid}.tmp`;
try {
  await mkdir(dirname(outputPath), { recursive: true });
  await renderToFile(<Cv />, temporaryPath);
  await rename(temporaryPath, outputPath);
  console.log(`Generated ${outputPath}`);
} catch (error) {
  console.error('Resume generation failed:', error);
  process.exitCode = 1;
} finally {
  await rm(temporaryPath, { force: true });
}
