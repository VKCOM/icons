import * as fs from 'node:fs';

const template = new URL('../src/docs/index.html', import.meta.url);
const outputDirectory = new URL('../docs/', import.meta.url);

fs.rmSync(outputDirectory, { force: true, recursive: true });
fs.mkdirSync(outputDirectory);
fs.copyFileSync(template, new URL('index.html', outputDirectory));
fs.copyFileSync(template, new URL('404.html', outputDirectory));
