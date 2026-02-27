#!/usr/bin/env node
const [majorStr, minorStr] = process.versions.node.split('.');
const major = Number(majorStr);
const minor = Number(minorStr);
if (process.env.SKIP_NODE_CHECK === '1') {
  console.warn('SKIP_NODE_CHECK=1 found: skipping Node version check.');
  process.exit(0);
}
if (Number.isNaN(major)) {
  console.error('Cannot parse Node version:', process.versions.node);
  process.exit(1);
}
if (major < 18 || major >= 25) {
  console.error(`Unsupported Node version: v${process.versions.node}`);
  console.error('This project expects Node LTS (18.x or 20.x).');
  console.error('Install nvm (https://github.com/coreybutler/nvm-windows) or nvm and use a supported Node version.');
  console.error('Or set SKIP_NODE_CHECK=1 to bypass this check (not recommended).');
  process.exit(1);
}
console.log(`Node version v${process.versions.node} OK.`);
process.exit(0);
