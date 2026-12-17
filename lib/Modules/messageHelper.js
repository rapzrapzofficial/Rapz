// lib/Modules/messageHelper.js
import { MessageTypes } from '../Builder/AllMessages.js';

export async function sendText(sock, jid, text, options = {}) {
  return sock.sendMessage(jid, { text }, options);
}

export async function sendExtended(sock, jid, text, context = {}, options = {}) {
  return sock.sendMessage(jid, MessageTypes.extendedText(text, context), options);
}

export async function sendImage(sock, jid, url, caption, options = {}) {
  return sock.sendMessage(jid, { image: { url }, caption }, options);
}

export async function sendVideo(sock, jid, url, caption, options = {}) {
  return sock.sendMessage(jid, { video: { url }, caption }, options);
}

export async function sendAudio(sock, jid, url, options = {}) {
  return sock.sendMessage(jid, { audio: { url }, mimetype: 'audio/mp4' }, options);
}

export async function sendDocument(sock, jid, url, filename, options = {}) {
  return sock.sendMessage(jid, {
    document: { url }, fileName: filename, mimetype: 'application/pdf'
  }, options);
}

export async function sendSticker(sock, jid, url, options = {}) {
  return sock.sendMessage(jid, { sticker: { url } }, options);
}

export async function sendLocation(sock, jid, lat, lng, name, address, options = {}) {
  return sock.sendMessage(jid, {
    location: { degreesLatitude: lat, degreesLongitude: lng, name, address }
  }, options);
}

export async function sendContact(sock, jid, displayName, vcard, options = {}) {
  return sock.sendMessage(jid, { contacts: { displayName, contacts: [{ vcard }] } }, options);
}

export async function sendReaction(sock, jid, key, emoji) {
  return sock.sendMessage(jid, { react: { key, text: emoji } });
}

export async function sendPoll(sock, jid, name, options, selectableCount = 1, msgOptions = {}) {
  return sock.sendMessage(jid, {
    poll: { name, values: options, selectableCount }
  }, msgOptions);
}

export async function sendQuiz(sock, jid, name, options, correctAnswer, msgOptions = {}) {
  return sock.sendMessage(jid, {
    poll: { name, values: options, selectableCount: 1, quiz: true, correctAnswer }
  }, msgOptions);
}

export async function sendEvent(sock, jid, name, description, startTime, endTime, options = {}) {
  return sock.sendMessage(jid, {
    event: { name, description, startTime, endTime }
  }, options);
}

export async function sendPin(sock, jid, key, type = 1) {
  return sock.sendMessage(jid, {
    pin: { key, type, senderTimestampMs: Date.now() }
  });
}

export async function sendStatusMention(sock, jid, text, context = {}) {
  return sock.relayMessage(jid, MessageTypes.statusMention(text, context), {
    messageId: '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase()
  });
}

export async function sendNewsletter(sock, jid, name, caption, context = {}) {
  return sock.relayMessage(jid, MessageTypes.newsletter(jid, name, caption, context), {
    messageId: '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase()
  });
}

export async function sendProduct(sock, jid, product, context = {}) {
  return sock.relayMessage(jid, MessageTypes.product(product, context), {
    messageId: '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase()
  });
}

export async function sendOrder(sock, jid, order, context = {}) {
  return sock.relayMessage(jid, MessageTypes.order(order, context), {
    messageId: '3EB0' + Math.random().toString(36).substring(2, 18).toUpperCase()
  });
}
