// lib/Utils/index.js
// ============================================
// RAPZRAPZOFFICIAL — UTILS AGGREGATOR
// ============================================
// Semua export utility dikumpulkan di sini.
// Struktur: Crypto → Validation → Core → Long-Safe → New → Proto.
// Gak ada duplikat. Gak ada file yatim.
// ============================================

// ============================================
// 1. CORE CRYPTO
// ============================================
export {
  generateSignalPubKey,
  Curve,
  signedKeyPair,
  aesEncryptGCM,
  aesDecryptGCM,
  aesEncryptCTR,
  aesDecryptCTR,
  aesDecrypt,
  aesDecryptWithIV,
  aesEncrypt,
  aesEncrypWithIV,
  hmacSign,
  sha256,
  derivePairingCodeKey,
  md5,
  hkdf
} from './crypto.js';

// ============================================
// 2. CONNECTION VALIDATION
// ============================================
export {
  generateLoginNode,
  generateRegistrationNode,
  configureSuccessfulPairing,
  encodeSignedDeviceIdentity
} from './validate-connection.js';

// ============================================
// 3. CORE UTILS
// ============================================
export * from './generics.js';
export * from './decode-wa-message.js';
export * from './messages.js';
export * from './messages-media.js';
export * from './signal.js';
export * from './noise-handler.js';
export * from './history.js';
export * from './chat-utils.js';
export * from './lt-hash.js';
export * from './auth-utils.js';
export * from './use-multi-file-auth-state.js';
export * from './use-sqlite-auth-state.js';
export * from './link-preview.js';
export * from './event-buffer.js';
export * from './process-message.js';
export * from './message-retry-manager.js';
export * from './browser-utils.js';
export * from './companion-reg-client-utils.js';
export * from './identity-change-handler.js';
export * from './stanza-ack.js';
export * from './message-composer.js';
export * from './rich-message-utils.js';
export * from './anti-delete.js';
export * from './interactive-message.js';
export * from './business.js';
export * from './message-helpers.js';
export * from './bot-compat.js';
export * from './message-search.js';
export * from './presence-tracker.js';
export * from './interactive-response.js';
export * from './reporting-utils.js';
export * from './tc-token-utils.js';
export * from './sticker.js';
export * from './rich-message.js';
export * from './member-targets.js';
export * from './make-mutex.js';

// ============================================
// 4. LONG-SAFE (SEKALI AJA)
// ============================================
export * from './long-safe.js';

// ============================================
// 5. NEW: ANTI DELAY / LAG / LOGOUT / VERSION
// ============================================
export * from './version.js';
export * from './rateLimiter.js';
export * from './queueManager.js';
export * from './sessionPreserve.js';
// lib/Modules/index.js
export * from './phoneHelper.js';
export * from './groupHelper.js';
export * from './messageHelper.js';

// ============================================
// 6. PROTO SCHEMA
// ============================================
import './proto-schema.js';
export { Schema, lookup, hasField } from './proto-schema.js';
