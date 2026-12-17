// lib/index.js
// ============================================
// RAPZRAPZOFFICIAL — ROOT ENTRY POINT
// ============================================
// Semua export utama library.
// Struktur: Banner → Core → Builders → Modules → Newsletter → Socket.
// ============================================

import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from 'chalk';

// ============================================
// BANNER & CONSOLE
// ============================================
const CYAN = chalk.hex('#00c2ff');
const CYAN_BOLD = chalk.hex('#00c2ff').bold;
const GRAY = chalk.gray;
const DIM = chalk.dim;
const WHITE = chalk.white.bold;
const GREEN = chalk.hex('#00ff88').bold;
const YELLOW = chalk.hex('#ffd700').bold;

const banner = `
${CYAN('╔══════════════════════════════════════════════════════════╗')}
${CYAN('║')}                                                          ${CYAN('║')}
${CYAN('║')}   ${CYAN_BOLD('█▀█ █▀█ █▀█ ▀█▀ █▀█ █▀█ █▀█ ▀█▀ █▀█ █▀▀ █ █▀█ █░░')}   ${CYAN('║')}
${CYAN('║')}   ${CYAN_BOLD('█▀▄ █▀█ █▀▀ ░█░ █▀█ █▀▀ █▀█ ░█░ █▄█ █▀▀ █ █▀█ █▄▄')}   ${CYAN('║')}
${CYAN('║')}                                                          ${CYAN('║')}
${CYAN('╠══════════════════════════════════════════════════════════╣')}
${CYAN('║')}   ${WHITE('Rapzrapz Baileys')} ${DIM('·')} ${GREEN('Rapzrapz Official')} ${YELLOW('17 Des 2026')}   ${CYAN('║')}
${CYAN('║')}   ${GRAY('A Baileys-based WhatsApp Web library')}                ${CYAN('║')}
${CYAN('╚══════════════════════════════════════════════════════════╝')}
`;

console.log(banner);
console.log(`${GRAY('Stay updated with the latest Rapzrapz Baileys news:')}`);
console.log(`${CYAN('→')} ${chalk.cyan.underline('https://t.me/majaoffc')}\n`);
console.log(`${DIM('──────────────────────────────────────────────────────────')}\n`);

// ============================================
// 1. CORE EXPORTS
// ============================================
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';

// ============================================
// 2. BUILDERS
// ============================================
export * from './Builder/ButtonV2.js';
export * from './Builder/CarouselV2.js';
export * from './Builder/ViewOnceAndEphemeral.js';
export * from './Builder/PollV2V3.js';
export * from './Builder/InteractiveV2.js';
export * from './Builder/UnsupportedFix.js';
export * from './Builder/AIRich.js';
export * from './Builder/GroupManager.js';
export * from './Builder/VCard.js';
export * from './Builder/MenuBuilder.js';
export * from './Builder/comment-metadata.js';
export * from './Builder/AllMessages.js';   // 🆕 All type msg
export * from './Builder/RichV2.js';        // 🆕 All type rich

// ============================================
// 3. MODULES (HELPER)
// ============================================
export * from './Modules/index.js';         // 🆕 phone, group, message helper

// ============================================
// 4. NEWSLETTER
// ============================================
export * from './Newsletter/index.js';      // 🆕 push CH WA 2

// ============================================
// 5. SOCKET
// ============================================
export { makeWASocket };
export default makeWASocket;
