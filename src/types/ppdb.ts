export type JenjangType = 'TKQ' | 'SDIT' | 'MDTU';

export type RegistrationStatusType =
  | 'Pendaftaran Baru'
  | 'Menunggu Verifikasi'
  | 'Perlu Perbaikan'
  | 'Diterima'
  | 'Ditolak';

export type DocType = 'kk' | 'akta' | 'ktp' | 'foto';

export type GalleryCategory =
  | 'Pembelajaran'
  | 'Mengaji'
  | 'Keagamaan'
  | 'Ekstrakurikuler'
  | 'Kegiatan Santri'
  | 'Wisuda & Apresiasi'
  | 'Fasilitas';

export type PageRoute =
  | 'beranda'
  | 'profil'
  | 'visi-misi'
  | 'jenjang'
  | 'jenjang-tkq'
  | 'jenjang-sdit'
  | 'jenjang-mdtu'
  | 'keunggulan'
  | 'alur-persyaratan'
  | 'daftar'
  | 'cek-status'
  | 'galeri'
  | 'kontak'
  | 'admin';

export interface UploadedDocumentPayload {
  docType: DocType;
  fileName: string;
  mimeType: string;
  fileSize: number;
  dataUrl: string;
}

export interface RegistrationDocumentRecord extends UploadedDocumentPayload {
  registrationId: string;
  uploadedAt?: unknown;
}

export interface RegistrationFormInput {
  jenjang: JenjangType;
  namaLengkap: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  alamatCalon: string;
  asalSekolah: string;
  namaAyah: string;
  namaIbu: string;
  noWhatsapp: string;
  emailOrtu: string;
  alamatOrtu: string;
}

export interface RegistrationRecord extends RegistrationFormInput {
  id: string;
  registrationNumber: string;
  status: RegistrationStatusType;
  catatanAdmin: string;
  hasKk: boolean;
  hasAkta: boolean;
  hasKtp: boolean;
  hasFoto: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PublicStatusRecord {
  registrationNumber: string;
  registrationId: string;
  maskedName: string;
  jenjang: JenjangType;
  status: RegistrationStatusType;
  catatanAdmin: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface JenjangProgram {
  id: JenjangType;
  shortName: string;
  fullName: string;
  tagline: string;
  ageOrTarget: string;
  scheduleSummary: string;
  profile: string;
  imageUrl: string;
  highlights: { title: string; description: string }[];
  curriculumList: string[];
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconKey: string;
}

export interface RequirementGroup {
  jenjang: 'UMUM' | JenjangType;
  title: string;
  items: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  description: string;
  imageUrl: string;
  orderIndex: number;
  createdAt?: unknown;
  isDefault?: boolean;
}

export interface SiteSettings {
  institutionName: string;
  foundationName: string;
  academicYear: string;
  logoDataUrl: string;
  bannerImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  profileHistory: string;
  profileFoundation: string;
  profileIdentity: string;
  profileGoals: string;
  profileCulture: string;
  vision: string;
  missions: string[];
  values: { title: string; description: string }[];
  jenjangPrograms: JenjangProgram[];
  advantages: AdvantageItem[];
  requirements: RequirementGroup[];
  whatsappNumber: string;
  email: string;
  address: string;
  mapsUrl: string;
  mapLat: number;
  mapLng: number;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  name?: string;
  role: 'admin';
  createdAt?: unknown;
}
