export interface ProcessedFileResult {
  fileName: string;
  mimeType: string;
  fileSize: number;
  dataUrl: string;
}

const MAX_IMAGE_DIMENSION = 1280;
const MAX_LOGO_DIMENSION = 512;
const MAX_DATAURL_BYTES = 750000;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat Anda.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Format gambar tidak dapat diproses.'));
    img.src = src;
  });
}

export async function processUploadFile(
  file: File,
  options?: { maxDimension?: number; allowPdf?: boolean; maxDataUrlChars?: number }
): Promise<ProcessedFileResult> {
  const maxDimension = options?.maxDimension ?? MAX_IMAGE_DIMENSION;
  const allowPdf = options?.allowPdf ?? true;
  const maxChars = options?.maxDataUrlChars ?? MAX_DATAURL_BYTES;

  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  const isImage = file.type.startsWith('image/');

  if (!isImage && (!allowPdf || !isPdf)) {
    throw new Error(
      allowPdf
        ? 'Format file harus berupa gambar (JPG, PNG, WebP) atau dokumen PDF.'
        : 'Format file harus berupa gambar (JPG, PNG, WebP).'
    );
  }

  if (isPdf) {
    if (file.size > 550000) {
      throw new Error('Ukuran file PDF maksimal 550 KB. Silakan kompres PDF atau unggah sebagai foto/gambar.');
    }
    const dataUrl = await readFileAsDataUrl(file);
    if (dataUrl.length > maxChars) {
      throw new Error('Ukuran dokumen PDF terlalu besar. Silakan gunakan PDF di bawah 550 KB.');
    }
    return {
      fileName: file.name.slice(0, 160),
      mimeType: 'application/pdf',
      fileSize: dataUrl.length,
      dataUrl,
    };
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  if (width > maxDimension || height > maxDimension) {
    if (width >= height) {
      height = Math.round((height * maxDimension) / width);
      width = maxDimension;
    } else {
      width = Math.round((width * maxDimension) / height);
      height = maxDimension;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung pemrosesan gambar.');
  }

  const preservePng = file.type === 'image/png' && maxDimension <= MAX_LOGO_DIMENSION;
  if (!preservePng) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  let outputMime = preservePng ? 'image/png' : 'image/jpeg';
  let quality = 0.82;
  let compressedUrl = preservePng
    ? canvas.toDataURL('image/png')
    : canvas.toDataURL('image/jpeg', quality);

  while (compressedUrl.length > maxChars && quality > 0.35) {
    quality -= 0.12;
    outputMime = 'image/jpeg';
    compressedUrl = canvas.toDataURL('image/jpeg', quality);
  }

  if (compressedUrl.length > maxChars) {
    throw new Error('Ukuran gambar masih terlalu besar setelah kompresi. Gunakan gambar dengan resolusi lebih kecil.');
  }

  return {
    fileName: file.name.slice(0, 160),
    mimeType: outputMime,
    fileSize: compressedUrl.length,
    dataUrl: compressedUrl,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
