import { generateSklHtml } from '@/components/pdf/SklTemplate';
import { generateVerificationToken, generateQrDataUrl } from '@/lib/utils/qrUtils';
import { generateNomorSurat } from '@/lib/utils/formatters';

/**
 * Generate SKL PDF for a student using Puppeteer.
 * Server-side only.
 */
export async function generateSklPdf(student) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://skl.smpnuassalafie.sch.id';

  // Generate verification token and QR
  const token = generateVerificationToken(student.id);
  const verificationUrl = `${appUrl}/verify/${token}`;
  const qrDataUrl = await generateQrDataUrl(verificationUrl);

  // Generate nomor surat
  const now = new Date();
  const nomorSurat = generateNomorSurat(now);

  // Generate HTML
  const html = generateSklHtml({
    student,
    nomorSurat,
    tanggalSurat: now.toISOString().split('T')[0],
    qrDataUrl,
    verificationUrl,
  });

  // Launch Puppeteer
  let browser;
  try {
    const isVercel = process.env.VERCEL === '1';

    if (isVercel) {
      const chromium = await import('@sparticuz/chromium-min');
      const puppeteer = await import('puppeteer-core');

      browser = await puppeteer.default.launch({
        args: chromium.default.args,
        defaultViewport: chromium.default.defaultViewport,
        executablePath: await chromium.default.executablePath(
          'https://github.com/Sparticuz/chromium/releases/download/v131.0.1/chromium-v131.0.1-pack.tar'
        ),
        headless: chromium.default.headless,
      });
    } else {
      const puppeteer = await import('puppeteer-core');
      // Local: use system Chrome
      const localChromePaths = [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      ];

      const fs = await import('fs');
      const executablePath = localChromePaths.find(p => fs.existsSync(p));

      if (!executablePath) throw new Error('Chrome not found. Install Google Chrome.');

      browser = await puppeteer.default.launch({
        executablePath,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
        headless: true,
      });
    }

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });

    return {
      pdf: Buffer.from(pdfBuffer),
      token,
      nomorSurat,
      error: null,
    };
  } catch (error) {
    console.error('PDF generation error:', error);
    return { pdf: null, token: null, nomorSurat: null, error: error.message };
  } finally {
    if (browser) await browser.close();
  }
}
