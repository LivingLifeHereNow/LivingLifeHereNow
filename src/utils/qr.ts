import QRCode from 'qrcode';

export async function generateQrSvg(
  text: string,
  colorDark = '#17211C',
  colorLight = '#FFFFFF',
  width = 180
): Promise<string> {
  const safeText = text.trim() || 'https://sites.google.com/view/livinglifeherenow';
  return QRCode.toString(safeText, {
    type: 'svg',
    width,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: colorDark,
      light: colorLight,
    },
  });
}

export async function generateQrDataUrl(
  text: string,
  colorDark = '#17211C',
  colorLight = '#FFFFFF',
  width = 512
): Promise<string> {
  const safeText = text.trim() || 'https://sites.google.com/view/livinglifeherenow';
  return QRCode.toDataURL(safeText, {
    width,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: colorDark,
      light: colorLight,
    },
  });
}
