// engine-requirements.js
// ============================================
// RAPZRAPZOFFICIAL — ENGINE REQUIREMENTS CHECK
// ============================================
// Wajib Node.js 23+ untuk package ini.
// Support: >=, >, ^, ~, x-range, hyphen range.
// ============================================

import fs from 'node:fs';

const packageJson = JSON.parse(
  fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);
const range = packageJson.engines?.node;

// ============================================
// DEFAULT: WAJIB NODE 23+
// ============================================
if (!range) {
  console.warn(
    '\n⚠️  No engines.node specified in package.json.\n' +
    '   Assuming requirement: Node.js >=23.0.0\n'
  );
}

// ============================================
// PARSE RANGE
// ============================================
function parseRange(rangeStr) {
  const cleaned = rangeStr.trim();

  // Handle >=X
  const gte = cleaned.match(/^>=\s*(\d+)/);
  if (gte) return { min: Number(gte[1]), max: null };

  // Handle >X
  const gt = cleaned.match(/^>\s*(\d+)/);
  if (gt) return { min: Number(gt[1]) + 1, max: null };

  // Handle ^X.Y.Z
  const caret = cleaned.match(/^\^\s*(\d+)/);
  if (caret) return { min: Number(caret[1]), max: null };

  // Handle ~X.Y.Z
  const tilde = cleaned.match(/^~\s*(\d+)/);
  if (tilde) return { min: Number(tilde[1]), max: null };

  // Handle X.x
  const xRange = cleaned.match(/^(\d+)\.x$/);
  if (xRange) return { min: Number(xRange[1]), max: Number(xRange[1]) };

  // Handle >=X <Y
  const hyphen = cleaned.match(/^>=\s*(\d+)\s+<\s*(\d+)/);
  if (hyphen) return { min: Number(hyphen[1]), max: Number(hyphen[2]) };

  // Handle X - Y
  const dash = cleaned.match(/^(\d+)\s*-\s*(\d+)/);
  if (dash) return { min: Number(dash[1]), max: Number(dash[2]) };

  // Handle exact version
  const exact = cleaned.match(/^(\d+)/);
  if (exact) return { min: Number(exact[1]), max: Number(exact[1]) };

  return null;
}

// ============================================
// CEK VERSI NODE
// ============================================
const parsed = parseRange(range || '>=23.0.0');

if (!parsed) {
  console.warn(
    `\n⚠️  Cannot parse engines.node range: "${range}"\n` +
    `   Skipping Node.js version check.\n`
  );
  process.exit(0);
}

const { min, max } = parsed;
const nodeVersion = process.versions.node;
const nodeMajor = Number(nodeVersion.split('.')[0]);

// ============================================
// VALIDASI MINIMAL NODE 23
// ============================================
const REQUIRED_MIN = 23;

if (nodeMajor < min) {
  console.error(
    `\n❌ This package requires Node.js >=${min}.\n` +
    `   You are using Node.js ${nodeVersion}.\n` +
    `   Please upgrade: https://nodejs.org/en/download\n` +
    `   ⚠️  Node.js ${REQUIRED_MIN}+ is required for full compatibility.\n`
  );
  process.exit(1);
}

if (nodeMajor < REQUIRED_MIN) {
  console.error(
    `\n❌ Node.js ${REQUIRED_MIN}+ is required for this package.\n` +
    `   You are using Node.js ${nodeVersion}.\n` +
    `   Please upgrade: https://nodejs.org/en/download\n`
  );
  process.exit(1);
}

if (max !== null && nodeMajor > max) {
  console.error(
    `\n❌ This package requires Node.js <=${max}.\n` +
    `   You are using Node.js ${nodeVersion}.\n` +
    `   Please downgrade: https://nodejs.org/en/download\n`
  );
  process.exit(1);
}

// ============================================
// WARNING: NODE 24+ (future breaking changes)
// ============================================
if (nodeMajor >= 24) {
  console.warn(
    `\n⚠️  Node.js ${nodeVersion} detected.\n` +
    `   This package is tested on Node.js 23.x.\n` +
    `   Node.js 24+ may have breaking changes.\n`
  );
}

// ============================================
// OK — LANJUT
// ============================================
// console.log(
//   `\n✅ Node.js ${nodeVersion} OK (requirement: >=${min})\n`
// );
