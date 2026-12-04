const TOKEN_KEY = 'gcd_admin_token';
const USER_KEY = 'gcd_admin_user';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function getAuthUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAuthSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function apiRequest(url, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(url, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !url.includes('/api/auth/login')) {
      clearAuthSession();
    }
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

/**
 * Automatically optimizes images in the browser using HTML5 Canvas
 * before uploading to the server, preserving sharp quality while reducing file size.
 */
export function optimizeImageToBase64(file, { maxWidth = 1920, maxHeight = 1440, quality = 0.88 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      return reject(new Error('Selected file is not a valid image.'));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;

        // If image is already compact and PNG/WebP under 1.2 MB, keep original fidelity
        if (width <= maxWidth && height <= maxHeight && file.size <= 1200 * 1024) {
          return resolve({
            base64Data: e.target.result,
            mimeType: file.type,
            fileName: file.name,
            width,
            height
          });
        }

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Preserve PNG if transparency might be used and size is reasonable, otherwise WebP/JPEG
        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const optimizedDataUrl = canvas.toDataURL(outputMime, quality);

        resolve({
          base64Data: optimizedDataUrl,
          mimeType: outputMime,
          fileName: file.name,
          width,
          height
        });
      };
      img.onerror = () => reject(new Error('Failed to decode image for optimization.'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads an image, PDF, Word, Excel, PowerPoint, or Text document to /api/admin/upload.
 */
export async function uploadFileToServer(file, folder = 'slides', onProgress) {
  if (!file) throw new Error('No file selected.');

  const lowerName = (file.name || '').toLowerCase();
  const isImage = file.type.startsWith('image/') || /\.(jpg|jpeg|png|webp|jfif|gif)$/i.test(lowerName);
  const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
  const isDoc = /\.(doc|docx|xls|xlsx|csv|ppt|pptx|txt|rtf)$/i.test(lowerName);

  if (!isPdf && !isImage && !isDoc) {
    throw new Error('Supported formats: JPG, PNG, WEBP, PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT.');
  }

  if (onProgress) onProgress(15);

  let base64Data;
  let mimeType = file.type || 'application/octet-stream';
  let fileName = file.name;

  if (isImage) {
    const maxWidth = folder === 'slides' ? 1920 : 1600;
    const optimized = await optimizeImageToBase64(file, { maxWidth, quality: 0.88 });
    base64Data = optimized.base64Data;
    mimeType = optimized.mimeType;
    fileName = optimized.fileName;
  } else {
    if (file.size > 65 * 1024 * 1024) {
      throw new Error('Document file size exceeds 65 MB limit.');
    }
    base64Data = await readFileAsBase64(file);
    if (isPdf) mimeType = 'application/pdf';
  }

  if (onProgress) onProgress(55);

  const result = await apiRequest('/api/admin/upload', {
    method: 'POST',
    body: JSON.stringify({
      fileName,
      mimeType,
      base64Data,
      folder
    })
  });

  if (onProgress) onProgress(100);
  return result;
}
