import crypto from 'crypto';

const QR_SECRET = process.env.QR_SECRET_KEY || 'default-qr-secret-change-me';

/**
 * Generate a signed verification token for a student.
 * Token format: base64url(studentId + "." + timestamp + "." + hmac)
 */
export function generateVerificationToken(studentId) {
  const timestamp = Date.now().toString();
  const payload = `${studentId}.${timestamp}`;
  const hmac = crypto
    .createHmac('sha256', QR_SECRET)
    .update(payload)
    .digest('hex')
    .slice(0, 32);

  const token = Buffer.from(`${payload}.${hmac}`).toString('base64url');
  return token;
}

/**
 * Verify a token and extract studentId.
 * Returns { valid: boolean, studentId: string|null }
 */
export function verifyToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    const parts = decoded.split('.');
    if (parts.length !== 3) return { valid: false, studentId: null };

    const [studentId, timestamp, providedHmac] = parts;
    const payload = `${studentId}.${timestamp}`;

    const expectedHmac = crypto
      .createHmac('sha256', QR_SECRET)
      .update(payload)
      .digest('hex')
      .slice(0, 32);

    if (expectedHmac !== providedHmac) {
      return { valid: false, studentId: null };
    }

    return { valid: true, studentId };
  } catch {
    return { valid: false, studentId: null };
  }
}

/**
 * Generate QR code as base64 data URL.
 */
export async function generateQrDataUrl(url) {
  const QRCode = (await import('qrcode')).default;
  const dataUrl = await QRCode.toDataURL(url, {
    width: 200,
    margin: 2,
    color: {
      dark: '#065f46',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'M',
  });
  return dataUrl;
}
