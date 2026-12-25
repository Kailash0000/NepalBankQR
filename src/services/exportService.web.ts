import { toPng } from 'html-to-image';

const png = async (view: any, square: boolean) => {
  return await toPng(view as HTMLElement, {
    ...(square ? { width: 1200, height: 1200 } : {}),
    pixelRatio: 2,
    cacheBust: true,
  });
};

const downloadPng = async (view: any, square: boolean) => {
  const dataUrl = await png(view, square);

  const link = document.createElement('a');
  link.download = 'NepalBankQR.png';
  link.href = dataUrl;
  link.click();
};

export async function sharePng(view: any, square: boolean) {
  await downloadPng(view, square);
}

export async function savePng(view: any, square: boolean) {
  await downloadPng(view, square);
}