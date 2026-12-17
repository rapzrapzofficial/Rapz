// lib/Pairing/notify.js
export function attachPairingNotifier(sock, callback) {
  sock.ev.on('pairing.notification', (data) => {
    const { type, phone, code, timestamp } = data;
    const message = `🔐 Pairing Code [${type.toUpperCase()}]\n` +
      `📱 Nomor: ${phone}\n` +
      `🔑 Code: ${code}\n` +
      `⏰ Waktu: ${new Date(timestamp).toLocaleString('id-ID')}`;
    if (typeof callback === 'function') {
      callback({ type, phone, code, timestamp, message });
    }
  });
}

export function attachConnectionNotifier(sock, callback) {
  sock.ev.on('connection.update', (update) => {
    if (update.qr) {
      callback?.({ type: 'qr', message: `📲 Scan QR: ${update.qr}` });
    }
    if (update.connection === 'open') {
      callback?.({ type: 'open', message: '✅ Terhubung ke WhatsApp' });
    }
    if (update.connection === 'close') {
      callback?.({
        type: 'close',
        code: update.lastDisconnect?.error?.output?.statusCode,
        message: `❌ Koneksi ditutup (${update.lastDisconnect?.error?.output?.statusCode})`
      });
    }
    if (update.senderBanned) {
      callback?.({
        type: 'banned',
        message: `⚠️ SENDER DIBAN: ${update.senderBanned.reason}`
      });
    }
  });
}
