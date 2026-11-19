import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Loader2,
  LogOut,
  MessageCircle,
  Search,
  Settings,
  Shield,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { AdminCmsEditor } from '../components/admin/AdminCmsEditor';
import { AdminGalleryManager } from '../components/admin/AdminGalleryManager';
import { StatusBadge } from '../components/StatusBadge';
import {
  exportRegistrationsToExcel,
  exportRegistrationsToPdf,
  formatTimestampId,
} from '../lib/exportUtils';
import { auth, googleProvider } from '../lib/firebase';
import {
  addAdminUser,
  BOOTSTRAP_ADMIN_EMAIL,
  buildWhatsappUrl,
  checkAdminAccess,
  deleteRegistration,
  fetchAdminUsers,
  fetchRegistrationDocuments,
  removeAdminUser,
  subscribeRegistrations,
  updateRegistrationStatus,
} from '../services/ppdbService';
import type {
  AdminUserRecord,
  GalleryItem,
  JenjangType,
  RegistrationDocumentRecord,
  RegistrationRecord,
  RegistrationStatusType,
  SiteSettings,
} from '../types/ppdb';

interface AdminPageProps {
  settings: SiteSettings;
  gallery: GalleryItem[];
}

type AdminTab = 'pendaftar' | 'galeri' | 'cms' | 'akses';

const ALL_STATUSES: RegistrationStatusType[] = [
  'Pendaftaran Baru',
  'Menunggu Verifikasi',
  'Perlu Perbaikan',
  'Diterima',
  'Ditolak',
];

const DOC_LABELS: Record<string, string> = {
  kk: 'Kartu Keluarga (KK)',
  akta: 'Akta Kelahiran',
  ktp: 'KTP Orang Tua / Wali',
  foto: 'Pas Foto Calon Santri',
};

export function AdminPage({ settings, gallery }: AdminPageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('pendaftar');
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [regLoading, setRegLoading] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterJenjang, setFilterJenjang] = useState<'SEMUA' | JenjangType>('SEMUA');
  const [filterStatus, setFilterStatus] = useState<'SEMUA' | RegistrationStatusType>('SEMUA');

  // Detail modal
  const [selectedReg, setSelectedReg] = useState<RegistrationRecord | null>(null);
  const [selectedDocs, setSelectedDocs] = useState<RegistrationDocumentRecord[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);
  const [editStatus, setEditStatus] = useState<RegistrationStatusType>('Pendaftaran Baru');
  const [editNote, setEditNote] = useState('');
  const [statusSaving, setStatusSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Admin Users
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [adminActionMsg, setAdminActionMsg] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const ok = await checkAdminAccess(currentUser);
        setIsAdmin(ok);
      } else {
        setIsAdmin(false);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      setRegistrations([]);
      return;
    }
    setRegLoading(true);
    const unsub = subscribeRegistrations(
      (items) => {
        setRegistrations(items);
        setRegLoading(false);
      },
      () => {
        setRegLoading(false);
      }
    );
    return () => unsub();
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && activeTab === 'akses') {
      void fetchAdminUsers().then(setAdminUsers).catch(() => {});
    }
  }, [isAdmin, activeTab]);

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.'
      );
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const openDetailModal = async (reg: RegistrationRecord) => {
    setSelectedReg(reg);
    setEditStatus(reg.status);
    setEditNote(reg.catatanAdmin || '');
    setConfirmDeleteId(null);
    setDocsLoading(true);
    try {
      const docs = await fetchRegistrationDocuments(reg.id);
      setSelectedDocs(docs);
    } catch {
      setSelectedDocs([]);
    } finally {
      setDocsLoading(false);
    }
  };

  const handleSaveStatus = async () => {
    if (!selectedReg) return;
    setStatusSaving(true);
    try {
      await updateRegistrationStatus(
        selectedReg.id,
        selectedReg.registrationNumber,
        editStatus,
        editNote
      );
      setSelectedReg({
        ...selectedReg,
        status: editStatus,
        catatanAdmin: editNote,
      });
    } finally {
      setStatusSaving(false);
    }
  };

  const handleDeleteReg = async (reg: RegistrationRecord) => {
    await deleteRegistration(reg.id, reg.registrationNumber);
    setSelectedReg(null);
    setConfirmDeleteId(null);
  };

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAdminActionMsg('');
    try {
      await addAdminUser(newAdminUid, newAdminEmail, newAdminName);
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      const updated = await fetchAdminUsers();
      setAdminUsers(updated);
      setAdminActionMsg('Admin baru berhasil ditambahkan.');
    } catch (err) {
      setAdminActionMsg(err instanceof Error ? err.message : 'Gagal menambahkan admin.');
    }
  };

  const stats = useMemo(() => {
    return {
      total: registrations.length,
      tkq: registrations.filter((r) => r.jenjang === 'TKQ').length,
      sdit: registrations.filter((r) => r.jenjang === 'SDIT').length,
      mdtu: registrations.filter((r) => r.jenjang === 'MDTU').length,
    };
  }, [registrations]);

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((r) => {
      if (filterJenjang !== 'SEMUA' && r.jenjang !== filterJenjang) return false;
      if (filterStatus !== 'SEMUA' && r.status !== filterStatus) return false;
      if (q) {
        const matchName = r.namaLengkap.toLowerCase().includes(q);
        const matchNumber = r.registrationNumber.toLowerCase().includes(q);
        if (!matchName && !matchNumber) return false;
      }
      return true;
    });
  }, [registrations, searchQuery, filterJenjang, filterStatus]);

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50/70">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          Memeriksa sesi autentikasi admin...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50/70 p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide mb-1">
              Portal Panitia PPDB · {settings.foundationName}
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              Login Dashboard Admin
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Masuk menggunakan akun Google administrator resmi {settings.institutionName} untuk mengelola data pendaftar, dokumen, galeri, dan CMS website.
            </p>
          </div>
          {authError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {authError}
            </div>
          )}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 px-5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
          >
            Masuk dengan Akun Google Admin
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50/70 p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">Akses Dibatasi</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Akun <strong>{user.email}</strong> belum terdaftar sebagai administrator resmi {settings.institutionName}.
          </p>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 text-left space-y-1">
            <div>
              <strong>UID Anda:</strong>{' '}
              <span className="font-mono select-all">{user.uid}</span>
            </div>
            <div>
              Hubungi admin utama ({BOOTSTRAP_ADMIN_EMAIL}) untuk menambahkan UID Anda di tab Akses Admin.
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Keluar & Ganti Akun
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/70 min-h-[82vh] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Dashboard Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              Dashboard Admin · {settings.institutionName} ({settings.foundationName})
            </p>
            <h1 className="text-2xl font-bold text-slate-900 mt-0.5">
              Manajemen PPDB TA {settings.academicYear} & CMS Website
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Masuk sebagai: <span className="font-medium text-slate-700">{user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('pendaftar')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'pendaftar'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            Data Pendaftar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('galeri')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'galeri'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Galeri Kegiatan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cms')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'cms'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            CMS Website
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('akses')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'akses'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            Akses Admin
          </button>
        </div>

        {/* TAB 1: DATA PENDAFTAR */}
        {activeTab === 'pendaftar' && (
          <div className="space-y-6">
            {/* 4 KPI Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-slate-500">Total Seluruh Pendaftar</div>
                <div className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {stats.total}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-teal-700">Pendaftar TKQ</div>
                <div className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {stats.tkq}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-emerald-700">Pendaftar SDIT</div>
                <div className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {stats.sdit}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-amber-700">Pendaftar MDTU</div>
                <div className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {stats.mdtu}
                </div>
              </div>
            </div>

            {/* Toolbar: Search, Filters & Export */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-col sm:flex-row flex-1 gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama atau no. pendaftaran..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                  />
                </div>
                <select
                  value={filterJenjang}
                  onChange={(e) => setFilterJenjang(e.target.value as 'SEMUA' | JenjangType)}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="SEMUA">Semua Jenjang</option>
                  <option value="TKQ">TKQ</option>
                  <option value="SDIT">SDIT</option>
                  <option value="MDTU">MDTU</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value as 'SEMUA' | RegistrationStatusType)
                  }
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="SEMUA">Semua Status</option>
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={filteredRegistrations.length === 0}
                  onClick={() => exportRegistrationsToExcel(filteredRegistrations, settings)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Ekspor Excel
                </button>
                <button
                  type="button"
                  disabled={filteredRegistrations.length === 0}
                  onClick={() => exportRegistrationsToPdf(filteredRegistrations, settings)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Ekspor PDF
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              {regLoading ? (
                <div className="p-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                  Memuat data pendaftar...
                </div>
              ) : filteredRegistrations.length === 0 ? (
                <div className="p-12 text-center space-y-2">
                  <p className="text-base font-semibold text-slate-900">
                    Belum Ada Data Pendaftaran
                  </p>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    {registrations.length === 0
                      ? 'Belum ada calon peserta didik yang mengirimkan formulir PPDB online. Data pendaftar nyata akan otomatis muncul di sini.'
                      : 'Tidak ada pendaftar yang sesuai dengan filter pencarian saat ini.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">No. Pendaftaran</th>
                        <th className="py-3 px-4">Nama Calon Santri</th>
                        <th className="py-3 px-4">Jenjang</th>
                        <th className="py-3 px-4">Orang Tua / WA</th>
                        <th className="py-3 px-4">Tanggal Daftar</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRegistrations.map((reg) => (
                        <tr key={reg.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-teal-800 tabular-nums whitespace-nowrap">
                            {reg.registrationNumber}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-slate-900">{reg.namaLengkap}</div>
                            <div className="text-xs text-slate-500">
                              {reg.jenisKelamin} · {reg.tempatLahir}, {reg.tanggalLahir}
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                            {reg.jenjang}
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-xs font-medium text-slate-800">
                              {reg.namaAyah} / {reg.namaIbu}
                            </div>
                            <div className="text-xs text-slate-500 tabular-nums">
                              {reg.noWhatsapp}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {formatTimestampId(reg.createdAt)}
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge status={reg.status} />
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openDetailModal(reg)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-teal-600 hover:text-teal-700 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Detail & Berkas
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: GALERI */}
        {activeTab === 'galeri' && <AdminGalleryManager gallery={gallery} />}

        {/* TAB 3: CMS */}
        {activeTab === 'cms' && <AdminCmsEditor settings={settings} />}

        {/* TAB 4: AKSES ADMIN */}
        {activeTab === 'akses' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Kelola Akses Administrator</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Admin utama ({BOOTSTRAP_ADMIN_EMAIL}) selalu memiliki akses penuh. Anda dapat menambahkan UID pengguna Google lain sebagai panitia admin.
              </p>
            </div>

            {adminActionMsg && (
              <div className="p-3 rounded-lg bg-teal-50 border border-teal-200 text-xs font-medium text-teal-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {adminActionMsg}
              </div>
            )}

            <form onSubmit={handleAddAdmin} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Firebase Auth UID
                </label>
                <input
                  type="text"
                  required
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  placeholder="UID Pengguna"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Google
                </label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="panitia@gmail.com"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Panitia
                </label>
                <input
                  type="text"
                  required
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="Ustadz / Panitia"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 cursor-pointer"
              >
                Tambah Admin
              </button>
            </form>

            <div className="border-t border-slate-100 pt-4 space-y-2">
              <div className="text-xs font-semibold text-slate-500">Daftar Admin Tambahan:</div>
              {adminUsers.length === 0 ? (
                <p className="text-xs text-slate-500">Belum ada admin tambahan.</p>
              ) : (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                  {adminUsers.map((adm) => (
                    <div key={adm.uid} className="p-3 flex items-center justify-between text-sm">
                      <div>
                        <div className="font-semibold text-slate-900">{adm.name || adm.email}</div>
                        <div className="text-xs text-slate-500 font-mono">
                          {adm.email} · UID: {adm.uid}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await removeAdminUser(adm.uid);
                          setAdminUsers((prev) => prev.filter((a) => a.uid !== adm.uid));
                        }}
                        className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* MODAL DETAIL & DOKUMEN PENDAFTAR */}
      {selectedReg && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedReg(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4 z-10">
              <div>
                <div className="font-mono text-xs font-bold text-teal-700 tabular-nums">
                  {selectedReg.registrationNumber} · {selectedReg.jenjang}
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedReg.namaLengkap}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReg(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Data Biodata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-slate-50/70 border border-slate-200 rounded-xl p-5">
                <div>
                  <div className="text-xs text-slate-500">Jenis Kelamin</div>
                  <div className="font-semibold text-slate-900">{selectedReg.jenisKelamin}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Tempat, Tanggal Lahir</div>
                  <div className="font-semibold text-slate-900">
                    {selectedReg.tempatLahir}, {selectedReg.tanggalLahir}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Asal Sekolah / Lembaga</div>
                  <div className="font-semibold text-slate-900">{selectedReg.asalSekolah || '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Alamat Calon Santri</div>
                  <div className="font-semibold text-slate-900">{selectedReg.alamatCalon}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Nama Ayah & Ibu</div>
                  <div className="font-semibold text-slate-900">
                    {selectedReg.namaAyah} & {selectedReg.namaIbu}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">WhatsApp & Email Orang Tua</div>
                  <div className="font-semibold text-slate-900 tabular-nums">
                    {selectedReg.noWhatsapp} · {selectedReg.emailOrtu || '-'}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div className="text-xs text-slate-500">Alamat Orang Tua</div>
                  <div className="font-semibold text-slate-900">{selectedReg.alamatOrtu}</div>
                </div>
              </div>

              {/* Dokumen Persyaratan */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">
                  Dokumen Persyaratan yang Diunggah
                </h3>
                {docsLoading ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500 py-4">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Memuat dokumen...
                  </div>
                ) : selectedDocs.length === 0 ? (
                  <p className="text-xs text-slate-500">Tidak ada dokumen ditemukan.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedDocs.map((docItem) => (
                      <div
                        key={docItem.docType}
                        className="border border-slate-200 rounded-xl p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-bold text-slate-800">
                            {DOC_LABELS[docItem.docType] || docItem.docType}
                          </div>
                          <a
                            href={docItem.dataUrl}
                            download={`${selectedReg.registrationNumber}_${docItem.docType}_${docItem.fileName}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Unduh
                          </a>
                        </div>
                        {docItem.mimeType.startsWith('image/') ? (
                          <img
                            src={docItem.dataUrl}
                            alt={docItem.fileName}
                            className="w-full h-44 object-contain rounded-lg bg-slate-50 border border-slate-100"
                          />
                        ) : (
                          <div className="h-32 rounded-lg bg-slate-50 border border-slate-200 flex flex-col items-center justify-center p-4 text-center">
                            <FileText className="w-7 h-7 text-teal-600 mb-1" />
                            <div className="text-xs font-medium text-slate-700 truncate max-w-full">
                              {docItem.fileName}
                            </div>
                            <a
                              href={docItem.dataUrl}
                              download={`${selectedReg.registrationNumber}_${docItem.fileName}`}
                              className="mt-2 text-xs font-semibold text-teal-700 underline"
                            >
                              Buka / Unduh PDF
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Verifikasi Status */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Pembaruan Status Pendaftaran
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as RegistrationStatusType)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Catatan Panitia (Dapat dilihat wali santri di Cek Status)
                    </label>
                    <input
                      type="text"
                      maxLength={500}
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      placeholder="Contoh: Berkas lengkap, silakan hadir observasi / daftar ulang."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    {confirmDeleteId === selectedReg.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteReg(selectedReg)}
                          className="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
                        >
                          Ya, Hapus Permanen
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-700 cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedReg.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Hapus Pendaftar
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsappUrl(
                        selectedReg.noWhatsapp,
                        `Assalamu'alaikum Bapak/Ibu Wali dari ${selectedReg.namaLengkap} (${selectedReg.registrationNumber}). Kami dari Panitia PPDB ${settings.institutionName} menginformasikan status pendaftaran saat ini: ${editStatus}. ${editNote ? `Catatan: ${editNote}` : ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Kabari via WhatsApp
                    </a>
                    <button
                      type="button"
                      disabled={statusSaving}
                      onClick={handleSaveStatus}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 disabled:opacity-60 cursor-pointer"
                    >
                      {statusSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Simpan Status
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
