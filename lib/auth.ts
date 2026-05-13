const SECRET_KEY_TEXT = process.env.ADMIN_JWT_SECRET || 'brand-magicz-fallback-secret-2026';

// Helper to get the crypto key
async function getCryptoKey() {
  const encoder = new TextEncoder();
  return await crypto.subtle.importKey(
    'raw',
    encoder.encode(SECRET_KEY_TEXT),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function base64UrlEncode(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function signToken(payload: Record<string, unknown>): Promise<string> {
  const encoder = new TextEncoder();
  const dataString = btoa(JSON.stringify(payload)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  
  const key = await getCryptoKey();
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(dataString));
  const sigString = base64UrlEncode(signature);
  
  return `${dataString}.${sigString}`;
}

export async function verifyToken(token: string): Promise<Record<string, unknown> | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [data, sig] = parts;
    
    const key = await getCryptoKey();
    const encoder = new TextEncoder();
    
    // We recreate the signature to verify it
    const expectedSigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
    const expectedSig = base64UrlEncode(expectedSigBuf);
    
    if (sig !== expectedSig) return null;
    
    // Decode payload
    const decodedPayload = atob(data.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decodedPayload);
  } catch (err) {
    return null;
  }
}
