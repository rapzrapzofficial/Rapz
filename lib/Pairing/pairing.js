import { fetchLatestWaWebVersion } from '../Utils/version.js';

const PAIRING_MODES = {
  standard: { beta: false, custom: false },
  business: { beta: false, custom: false },
  beta:     { beta: true,  custom: false },
  custom:   { beta: false, custom: true  }
};

export async function requestPairingCode(sock, phoneNumber, options = {}) {
  const mode = options.mode || 'standard';
  const config = PAIRING_MODES[mode];
  if (!config) throw new Error(`Mode pairing tidak valid: ${mode}`);

  const cleaned = phoneNumber.replace(/\D/g, '');
  if (cleaned.length < 10) throw new Error('Nomor tidak valid');

  if (config.custom && options.customCode) {
    if (!/^[A-Z0-9]{8}$/.test(options.customCode)) {
      throw new Error('Custom code harus 8 karakter alfanumerik uppercase');
    }
    const code = await sock.requestPairingCode(cleaned, options.customCode);
    sock.ev.emit('pairing.notification', { type: 'custom', phone: cleaned, code, timestamp: Date.now() });
    return code;
  }

  const code = await sock.requestPairingCode(cleaned);
  sock.ev.emit('pairing.notification', { type: mode, phone: cleaned, code, timestamp: Date.now() });
  return code;
}

export const requestBusinessPairingCode = (sock, num) => requestPairingCode(sock, num, { mode: 'business' });
export const requestBetaPairingCode     = (sock, num) => requestPairingCode(sock, num, { mode: 'beta' });
export const requestCustomPairingCode   = (sock, num, code) => requestPairingCode(sock, num, { mode: 'custom', customCode: code });
