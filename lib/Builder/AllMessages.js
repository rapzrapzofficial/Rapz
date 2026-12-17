// lib/Builder/AllMessages.js
export const MessageTypes = {
  text: (text) => ({ conversation: text }),

  extendedText: (text, context = {}) => ({
    extendedTextMessage: { text, contextInfo: context }
  }),

  image: (url, caption, context = {}) => ({
    imageMessage: { url, caption, mimetype: 'image/jpeg', contextInfo: context }
  }),

  video: (url, caption, context = {}) => ({
    videoMessage: { url, caption, mimetype: 'video/mp4', contextInfo: context }
  }),

  audio: (url, context = {}) => ({
    audioMessage: { url, mimetype: 'audio/mp4', ptt: true, contextInfo: context }
  }),

  document: (url, filename, context = {}) => ({
    documentMessage: {
      url, fileName: filename, mimetype: 'application/pdf', contextInfo: context
    }
  }),

  sticker: (url, context = {}) => ({
    stickerMessage: { url, mimetype: 'image/webp', contextInfo: context }
  }),

  location: (lat, lng, name, address, context = {}) => ({
    locationMessage: {
      degreesLatitude: lat, degreesLongitude: lng, name, address, contextInfo: context
    }
  }),

  contact: (displayName, vcard, context = {}) => ({
    contactMessage: { displayName, vcard, contextInfo: context }
  }),

  contactsArray: (displayName, contacts, context = {}) => ({
    contactsArrayMessage: { displayName, contacts, contextInfo: context }
  }),

  reaction: (key, emoji) => ({
    reactionMessage: { key, text: emoji }
  }),

  poll: (name, options, selectableCount = 1, context = {}) => ({
    pollCreationMessage: {
      name, options: options.map(o => ({ optionName: o })),
      selectableOptionsCount: selectableCount, contextInfo: context
    }
  }),

  quiz: (name, options, correctAnswer, context = {}) => ({
    pollCreationMessage: {
      name, options: options.map(o => ({ optionName: o })),
      selectableOptionsCount: 1, correctAnswer: { optionName: correctAnswer },
      pollType: 1, contextInfo: context
    }
  }),

  event: (name, description, startTime, endTime, context = {}) => ({
    eventMessage: { name, description, startTime, endTime, contextInfo: context }
  }),

  pin: (key, type = 1, senderTimestampMs = Date.now()) => ({
    pinInChatMessage: { key, type, senderTimestampMs }
  }),

  comment: (message, targetKey) => ({
    commentMessage: { message, targetMessageKey: targetKey }
  }),

  statusMention: (text, context = {}) => ({
    statusMentionMessage: {
      extendedTextMessage: { text, contextInfo: context }
    }
  }),

  newsletter: (jid, name, caption, context = {}) => ({
    newsletterAdminInviteMessage: {
      newsletterJid: jid, newsletterName: name, caption, contextInfo: context
    }
  }),

  product: (product, context = {}) => ({
    productMessage: { ...product, contextInfo: context }
  }),

  order: (order, context = {}) => ({
    orderMessage: { ...order, contextInfo: context }
  }),

  interactive: (interactive) => ({ interactiveMessage: interactive }),

  interactiveResponse: (response) => ({ interactiveResponseMessage: response })
};
