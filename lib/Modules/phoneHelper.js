// lib/Modules/phoneHelper.js
export function formatPhone(jid) {
  if (!jid) return null;
  const num = jid.split('@')[0].split(':')[0];
  return '+' + num.replace(/\D/g, '');
}

export function cleanPhone(phone) {
  return phone.replace(/\D/g, '');
}

export function toJid(phone) {
  const cleaned = cleanPhone(phone);
  return `${cleaned}@s.whatsapp.net`;
}

export function isGroup(jid) { return jid?.endsWith('@g.us'); }
export function isNewsletter(jid) { return jid?.endsWith('@newsletter'); }
export function isStatus(jid) { return jid === 'status@broadcast'; }
export function isLid(jid) { return jid?.endsWith('@lid'); }

export async function getPhoneFromLid(sock, lid) {
  const result = await sock.onWhatsApp(lid);
  return result?.[0]?.jid || null;
}
