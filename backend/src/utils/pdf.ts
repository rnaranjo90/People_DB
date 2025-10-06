// src/utils/pdf.ts
import puppeteer from 'puppeteer';
export async function generatePdfFromHtml(html: string): Promise<Buffer> {
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const uint8Array = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();
    return Buffer.from(uint8Array); // 👈 conversión explícita
  }

export function renderPersonHtml(person: any) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>Ficha - ${person.firstName || ''}</title>
  <style>
    body { font-family: system-ui, Arial; padding: 24px; color: #222; }
    h1 { margin-bottom: 0.25rem; }
    .row { margin-bottom: 8px; }
    .label { font-weight: 700; display:inline-block; width: 120px; }
    .card { border: 1px solid #ddd; padding: 16px; border-radius: 8px; max-width: 800px; }
  </style>
  </head><body>
    <div class="card">
      <h1>${person.firstName || ''} ${person.lastName || ''}</h1>
      <div class="row"><span class="label">Email:</span> ${person.email || '-'}</div>
      <div class="row"><span class="label">Teléfono:</span> ${person.phone || '-'}</div>
      <div class="row"><span class="label">Dirección:</span> ${person.address || '-'}</div>
      <div class="row"><span class="label">Fecha de nacimiento:</span> ${person.birthDate ? new Date(person.birthDate).toLocaleDateString() : '-'}</div>
      <div class="row"><span class="label">Creado:</span> ${person.createdAt ? new Date(person.createdAt).toLocaleString() : '-'}</div>
    </div>
  </body></html>`;
}