import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { initialCmsData } from './initialData.js';

const DB_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_FILE = path.join(DB_DIR, 'cms-db.json');
const UPLOAD_ROOT = path.resolve(process.cwd(), 'public', 'uploads');

const SECRET_KEY = process.env.CMS_JWT_SECRET || 'gcd-derabassi-institutional-cms-secret-key-1975-2026';

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, originalHash] = storedHash.split(':');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(originalHash, 'hex'));
}

function createToken(payload) {
  const data = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7 // 7 days validity
  };
  const base64Payload = Buffer.from(JSON.stringify(data)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(base64Payload)
    .digest('base64url');
  return `${base64Payload}.${signature}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [base64Payload, signature] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(base64Payload)
    .digest('base64url');
  if (signature !== expectedSig) return null;
  try {
    const payload = JSON.parse(Buffer.from(base64Payload, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function ensureDirectories() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  ['slides', 'gallery', 'prospectus', 'notices', 'student-notices'].forEach((sub) => {
    const dir = path.join(UPLOAD_ROOT, sub);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
}

function loadDb() {
  ensureDirectories();
  if (!fs.existsSync(DB_FILE)) {
    const seed = {
      adminUser: {
        email: 'admin@gcderabassi.ac.in',
        username: 'admin',
        name: 'Principal Office / Site Administrator',
        role: 'Super Administrator',
        passwordHash: hashPassword('Admin@GCD1975')
      },
      ...initialCmsData
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed.adminUser) {
      parsed.adminUser = {
        email: 'admin@gcderabassi.ac.in',
        username: 'admin',
        name: 'Principal Office / Site Administrator',
        role: 'Super Administrator',
        passwordHash: hashPassword('Admin@GCD1975')
      };
    }
    if (!Array.isArray(parsed.studentNotices)) {
      parsed.studentNotices = initialCmsData.studentNotices || [];
    }
    return parsed;
  } catch (err) {
    console.error('Error loading CMS DB, falling back to initial data:', err);
    return { ...initialCmsData };
  }
}

function saveDb(db) {
  ensureDirectories();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function addActivity(db, action, moduleName, userName = 'Administrator') {
  if (!Array.isArray(db.activityLog)) db.activityLog = [];
  db.activityLog.unshift({
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    module: moduleName,
    user: userName,
    timestamp: new Date().toISOString()
  });
  if (db.activityLog.length > 60) {
    db.activityLog = db.activityLog.slice(0, 60);
  }
}

function readJsonBody(req, maxBytes = 75 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload exceeds maximum allowed file size (70 MB).'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

function validateFileBuffer(buffer, mimeType, fileName) {
  const ext = path.extname(fileName || '').toLowerCase();
  const allowedImageExts = ['.jpg', '.jpeg', '.png', '.webp', '.jfif', '.gif'];
  const allowedPdfExts = ['.pdf'];
  const allowedWordExts = ['.doc', '.docx'];
  const allowedSpreadsheetExts = ['.xls', '.xlsx', '.csv'];
  const allowedPresentationExts = ['.ppt', '.pptx'];
  const allowedTextExts = ['.txt', '.rtf'];

  if (mimeType === 'application/pdf' || allowedPdfExts.includes(ext)) {
    const header = buffer.slice(0, 4).toString('ascii');
    if (header !== '%PDF') {
      throw new Error('Invalid PDF file signature.');
    }
    if (buffer.length > 65 * 1024 * 1024) {
      throw new Error('PDF file exceeds 65 MB limit.');
    }
    return 'pdf';
  }

  if (mimeType.startsWith('image/') || allowedImageExts.includes(ext)) {
    if (buffer.length > 20 * 1024 * 1024) {
      throw new Error('Image exceeds 20 MB limit.');
    }
    const b0 = buffer[0];
    const b1 = buffer[1];
    const b2 = buffer[2];
    const isPng = b0 === 0x89 && b1 === 0x50 && b2 === 0x4e;
    const isJpg = b0 === 0xff && b1 === 0xd8 && b2 === 0xff;
    const isWebp = buffer.slice(0, 4).toString('ascii') === 'RIFF';
    const isGif = buffer.slice(0, 3).toString('ascii') === 'GIF';
    if (!isPng && !isJpg && !isWebp && !isGif) {
      throw new Error('Unsupported or corrupted image file format.');
    }
    return 'image';
  }

  const isOfficeZip = buffer[0] === 0x50 && buffer[1] === 0x4b; // PK.. (.docx, .xlsx, .pptx)
  const isOfficeOle =
    buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0; // OLE (.doc, .xls, .ppt)

  if (allowedWordExts.includes(ext) || mimeType.includes('word') || mimeType.includes('msword')) {
    if (buffer.length > 50 * 1024 * 1024) {
      throw new Error('Word document exceeds 50 MB limit.');
    }
    if (ext === '.docx' && !isOfficeZip) {
      throw new Error('Invalid DOCX file signature.');
    }
    if (ext === '.doc' && !isOfficeOle && !isOfficeZip && buffer.slice(0, 5).toString('ascii') !== '{\\rtf') {
      throw new Error('Invalid DOC file signature.');
    }
    return 'word';
  }

  if (allowedSpreadsheetExts.includes(ext) || mimeType.includes('excel') || mimeType.includes('spreadsheet')) {
    if (buffer.length > 50 * 1024 * 1024) {
      throw new Error('Spreadsheet file exceeds 50 MB limit.');
    }
    if (ext === '.xlsx' && !isOfficeZip) {
      throw new Error('Invalid XLSX file signature.');
    }
    if (ext === '.xls' && !isOfficeOle && !isOfficeZip) {
      throw new Error('Invalid XLS file signature.');
    }
    return 'excel';
  }

  if (allowedPresentationExts.includes(ext) || mimeType.includes('powerpoint') || mimeType.includes('presentation')) {
    if (buffer.length > 50 * 1024 * 1024) {
      throw new Error('Presentation file exceeds 50 MB limit.');
    }
    if (ext === '.pptx' && !isOfficeZip) {
      throw new Error('Invalid PPTX file signature.');
    }
    return 'ppt';
  }

  if (allowedTextExts.includes(ext) || mimeType === 'text/plain' || mimeType === 'application/rtf') {
    if (buffer.length > 20 * 1024 * 1024) {
      throw new Error('Document exceeds 20 MB limit.');
    }
    return 'document';
  }

  throw new Error('Unsupported file type. Allowed: JPG, PNG, WEBP, PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT.');
}

export function cmsApiPlugin() {
  return {
    name: 'gcd-cms-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }

        const urlObj = new URL(req.url, 'http://localhost');
        const pathname = urlObj.pathname;
        const method = req.method || 'GET';

        try {
          const db = loadDb();

          // =================================================================
          // 1. PUBLIC CMS ENDPOINT (Used by Homepage, Gallery, Prospectus, News)
          // =================================================================
          if (pathname === '/api/public/cms' && (method === 'GET' || method === 'HEAD')) {
            const todayStr = new Date().toISOString().slice(0, 10);

            const activeSlides = [...(db.slides || [])]
              .filter((s) => s.isActive !== false)
              .sort((a, b) => (a.order || 0) - (b.order || 0));

            const prospectuses = [...(db.prospectuses || [])]
              .sort((a, b) => {
                if (a.isLatest && !b.isLatest) return -1;
                if (!a.isLatest && b.isLatest) return 1;
                return (a.order || 0) - (b.order || 0);
              });

            const activeNotices = [...(db.notices || [])]
              .filter((n) => {
                if (n.status !== 'published') return false;
                if (n.expiryDate && n.expiryDate.trim() !== '' && n.expiryDate < todayStr) {
                  return false;
                }
                return true;
              })
              .sort((a, b) => {
                if (a.isFeatured && !b.isFeatured) return -1;
                if (!a.isFeatured && b.isFeatured) return 1;
                return new Date(b.date || 0) - new Date(a.date || 0);
              });

            const activeStudentNotices = [...(db.studentNotices || [])]
              .filter((n) => {
                if (n.status !== 'published') return false;
                if (n.expiryDate && n.expiryDate.trim() !== '' && n.expiryDate < todayStr) {
                  return false;
                }
                return true;
              })
              .sort((a, b) => {
                if (a.isPinned && !b.isPinned) return -1;
                if (!a.isPinned && b.isPinned) return 1;
                return new Date(b.date || 0) - new Date(a.date || 0);
              });

            const gallery = [...(db.gallery || [])].sort((a, b) => (a.order || 0) - (b.order || 0));

            return sendJson(res, 200, {
              slides: activeSlides,
              prospectuses,
              notices: activeNotices,
              studentNotices: activeStudentNotices,
              gallery
            });
          }

          // =================================================================
          // 2. AUTHENTICATION ENDPOINTS
          // =================================================================
          if (pathname === '/api/auth/login' && method === 'POST') {
            const body = await readJsonBody(req);
            const identifier = (body.email || body.username || '').trim().toLowerCase();
            const password = body.password || '';

            const admin = db.adminUser;
            const isUserMatch =
              identifier === admin.email.toLowerCase() ||
              identifier === (admin.username || 'admin').toLowerCase();

            if (!isUserMatch || !verifyPassword(password, admin.passwordHash)) {
              return sendJson(res, 401, {
                error: 'Invalid administrator credentials. Please verify your email/username and password.'
              });
            }

            const token = createToken({
              email: admin.email,
              name: admin.name,
              role: admin.role
            });

            addActivity(db, 'Administrator signed in to CMS Portal', 'Security & Auth', admin.name);
            saveDb(db);

            return sendJson(res, 200, {
              token,
              user: {
                email: admin.email,
                username: admin.username,
                name: admin.name,
                role: admin.role
              }
            });
          }

          // Verify Authorization header for all /api/admin/* and /api/auth/* routes below
          const authHeader = req.headers['authorization'] || '';
          const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
          const authUser = verifyToken(token);

          if (!authUser) {
            return sendJson(res, 401, { error: 'Unauthorized. Please log in as administrator.' });
          }

          if (pathname === '/api/auth/me' && method === 'GET') {
            return sendJson(res, 200, {
              user: {
                email: db.adminUser.email,
                username: db.adminUser.username,
                name: db.adminUser.name,
                role: db.adminUser.role
              }
            });
          }

          if (pathname === '/api/auth/change-password' && method === 'POST') {
            const body = await readJsonBody(req);
            const { currentPassword, newPassword, name } = body;
            if (!verifyPassword(currentPassword || '', db.adminUser.passwordHash)) {
              return sendJson(res, 400, { error: 'Current password is incorrect.' });
            }
            if (!newPassword || newPassword.length < 6) {
              return sendJson(res, 400, { error: 'New password must be at least 6 characters long.' });
            }
            db.adminUser.passwordHash = hashPassword(newPassword);
            if (name && name.trim()) {
              db.adminUser.name = name.trim();
            }
            addActivity(db, 'Updated administrator password & security settings', 'Security & Auth', authUser.name);
            saveDb(db);
            return sendJson(res, 200, { success: true, message: 'Password updated successfully.' });
          }

          // =================================================================
          // 3. ADMIN DASHBOARD OVERVIEW
          // =================================================================
          if (pathname === '/api/admin/dashboard' && method === 'GET') {
            return sendJson(res, 200, {
              slides: [...(db.slides || [])].sort((a, b) => (a.order || 0) - (b.order || 0)),
              prospectuses: [...(db.prospectuses || [])].sort((a, b) => (a.order || 0) - (b.order || 0)),
              notices: [...(db.notices || [])].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)),
              studentNotices: [...(db.studentNotices || [])].sort((a, b) => {
                if (a.isPinned && !b.isPinned) return -1;
                if (!a.isPinned && b.isPinned) return 1;
                return new Date(b.date || 0) - new Date(a.date || 0);
              }),
              gallery: [...(db.gallery || [])].sort((a, b) => (a.order || 0) - (b.order || 0)),
              activityLog: db.activityLog || []
            });
          }

          // =================================================================
          // 4. FILE UPLOAD ENDPOINT (/api/admin/upload)
          // =================================================================
          if (pathname === '/api/admin/upload' && method === 'POST') {
            const body = await readJsonBody(req);
            const { fileName, mimeType, base64Data, folder = 'slides' } = body;

            if (!base64Data || !fileName) {
              return sendJson(res, 400, { error: 'Missing file data or fileName.' });
            }

            const allowedFolders = ['slides', 'gallery', 'prospectus', 'notices', 'student-notices'];
            const safeFolder = allowedFolders.includes(folder) ? folder : 'slides';

            const base64Clean = base64Data.includes(';base64,')
              ? base64Data.split(';base64,').pop()
              : base64Data;
            const buffer = Buffer.from(base64Clean, 'base64');

            const detectedFileType = validateFileBuffer(buffer, mimeType || '', fileName);

            const ext = path.extname(fileName).toLowerCase() || (mimeType === 'application/pdf' ? '.pdf' : '.jpg');
            const baseName = path
              .basename(fileName, path.extname(fileName))
              .replace(/[^a-zA-Z0-9_-]/g, '-')
              .replace(/-+/g, '-')
              .slice(0, 60) || 'upload';

            const finalFileName = `${baseName}-${Date.now()}${ext}`;
            const targetDir = path.join(UPLOAD_ROOT, safeFolder);
            if (!fs.existsSync(targetDir)) {
              fs.mkdirSync(targetDir, { recursive: true });
            }
            const filePath = path.join(targetDir, finalFileName);
            fs.writeFileSync(filePath, buffer);

            const publicUrl = `/uploads/${safeFolder}/${finalFileName}`;
            const sizeFormatted = formatFileSize(buffer.length);

            addActivity(db, `Uploaded file "${finalFileName}" (${sizeFormatted})`, `File Storage (${safeFolder})`, authUser.name);
            saveDb(db);

            return sendJson(res, 200, {
              url: publicUrl,
              fileName: finalFileName,
              originalName: fileName,
              fileType: detectedFileType,
              ext: ext.replace('.', ''),
              sizeBytes: buffer.length,
              sizeFormatted
            });
          }

          // =================================================================
          // 5. MODULE 1: HOMEPAGE SLIDER MANAGEMENT
          // =================================================================
          if (pathname === '/api/admin/slides' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.image) {
              return sendJson(res, 400, { error: 'Slide background image is required.' });
            }
            const slides = db.slides || [];
            const newSlide = {
              id: `slide-${Date.now()}`,
              type: body.type || 'custom',
              theme: body.theme || 'navy-gold',
              eyebrow: body.eyebrow || '',
              headingLine1: body.headingLine1 || '',
              headingLine2: body.headingLine2 || '',
              title: body.title || `${body.headingLine1 || ''} ${body.headingLine2 || ''}`.trim() || 'Campus Slide',
              description: body.description || '',
              primaryBtnText: body.primaryBtnText || '',
              primaryBtnLink: body.primaryBtnLink || '',
              secondaryBtnText: body.secondaryBtnText || '',
              secondaryBtnLink: body.secondaryBtnLink || '',
              image: body.image,
              isActive: body.isActive !== false,
              order: slides.length + 1,
              updatedAt: new Date().toISOString()
            };
            slides.push(newSlide);
            db.slides = slides;
            addActivity(db, `Created homepage slide "${newSlide.title}"`, 'Homepage Slider', authUser.name);
            saveDb(db);
            return sendJson(res, 201, { slide: newSlide, slides: db.slides });
          }

          if (pathname === '/api/admin/slides/reorder' && method === 'POST') {
            const body = await readJsonBody(req);
            const { orderedIds } = body;
            if (Array.isArray(orderedIds)) {
              db.slides = (db.slides || []).map((slide) => {
                const idx = orderedIds.indexOf(slide.id);
                return {
                  ...slide,
                  order: idx !== -1 ? idx + 1 : slide.order
                };
              }).sort((a, b) => (a.order || 0) - (b.order || 0));
              addActivity(db, 'Reordered homepage slider sequence', 'Homepage Slider', authUser.name);
              saveDb(db);
            }
            return sendJson(res, 200, { slides: db.slides });
          }

          if (pathname.startsWith('/api/admin/slides/') && (method === 'PUT' || method === 'DELETE')) {
            const slideId = decodeURIComponent(pathname.replace('/api/admin/slides/', ''));
            const idx = (db.slides || []).findIndex((s) => s.id === slideId);
            if (idx === -1) {
              return sendJson(res, 404, { error: 'Slide not found.' });
            }

            if (method === 'DELETE') {
              const removed = db.slides[idx];
              db.slides.splice(idx, 1);
              db.slides.forEach((s, i) => { s.order = i + 1; });
              addActivity(db, `Deleted slide "${removed.title}"`, 'Homepage Slider', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { slides: db.slides });
            }

            if (method === 'PUT') {
              const body = await readJsonBody(req);
              const updated = {
                ...db.slides[idx],
                ...body,
                id: slideId,
                updatedAt: new Date().toISOString()
              };
              db.slides[idx] = updated;
              addActivity(db, `Updated slide "${updated.title}"`, 'Homepage Slider', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { slide: updated, slides: db.slides });
            }
          }

          // =================================================================
          // 6. MODULE 2: GALLERY MANAGEMENT (PHOTO & NEWS GALLERY)
          // =================================================================
          if (pathname === '/api/admin/gallery' && method === 'POST') {
            const body = await readJsonBody(req);
            // Support batch creation (`items` array) or single item
            const incomingItems = Array.isArray(body.items) ? body.items : [body];
            const created = [];
            const gallery = db.gallery || [];

            incomingItems.forEach((item, index) => {
              if (!item.src) return;
              const newEntry = {
                id: `gal-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 5)}`,
                galleryType: item.galleryType === 'news' ? 'news' : 'photo',
                src: item.src,
                fileName: item.fileName || path.basename(item.src),
                title: item.title || 'Campus Event Highlight',
                category: item.category || (item.galleryType === 'news' ? 'Press Coverage' : 'NAAC Peer Team & Dignitaries'),
                row: Number(item.row) || 1,
                date: item.date || new Date().toISOString().slice(0, 10),
                dateLabel: item.dateLabel || item.category || 'Press Coverage',
                description: item.description || '',
                order: item.order ?? (gallery.length + index + 1),
                updatedAt: new Date().toISOString()
              };
              gallery.unshift(newEntry);
              created.push(newEntry);
            });

            // Re-normalize order so newly added items appear first
            gallery.forEach((g, idx) => { g.order = idx + 1; });
            db.gallery = gallery;

            addActivity(
              db,
              `Added ${created.length} item(s) to ${created[0]?.galleryType === 'news' ? 'News Gallery' : 'Photo Gallery'}`,
              'Gallery Management',
              authUser.name
            );
            saveDb(db);
            return sendJson(res, 201, { created, gallery: db.gallery });
          }

          if (pathname === '/api/admin/gallery/reorder' && method === 'POST') {
            const body = await readJsonBody(req);
            const { orderedIds } = body;
            if (Array.isArray(orderedIds)) {
              const orderMap = new Map(orderedIds.map((id, i) => [id, i + 1]));
              db.gallery = (db.gallery || []).map((item) => ({
                ...item,
                order: orderMap.has(item.id) ? orderMap.get(item.id) : item.order
              })).sort((a, b) => (a.order || 0) - (b.order || 0));
              addActivity(db, 'Updated display order of gallery images', 'Gallery Management', authUser.name);
              saveDb(db);
            }
            return sendJson(res, 200, { gallery: db.gallery });
          }

          if (pathname.startsWith('/api/admin/gallery/') && (method === 'PUT' || method === 'DELETE')) {
            const itemId = decodeURIComponent(pathname.replace('/api/admin/gallery/', ''));
            const idx = (db.gallery || []).findIndex((g) => g.id === itemId);
            if (idx === -1) {
              return sendJson(res, 404, { error: 'Gallery item not found.' });
            }

            if (method === 'DELETE') {
              const removed = db.gallery[idx];
              db.gallery.splice(idx, 1);
              addActivity(db, `Deleted gallery item "${removed.title}"`, 'Gallery Management', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { gallery: db.gallery });
            }

            if (method === 'PUT') {
              const body = await readJsonBody(req);
              const updated = {
                ...db.gallery[idx],
                ...body,
                id: itemId,
                updatedAt: new Date().toISOString()
              };
              db.gallery[idx] = updated;
              addActivity(db, `Updated gallery item "${updated.title}"`, 'Gallery Management', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { item: updated, gallery: db.gallery });
            }
          }

          // =================================================================
          // 7. MODULE 3: PROSPECTUS MANAGEMENT
          // =================================================================
          if (pathname === '/api/admin/prospectus' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.year || !body.file) {
              return sendJson(res, 400, { error: 'Academic year and PDF document are required.' });
            }
            const prospectuses = db.prospectuses || [];
            const isLatest = Boolean(body.isLatest);

            if (isLatest) {
              prospectuses.forEach((p) => { p.isLatest = false; });
            }

            const newProsp = {
              id: `prosp-${Date.now()}`,
              year: body.year.trim(),
              title: (body.title || `Prospectus ${body.year}`).trim(),
              session: (body.session || `Academic Session ${body.year}`).trim(),
              file: body.file,
              size: body.size || 'PDF Document',
              isLatest,
              order: isLatest ? 0 : prospectuses.length + 1,
              updatedAt: new Date().toISOString()
            };

            prospectuses.unshift(newProsp);
            prospectuses.sort((a, b) => (a.isLatest === b.isLatest ? (a.order || 0) - (b.order || 0) : a.isLatest ? -1 : 1));
            prospectuses.forEach((p, i) => { p.order = i + 1; });
            db.prospectuses = prospectuses;

            addActivity(db, `Added "${newProsp.title}" (${newProsp.year})`, 'Prospectus', authUser.name);
            saveDb(db);
            return sendJson(res, 201, { prospectus: newProsp, prospectuses: db.prospectuses });
          }

          if (pathname.startsWith('/api/admin/prospectus/') && pathname.endsWith('/set-latest') && method === 'POST') {
            const prospId = decodeURIComponent(
              pathname.replace('/api/admin/prospectus/', '').replace('/set-latest', '')
            );
            const target = (db.prospectuses || []).find((p) => p.id === prospId);
            if (!target) {
              return sendJson(res, 404, { error: 'Prospectus not found.' });
            }
            (db.prospectuses || []).forEach((p) => {
              p.isLatest = p.id === prospId;
            });
            db.prospectuses.sort((a, b) => (a.isLatest === b.isLatest ? (a.order || 0) - (b.order || 0) : a.isLatest ? -1 : 1));
            db.prospectuses.forEach((p, i) => { p.order = i + 1; });

            addActivity(db, `Set "${target.title}" as Featured / Latest Prospectus`, 'Prospectus', authUser.name);
            saveDb(db);
            return sendJson(res, 200, { prospectuses: db.prospectuses });
          }

          if (pathname.startsWith('/api/admin/prospectus/') && (method === 'PUT' || method === 'DELETE')) {
            const prospId = decodeURIComponent(pathname.replace('/api/admin/prospectus/', ''));
            const idx = (db.prospectuses || []).findIndex((p) => p.id === prospId);
            if (idx === -1) {
              return sendJson(res, 404, { error: 'Prospectus not found.' });
            }

            if (method === 'DELETE') {
              const removed = db.prospectuses[idx];
              db.prospectuses.splice(idx, 1);
              // Ensure at least one is marked latest if any remain
              if (removed.isLatest && db.prospectuses.length > 0) {
                db.prospectuses[0].isLatest = true;
              }
              addActivity(db, `Deleted prospectus "${removed.title}"`, 'Prospectus', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { prospectuses: db.prospectuses });
            }

            if (method === 'PUT') {
              const body = await readJsonBody(req);
              if (body.isLatest) {
                db.prospectuses.forEach((p) => { p.isLatest = false; });
              }
              const updated = {
                ...db.prospectuses[idx],
                ...body,
                id: prospId,
                updatedAt: new Date().toISOString()
              };
              db.prospectuses[idx] = updated;
              addActivity(db, `Updated prospectus "${updated.title}"`, 'Prospectus', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { prospectus: updated, prospectuses: db.prospectuses });
            }
          }

          // =================================================================
          // 8. MODULE 4: NOTICE & ANNOUNCEMENT MANAGEMENT
          // =================================================================
          if (pathname === '/api/admin/notices' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.title) {
              return sendJson(res, 400, { error: 'Notice title is required.' });
            }
            const notices = db.notices || [];
            const newNotice = {
              id: `notice-${Date.now()}`,
              title: body.title.trim(),
              titleGurmukhi: (body.titleGurmukhi || '').trim(),
              description: (body.description || '').trim(),
              date: body.date || new Date().toISOString().slice(0, 10),
              expiryDate: body.expiryDate || '',
              category: body.category || 'General Notices',
              status: body.status || 'published',
              isFeatured: Boolean(body.isFeatured),
              showInTicker: body.showInTicker !== false,
              isNew: body.isNew !== false,
              attachmentUrl: body.attachmentUrl || '',
              imageUrl: body.imageUrl || '',
              link: body.link || '',
              order: 1,
              updatedAt: new Date().toISOString()
            };
            notices.unshift(newNotice);
            notices.forEach((n, i) => { n.order = i + 1; });
            db.notices = notices;

            addActivity(db, `Created notice "${newNotice.title}"`, 'Notices & News', authUser.name);
            saveDb(db);
            return sendJson(res, 201, { notice: newNotice, notices: db.notices });
          }

          if (pathname.startsWith('/api/admin/notices/') && (method === 'PUT' || method === 'DELETE')) {
            const noticeId = decodeURIComponent(pathname.replace('/api/admin/notices/', ''));
            const idx = (db.notices || []).findIndex((n) => n.id === noticeId);
            if (idx === -1) {
              return sendJson(res, 404, { error: 'Notice not found.' });
            }

            if (method === 'DELETE') {
              const removed = db.notices[idx];
              db.notices.splice(idx, 1);
              addActivity(db, `Deleted notice "${removed.title}"`, 'Notices & News', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { notices: db.notices });
            }

            if (method === 'PUT') {
              const body = await readJsonBody(req);
              const updated = {
                ...db.notices[idx],
                ...body,
                id: noticeId,
                updatedAt: new Date().toISOString()
              };
              db.notices[idx] = updated;
              addActivity(db, `Updated notice "${updated.title}"`, 'Notices & News', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { notice: updated, notices: db.notices });
            }
          }

          // =================================================================
          // 9. MODULE 5: STUDENT NOTICES MANAGEMENT (HOMEPAGE RED BADGE BOARD)
          // =================================================================
          if (pathname === '/api/admin/student-notices' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.headline || !body.headline.trim()) {
              return sendJson(res, 400, { error: 'Student notice headline is required.' });
            }
            const studentNotices = db.studentNotices || [];
            const newStudentNotice = {
              id: `st-notice-${Date.now()}`,
              headline: body.headline.trim(),
              supportingText: (body.supportingText || '').trim(),
              badgeText: (body.badgeText || 'NEW').trim().toUpperCase(),
              date: body.date || new Date().toISOString().slice(0, 10),
              expiryDate: body.expiryDate || '',
              status: body.status || 'published',
              isPinned: Boolean(body.isPinned),
              documentUrl: body.documentUrl || '',
              documentName: body.documentName || '',
              documentType: body.documentType || '',
              documentSize: body.documentSize || '',
              link: (body.link || '').trim(),
              updatedAt: new Date().toISOString()
            };
            studentNotices.unshift(newStudentNotice);
            db.studentNotices = studentNotices;

            addActivity(db, `Published student notice "${newStudentNotice.headline}"`, 'Student Notices', authUser.name);
            saveDb(db);
            return sendJson(res, 201, { studentNotice: newStudentNotice, studentNotices: db.studentNotices });
          }

          if (pathname.startsWith('/api/admin/student-notices/') && (method === 'PUT' || method === 'DELETE')) {
            const noticeId = decodeURIComponent(pathname.replace('/api/admin/student-notices/', ''));
            const idx = (db.studentNotices || []).findIndex((n) => n.id === noticeId);
            if (idx === -1) {
              return sendJson(res, 404, { error: 'Student notice not found.' });
            }

            if (method === 'DELETE') {
              const removed = db.studentNotices[idx];
              db.studentNotices.splice(idx, 1);
              addActivity(db, `Deleted student notice "${removed.headline}"`, 'Student Notices', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { studentNotices: db.studentNotices });
            }

            if (method === 'PUT') {
              const body = await readJsonBody(req);
              const updated = {
                ...db.studentNotices[idx],
                ...body,
                id: noticeId,
                headline: body.headline !== undefined ? body.headline.trim() : db.studentNotices[idx].headline,
                supportingText:
                  body.supportingText !== undefined
                    ? body.supportingText.trim()
                    : db.studentNotices[idx].supportingText,
                badgeText:
                  body.badgeText !== undefined
                    ? body.badgeText.trim().toUpperCase() || 'NEW'
                    : db.studentNotices[idx].badgeText,
                updatedAt: new Date().toISOString()
              };
              db.studentNotices[idx] = updated;
              addActivity(db, `Updated student notice "${updated.headline}"`, 'Student Notices', authUser.name);
              saveDb(db);
              return sendJson(res, 200, { studentNotice: updated, studentNotices: db.studentNotices });
            }
          }

          return sendJson(res, 404, { error: `API route not found: ${method} ${pathname}` });
        } catch (err) {
          console.error('CMS API Error:', err);
          return sendJson(res, 500, { error: err.message || 'Internal server error' });
        }
      });
    }
  };
}
