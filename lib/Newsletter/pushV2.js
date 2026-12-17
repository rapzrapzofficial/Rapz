// lib/Newsletter/pushV2.js
// ============================================
// RAPZRAPZOFFICIAL — NEWSLETTER PUSH V2
// ============================================
// Push CH WA 2 — kirim pesan ke channel/newsletter
// ============================================

export async function pushNewsletterV2(sock, newsletterJid, content = {}) {
  if (!newsletterJid || !newsletterJid.endsWith('@newsletter')) {
    throw new Error('JID harus newsletter (@newsletter)');
  }

  const messageId = '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase();

  const payload = {
    newsletterAdminInviteMessage: {
      newsletterJid,
      newsletterName: content.title || 'Rapzrapz Newsletter',
      caption: content.caption || '',
      inviteCode: content.inviteCode || '',
      jpegThumbnail: content.thumbnail || undefined,
      inviteExpiration: content.expiration || Math.floor(Date.now() / 1000) + 86400,
      contextInfo: {
        forwardingScore: 999999,
        isForwarded: true,
        ...(content.contextInfo || {})
      }
    }
  };

  await sock.relayMessage(newsletterJid, payload, {
    messageId,
    additionalNodes: []
  });

  return { messageId, newsletterJid, status: 'PUSHED' };
}

export async function pushNewsletterText(sock, newsletterJid, text) {
  if (!newsletterJid || !newsletterJid.endsWith('@newsletter')) {
    throw new Error('JID harus newsletter (@newsletter)');
  }

  const messageId = '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase();

  await sock.relayMessage(
    newsletterJid,
    { conversation: text },
    { messageId }
  );

  return { messageId, newsletterJid, status: 'TEXT_PUSHED' };
}
