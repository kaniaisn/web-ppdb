import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { DEFAULT_GALLERY_ITEMS, DEFAULT_SITE_SETTINGS } from '../data/defaultContent';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  AdminUserRecord,
  DocType,
  GalleryCategory,
  GalleryItem,
  PublicStatusRecord,
  RegistrationDocumentRecord,
  RegistrationFormInput,
  RegistrationRecord,
  RegistrationStatusType,
  SiteSettings,
  UploadedDocumentPayload,
} from '../types/ppdb';

export const BOOTSTRAP_ADMIN_EMAIL = 'kaniaisnaeni723@gmail.com';

function maskStudentName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Calon Santri';
  return parts
    .map((part) => {
      if (part.length <= 2) return `${part[0]}*`;
      return `${part.slice(0, 2)}${'*'.repeat(Math.min(4, part.length - 2))}`;
    })
    .join(' ');
}

function generateRegistrationNumber(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `PPDB-2027-${suffix}`;
}

function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`;
}

export async function submitRegistration(
  form: RegistrationFormInput,
  documents: Record<DocType, UploadedDocumentPayload>
): Promise<{ registrationId: string; registrationNumber: string }> {
  const registrationId = generateSafeId('reg');
  const registrationNumber = generateRegistrationNumber();

  const batch = writeBatch(db);
  const regRef = doc(db, 'registrations', registrationId);
  const statusRef = doc(db, 'registration_status', registrationNumber);

  batch.set(regRef, {
    registrationNumber,
    jenjang: form.jenjang,
    namaLengkap: form.namaLengkap.trim().slice(0, 120),
    jenisKelamin: form.jenisKelamin,
    tempatLahir: form.tempatLahir.trim().slice(0, 80),
    tanggalLahir: form.tanggalLahir.trim().slice(0, 20),
    alamatCalon: form.alamatCalon.trim().slice(0, 300),
    asalSekolah: form.asalSekolah.trim().slice(0, 120),
    namaAyah: form.namaAyah.trim().slice(0, 120),
    namaIbu: form.namaIbu.trim().slice(0, 120),
    noWhatsapp: form.noWhatsapp.trim().slice(0, 25),
    emailOrtu: form.emailOrtu.trim().slice(0, 120),
    alamatOrtu: form.alamatOrtu.trim().slice(0, 300),
    status: 'Pendaftaran Baru' as RegistrationStatusType,
    catatanAdmin: '',
    hasKk: true,
    hasAkta: true,
    hasKtp: true,
    hasFoto: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(statusRef, {
    registrationNumber,
    registrationId,
    maskedName: maskStudentName(form.namaLengkap).slice(0, 120),
    jenjang: form.jenjang,
    status: 'Pendaftaran Baru' as RegistrationStatusType,
    catatanAdmin: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const docTypes: DocType[] = ['kk', 'akta', 'ktp', 'foto'];
  for (const docType of docTypes) {
    const filePayload = documents[docType];
    const docRef = doc(db, 'registrations', registrationId, 'documents', docType);
    batch.set(docRef, {
      docType,
      registrationId,
      fileName: filePayload.fileName.slice(0, 180),
      mimeType: filePayload.mimeType.slice(0, 80),
      fileSize: filePayload.fileSize,
      dataUrl: filePayload.dataUrl.slice(0, 850000),
      uploadedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
    return { registrationId, registrationNumber };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `registrations/${registrationId}`);
  }
}

export async function lookupRegistrationStatus(
  registrationNumber: string
): Promise<PublicStatusRecord | null> {
  const cleanCode = registrationNumber.trim().toUpperCase();
  if (!/^PPDB-2027-[A-Z0-9]+$/.test(cleanCode)) {
    return null;
  }
  const path = `registration_status/${cleanCode}`;
  try {
    const snap = await getDoc(doc(db, 'registration_status', cleanCode));
    if (!snap.exists()) return null;
    return snap.data() as PublicStatusRecord;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeRegistrations(
  onData: (items: RegistrationRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'registrations';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: RegistrationRecord[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<RegistrationRecord, 'id'>),
      }));
      onData(records);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export async function fetchRegistrationDocuments(
  registrationId: string
): Promise<RegistrationDocumentRecord[]> {
  const path = `registrations/${registrationId}/documents`;
  try {
    const snap = await getDocs(collection(db, 'registrations', registrationId, 'documents'));
    return snap.docs.map((d) => d.data() as RegistrationDocumentRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateRegistrationStatus(
  registrationId: string,
  registrationNumber: string,
  status: RegistrationStatusType,
  catatanAdmin: string
): Promise<void> {
  const batch = writeBatch(db);
  const regRef = doc(db, 'registrations', registrationId);
  const statusRef = doc(db, 'registration_status', registrationNumber);
  const cleanNote = catatanAdmin.trim().slice(0, 500);

  batch.update(regRef, {
    status,
    catatanAdmin: cleanNote,
    updatedAt: serverTimestamp(),
  });

  batch.update(statusRef, {
    status,
    catatanAdmin: cleanNote,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `registrations/${registrationId}`);
  }
}

export async function deleteRegistration(
  registrationId: string,
  registrationNumber: string
): Promise<void> {
  const docTypes: DocType[] = ['kk', 'akta', 'ktp', 'foto'];
  try {
    for (const dt of docTypes) {
      await deleteDoc(doc(db, 'registrations', registrationId, 'documents', dt));
    }
    await deleteDoc(doc(db, 'registration_status', registrationNumber));
    await deleteDoc(doc(db, 'registrations', registrationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `registrations/${registrationId}`);
  }
}

function parseJsonSafe<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function mapDocToSiteSettings(data: Record<string, unknown> | undefined): SiteSettings {
  if (!data) return DEFAULT_SITE_SETTINGS;
  return {
    institutionName: String(data.institutionName || DEFAULT_SITE_SETTINGS.institutionName),
    foundationName: String(data.foundationName || DEFAULT_SITE_SETTINGS.foundationName),
    academicYear: String(data.academicYear || DEFAULT_SITE_SETTINGS.academicYear),
    logoDataUrl: typeof data.logoDataUrl === 'string' ? data.logoDataUrl : DEFAULT_SITE_SETTINGS.logoDataUrl,
    bannerImageUrl:
      typeof data.bannerImageUrl === 'string' && data.bannerImageUrl.trim()
        ? data.bannerImageUrl
        : DEFAULT_SITE_SETTINGS.bannerImageUrl,
    heroTitle: String(data.heroTitle || DEFAULT_SITE_SETTINGS.heroTitle),
    heroSubtitle: String(data.heroSubtitle || DEFAULT_SITE_SETTINGS.heroSubtitle),
    profileHistory: String(data.profileHistory || DEFAULT_SITE_SETTINGS.profileHistory),
    profileFoundation: String(data.profileFoundation || DEFAULT_SITE_SETTINGS.profileFoundation),
    profileIdentity: String(data.profileIdentity || DEFAULT_SITE_SETTINGS.profileIdentity),
    profileGoals: String(data.profileGoals || DEFAULT_SITE_SETTINGS.profileGoals),
    profileCulture: String(data.profileCulture || DEFAULT_SITE_SETTINGS.profileCulture),
    vision: String(data.vision || DEFAULT_SITE_SETTINGS.vision),
    missions: parseJsonSafe(data.missionsJson, DEFAULT_SITE_SETTINGS.missions),
    values: parseJsonSafe(data.valuesJson, DEFAULT_SITE_SETTINGS.values),
    jenjangPrograms: parseJsonSafe(data.jenjangJson, DEFAULT_SITE_SETTINGS.jenjangPrograms),
    advantages: parseJsonSafe(data.advantagesJson, DEFAULT_SITE_SETTINGS.advantages),
    requirements: parseJsonSafe(data.requirementsJson, DEFAULT_SITE_SETTINGS.requirements),
    whatsappNumber: String(data.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber),
    email: String(data.email || DEFAULT_SITE_SETTINGS.email),
    address:
      !data.address ||
      String(data.address) === 'Sentolo, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta'
        ? DEFAULT_SITE_SETTINGS.address
        : String(data.address),
    mapsUrl: String(data.mapsUrl || DEFAULT_SITE_SETTINGS.mapsUrl),
    mapLat:
      typeof data.mapLat === 'number' && data.mapLat !== -7.8548
        ? data.mapLat
        : DEFAULT_SITE_SETTINGS.mapLat,
    mapLng:
      typeof data.mapLng === 'number' && data.mapLng !== 110.2198
        ? data.mapLng
        : DEFAULT_SITE_SETTINGS.mapLng,
    instagramUrl: String(data.instagramUrl ?? DEFAULT_SITE_SETTINGS.instagramUrl),
    facebookUrl: String(data.facebookUrl ?? DEFAULT_SITE_SETTINGS.facebookUrl),
    youtubeUrl: String(data.youtubeUrl ?? DEFAULT_SITE_SETTINGS.youtubeUrl),
  };
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const path = 'site_settings/main';
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'main'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    return mapDocToSiteSettings(snap.data() as Record<string, unknown>);
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export function subscribeSiteSettings(onData: (settings: SiteSettings) => void): Unsubscribe {
  return onSnapshot(
    doc(db, 'site_settings', 'main'),
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_SITE_SETTINGS);
      } else {
        onData(mapDocToSiteSettings(snap.data() as Record<string, unknown>));
      }
    },
    () => {
      onData(DEFAULT_SITE_SETTINGS);
    }
  );
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const path = 'site_settings/main';
  const payload = {
    institutionName: settings.institutionName.trim().slice(0, 120),
    foundationName: settings.foundationName.trim().slice(0, 120),
    academicYear: settings.academicYear.trim().slice(0, 30),
    logoDataUrl: (settings.logoDataUrl || '').slice(0, 450000),
    bannerImageUrl: (settings.bannerImageUrl || DEFAULT_SITE_SETTINGS.bannerImageUrl).slice(0, 850000),
    heroTitle: settings.heroTitle.trim().slice(0, 200),
    heroSubtitle: settings.heroSubtitle.trim().slice(0, 600),
    profileHistory: settings.profileHistory.trim().slice(0, 3000),
    profileFoundation: settings.profileFoundation.trim().slice(0, 3000),
    profileIdentity: settings.profileIdentity.trim().slice(0, 2000),
    profileGoals: settings.profileGoals.trim().slice(0, 2000),
    profileCulture: settings.profileCulture.trim().slice(0, 2000),
    vision: settings.vision.trim().slice(0, 1000),
    missionsJson: JSON.stringify(settings.missions).slice(0, 4000),
    valuesJson: JSON.stringify(settings.values).slice(0, 4000),
    jenjangJson: JSON.stringify(settings.jenjangPrograms).slice(0, 12000),
    advantagesJson: JSON.stringify(settings.advantages).slice(0, 8000),
    requirementsJson: JSON.stringify(settings.requirements).slice(0, 8000),
    whatsappNumber: settings.whatsappNumber.trim().slice(0, 25),
    email: settings.email.trim().slice(0, 120),
    address: settings.address.trim().slice(0, 400),
    mapsUrl: settings.mapsUrl.trim().slice(0, 300),
    mapLat: Number(settings.mapLat) || DEFAULT_SITE_SETTINGS.mapLat,
    mapLng: Number(settings.mapLng) || DEFAULT_SITE_SETTINGS.mapLng,
    instagramUrl: settings.instagramUrl.trim().slice(0, 250),
    facebookUrl: settings.facebookUrl.trim().slice(0, 250),
    youtubeUrl: settings.youtubeUrl.trim().slice(0, 250),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'site_settings', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeGalleryItems(onData: (items: GalleryItem[]) => void): Unsubscribe {
  const q = query(collection(db, 'gallery'), orderBy('orderIndex', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData(DEFAULT_GALLERY_ITEMS);
        return;
      }
      const items: GalleryItem[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<GalleryItem, 'id'>),
      }));
      onData(items);
    },
    () => {
      onData(DEFAULT_GALLERY_ITEMS);
    }
  );
}

export async function createGalleryItem(input: {
  title: string;
  category: GalleryCategory;
  description: string;
  imageUrl: string;
  orderIndex: number;
}): Promise<void> {
  const id = generateSafeId('gal');
  const path = `gallery/${id}`;
  try {
    await setDoc(doc(db, 'gallery', id), {
      title: input.title.trim().slice(0, 140),
      category: input.category,
      description: input.description.trim().slice(0, 400),
      imageUrl: input.imageUrl.trim().slice(0, 850000),
      orderIndex: Number(input.orderIndex) || 1,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateGalleryItem(
  id: string,
  input: {
    title: string;
    category: GalleryCategory;
    description: string;
    imageUrl: string;
    orderIndex: number;
  }
): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await updateDoc(doc(db, 'gallery', id), {
      title: input.title.trim().slice(0, 140),
      category: input.category,
      description: input.description.trim().slice(0, 400),
      imageUrl: input.imageUrl.trim().slice(0, 850000),
      orderIndex: Number(input.orderIndex) || 1,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultGalleryToFirestore(): Promise<void> {
  const batch = writeBatch(db);
  for (const item of DEFAULT_GALLERY_ITEMS) {
    const ref = doc(db, 'gallery', item.id);
    batch.set(ref, {
      title: item.title,
      category: item.category,
      description: item.description,
      imageUrl: item.imageUrl,
      orderIndex: item.orderIndex,
      createdAt: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'gallery');
  }
}

export async function checkAdminAccess(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch {
    return false;
  }
}

export async function fetchAdminUsers(): Promise<AdminUserRecord[]> {
  try {
    const snap = await getDocs(collection(db, 'admins'));
    return snap.docs.map((d) => ({
      uid: d.id,
      ...(d.data() as Omit<AdminUserRecord, 'uid'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function addAdminUser(uid: string, email: string, name: string): Promise<void> {
  const cleanUid = uid.trim();
  if (!/^[a-zA-Z0-9_\-]+$/.test(cleanUid)) {
    throw new Error('UID admin hanya boleh berisi huruf, angka, garis bawah, atau tanda hubung.');
  }
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      email: email.trim().slice(0, 120),
      name: name.trim().slice(0, 120),
      role: 'admin',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
  }
}

export async function removeAdminUser(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
  }
}

export function buildWhatsappUrl(whatsappNumber: string, message: string): string {
  const cleaned = whatsappNumber.replace(/[^0-9]/g, '');
  const normalized = cleaned.startsWith('0') ? `62${cleaned.slice(1)}` : cleaned;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
