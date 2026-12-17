// lib/Utils/version.js
// Fetch versi WA Web terbaru + beta

export async function fetchLatestWaWebVersion({ beta = false } = {}) {
  try {
    const url = beta
      ? 'https://web.whatsapp.com/beta'
      : 'https://web.whatsapp.com';

    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const html = await res.text();
    const match = html.match(/version["']?\s*[:=]\s*["']?(\d+\.\d+\.\d+)/);
    const version = match ? match[1] : '2.3000.1058448691';

    return { version, isLatest: true, beta };
  } catch (err) {
    return { version: '2.3000.1058448691', isLatest: false, beta, error: err.message };
  }
}

export async function fetchLatestBetaVersion() {
  return fetchLatestWaWebVersion({ beta: true });
}
