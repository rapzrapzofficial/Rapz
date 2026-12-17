// lib/Utils/sessionPreserve.js
import fs from 'fs/promises';
import path from 'path';

export class SessionPreserve {
  constructor({ authDir = './auth', backupDir = './auth-backup' } = {}) {
    this.authDir = authDir;
    this.backupDir = backupDir;
  }

  async backup() {
    await fs.mkdir(this.backupDir, { recursive: true });
    const files = await fs.readdir(this.authDir);
    for (const file of files) {
      await fs.copyFile(
        path.join(this.authDir, file),
        path.join(this.backupDir, file)
      );
    }
  }

  async restore() {
    await fs.mkdir(this.authDir, { recursive: true });
    const files = await fs.readdir(this.backupDir);
    for (const file of files) {
      await fs.copyFile(
        path.join(this.backupDir, file),
        path.join(this.authDir, file)
      );
    }
  }

  attach(sock) {
    sock.ev.on('creds.update', async () => {
      await this.backup().catch(() => {});
    });

    sock.ev.on('connection.update', async ({ connection, lastDisconnect }) => {
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === 401) {
        console.warn('⚠️ Logged out (401). Session dibackup, siap restore.');
      }
    });
  }
}
