// lib/Modules/groupHelper.js
export async function getGroupMetadata(sock, groupJid) {
  return sock.groupMetadata(groupJid);
}

export async function getGroupAdmins(sock, groupJid) {
  const meta = await getGroupMetadata(sock, groupJid);
  return meta.participants
    .filter(p => p.admin === 'admin' || p.admin === 'superadmin')
    .map(p => p.id);
}

export async function isGroupAdmin(sock, groupJid, jid) {
  const admins = await getGroupAdmins(sock, groupJid);
  return admins.includes(jid);
}

export async function getGroupParticipants(sock, groupJid) {
  const meta = await getGroupMetadata(sock, groupJid);
  return meta.participants.map(p => p.id);
}

export async function getAllMentions(sock, groupJid) {
  return getGroupParticipants(sock, groupJid);
}

export async function createGroup(sock, subject, participants) {
  return sock.groupCreate(subject, participants);
}

export async function addParticipants(sock, groupJid, participants) {
  return sock.groupParticipantsUpdate(groupJid, participants, 'add');
}

export async function removeParticipants(sock, groupJid, participants) {
  return sock.groupParticipantsUpdate(groupJid, participants, 'remove');
}

export async function promoteParticipants(sock, groupJid, participants) {
  return sock.groupParticipantsUpdate(groupJid, participants, 'promote');
}

export async function demoteParticipants(sock, groupJid, participants) {
  return sock.groupParticipantsUpdate(groupJid, participants, 'demote');
}

export async function leaveGroup(sock, groupJid) {
  return sock.groupLeave(groupJid);
}

export async function updateGroupSubject(sock, groupJid, subject) {
  return sock.groupUpdateSubject(groupJid, subject);
}

export async function updateGroupDescription(sock, groupJid, description) {
  return sock.groupUpdateDescription(groupJid, description);
}

export async function setGroupAnnounce(sock, groupJid, announce) {
  return sock.groupSettingUpdate(groupJid, announce ? 'announcement' : 'not_announcement');
}

export async function setGroupLocked(sock, groupJid, locked) {
  return sock.groupSettingUpdate(groupJid, locked ? 'locked' : 'unlocked');
}

export async function getGroupInviteCode(sock, groupJid) {
  return sock.groupInviteCode(groupJid);
}

export async function revokeGroupInvite(sock, groupJid) {
  return sock.groupRevokeInvite(groupJid);
}

export async function joinGroup(sock, inviteCode) {
  return sock.groupAcceptInvite(inviteCode);
}
