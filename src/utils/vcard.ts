import { EVENT_INFO } from '../data/yaldaProgramme';

export function downloadVCard(): void {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${EVENT_INFO.orgName.en}`,
    `ORG:${EVENT_INFO.orgName.en}`,
    `TITLE:${EVENT_INFO.orgName.fa}`,
    `EMAIL;TYPE=INTERNET:${EVENT_INFO.email}`,
    `URL:${EVENT_INFO.url}`,
    `NOTE:Yalda 2026 — Culture, Women and a Shared Future | ${EVENT_INFO.domain} | ${EVENT_INFO.tradeDomain}`,
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'IranChinaThinkTank-Yalda2026.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
}
