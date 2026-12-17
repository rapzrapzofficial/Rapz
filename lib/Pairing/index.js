import { fetchLatestWaWebVersion } from '../Utils/version.js';

const PAIRING_MODES = {
  standard: { version: 'latest', business: false, beta: false },
  business: { version: 'latest', business: true, beta: false },
  beta: { version: 'beta', business: false, beta: true },
  custom: { version: 'latest', business: false, beta: false, custom: true }
};

export async function requestPairingCode(sock, phoneNumber, options = {}) {
  const mode = options.mode || 'standard';
  const config = PAIRING_MODES[mode];

  if (!config) throw new Error(`Mode pairing tidak valid: ${mode}`);

  const cleaned = phoneNumber.replace(/\D/g, '');
  if (cleaned.length < 10) throw new Error('Nomor tidak valid');

  const version = config.beta
    ? await fetchLatestWaWebVersion({ beta: true })
    : await fetchLatestWaWebVersion();

  if (config.custom && options.customCode) {
    if (!/^[A-Z0-9]{8}$/.test(options.customCode)) {
      throw new Error('Custom code harus 8 karakter alfanumerik uppercase');
    }
    const code = await sock.requestPairingCode(cleaned, options.customCode);
    sock.ev.emit('pairing.notification', {
      type: 'custom',
      phone: cleaned,
      code,
      timestamp: Date.now()
    });
    return code;
  }

  const code = await sock.requestPairingCode(cleaned);
  sock.ev.emit('pairing.notification', {
    type: mode,
    phone: cleaned,
    code,
    timestamp: Date.now()
  });
  return code;
}

export async function requestBusinessPairingCode(sock, phoneNumber) {
  return requestPairingCode(sock, phoneNumber, { mode: 'business' });
}

export async function requestBetaPairingCode(sock, phoneNumber) {
  return requestPairingCode(sock, phoneNumber, { mode: 'beta' });
}

export async function requestCustomPairingCode(sock, phoneNumber, customCode) {
  return requestPairingCode(sock, phoneNumber, { mode: 'custom', customCode });
}
