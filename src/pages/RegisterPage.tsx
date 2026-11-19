import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  MessageCircle,
  Printer,
  Search,
  Upload,
} from 'lucide-react';
import { generateReceiptPdf } from '../lib/exportUtils';
import { formatBytes, processUploadFile } from '../lib/imageUtils';
import { buildWhatsappUrl, submitRegistration } from '../services/ppdbService';
import type {
  DocType,
  JenjangType,
  PageRoute,
  RegistrationFormInput,
  SiteSettings,
  UploadedDocumentPayload,
} from '../types/ppdb';

interface RegisterPageProps {
  settings: SiteSettings;
  initialJenjang?: JenjangType;
  onNavigate: (route: PageRoute) => void;
}

const DOC_FIELDS: { key: DocType; label: string; hint: string }[] = [
  {
    key: 'kk',
    label: 'Kartu Keluarga (KK)',
    hint: 'Foto jelas atau PDF Kartu Keluarga terbaru',
  },
  {
    key: 'akta',
    label: 'Akta Kelahiran',
    hint: 'Foto atau scan Akta Kelahiran calon peserta didik',
  },
  {
    key: 'ktp',
    label: 'KTP Orang Tua / Wali',
    hint: 'Foto atau scan KTP Ayah/Ibu atau Wali',
  },
  {
    key: 'foto',
    label: 'Pas Foto Calon Peserta Didik',
    hint: 'Pas foto berwarna terbaru yang rapi dan jelas',
  },
];

interface SuccessReceipt {
  registrationId: string;
  registrationNumber: string;
  form: RegistrationFormInput;
  submittedAtText: string;
}

export function RegisterPage({ settings, initialJenjang, onNavigate }: RegisterPageProps) {
  const [form, setForm] = useState<RegistrationFormInput>({
    jenjang: initialJenjang || 'TKQ',
    namaLengkap: '',
    jenisKelamin: 'Laki-laki',
    tempatLahir: '',
    tanggalLahir: '',
    alamatCalon: '',
    asalSekolah: '',
    namaAyah: '',
    namaIbu: '',
    noWhatsapp: '',
    emailOrtu: '',
    alamatOrtu: '',
  });

  const [sameAddress, setSameAddress] = useState(false);
  const [documents, setDocuments] = useState<Partial<Record<DocType, UploadedDocumentPayload>>>({});
  const [processingDoc, setProcessingDoc] = useState<DocType | null>(null);
  const [docError, setDocError] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SuccessReceipt | null>(null);

  useEffect(() => {
    if (initialJenjang) {
      setForm((prev) => ({ ...prev, jenjang: initialJenjang }));
    }
  }, [initialJenjang]);

  useEffect(() => {
    if (sameAddress) {
      setForm((prev) => ({ ...prev, alamatOrtu: prev.alamatCalon }));
    }
  }, [sameAddress, form.alamatCalon]);

  const handleFileChange = async (docType: DocType, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocError('');
    setProcessingDoc(docType);
    try {
      const processed = await processUploadFile(file, {
        maxDimension: 1280,
        allowPdf: true,
        maxDataUrlChars: 750000,
      });
      setDocuments((prev) => ({
        ...prev,
        [docType]: {
          docType,
          fileName: processed.fileName,
          mimeType: processed.mimeType,
          fileSize: processed.fileSize,
          dataUrl: processed.dataUrl,
        },
      }));
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Gagal memproses dokumen.');
    } finally {
      setProcessingDoc(null);
      e.target.value = '';
    }
  };

  const validate = (): string | null => {
    if (form.namaLengkap.trim().length < 2) return 'Nama lengkap calon peserta didik wajib diisi (minimal 2 huruf).';
    if (form.tempatLahir.trim().length < 2) return 'Tempat lahir wajib diisi.';
    if (!form.tanggalLahir) return 'Tanggal lahir wajib dipilih.';
    if (form.alamatCalon.trim().length < 5) return 'Alamat lengkap calon peserta didik wajib diisi.';
    if (form.namaAyah.trim().length < 2) return 'Nama Ayah wajib diisi.';
    if (form.namaIbu.trim().length < 2) return 'Nama Ibu wajib diisi.';
    const digitsOnly = form.noWhatsapp.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 9 || digitsOnly.length > 16) {
      return 'Nomor WhatsApp orang tua tidak valid (masukkan 9–16 digit angka).';
    }
    if (form.emailOrtu.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailOrtu.trim())) {
      return 'Format alamat email orang tua tidak valid.';
    }
    if (form.alamatOrtu.trim().length < 5) return 'Alamat tempat tinggal orang tua wajib diisi.';

    for (const d of DOC_FIELDS) {
      if (!documents[d.key]) {
        return `Dokumen "${d.label}" belum diunggah. Semua dokumen persyaratan wajib dilengkapi.`;
      }
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const errMsg = validate();
    if (errMsg) {
      setFormError(errMsg);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);
    try {
      const completeDocs = documents as Record<DocType, UploadedDocumentPayload>;
      const result = await submitRegistration(form, completeDocs);
      const nowStr = new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date());

      setReceipt({
        registrationId: result.registrationId,
        registrationNumber: result.registrationNumber,
        form: { ...form },
        submittedAtText: nowStr,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setFormError(
        'Terjadi kendala saat menyimpan pendaftaran ke database. Pastikan koneksi internet stabil dan ukuran dokumen sesuai, lalu coba kembali.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const waConfirmUrl = buildWhatsappUrl(
      settings.whatsappNumber,
      `Assalamu'alaikum Panitia PPDB ${settings.institutionName}, saya telah melakukan pendaftaran online.\nNomor Pendaftaran: ${receipt.registrationNumber}\nNama Calon Santri: ${receipt.form.namaLengkap}\nJenjang: ${receipt.form.jenjang}\nMohon informasi verifikasi berkasnya. Terima kasih.`
    );

    const handleDownloadReceipt = () => {
      generateReceiptPdf(
        {
          registrationNumber: receipt.registrationNumber,
          jenjang: receipt.form.jenjang,
          namaLengkap: receipt.form.namaLengkap,
          jenisKelamin: receipt.form.jenisKelamin,
          tempatLahir: receipt.form.tempatLahir,
          tanggalLahir: receipt.form.tanggalLahir,
          alamatCalon: receipt.form.alamatCalon,
          asalSekolah: receipt.form.asalSekolah,
          namaAyah: receipt.form.namaAyah,
          namaIbu: receipt.form.namaIbu,
          noWhatsapp: receipt.form.noWhatsapp,
          emailOrtu: receipt.form.emailOrtu,
          status: 'Pendaftaran Baru',
          submittedAtText: receipt.submittedAtText,
        },
        settings
      );
    };

    return (
      <div className="bg-slate-50/70 py-12 min-h-[75vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 tracking-wide mb-1">
                  Pendaftaran Berhasil Disimpan
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Bukti Pendaftaran PPDB Online
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  {settings.institutionName} · {settings.foundationName} · TA {settings.academicYear}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-teal-800">
                  Nomor Pendaftaran Anda
                </div>
                <div className="font-mono text-2xl font-bold text-teal-900 tracking-tight tabular-nums mt-0.5">
                  {receipt.registrationNumber}
                </div>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-xs text-slate-600">Status Pendaftaran</div>
                <div className="text-sm font-bold text-teal-800 mt-0.5">Pendaftaran Baru</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-b border-slate-200 py-5">
              <div>
                <div className="text-xs text-slate-500">Nama Calon Peserta Didik</div>
                <div className="font-semibold text-slate-900 mt-0.5">{receipt.form.namaLengkap}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Jenjang Pilihan</div>
                <div className="font-semibold text-slate-900 mt-0.5">{receipt.form.jenjang}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Tempat, Tanggal Lahir</div>
                <div className="font-semibold text-slate-900 mt-0.5">
                  {receipt.form.tempatLahir}, {receipt.form.tanggalLahir}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Nama Orang Tua (Ayah / Ibu)</div>
                <div className="font-semibold text-slate-900 mt-0.5">
                  {receipt.form.namaAyah} / {receipt.form.namaIbu}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Nomor WhatsApp</div>
                <div className="font-semibold text-slate-900 tabular-nums mt-0.5">
                  {receipt.form.noWhatsapp}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Waktu Pendaftaran</div>
                <div className="font-semibold text-slate-900 tabular-nums mt-0.5">
                  {receipt.submittedAtText}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Unduh Bukti (PDF)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Cetak Bukti
              </button>
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Konfirmasi via WhatsApp
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 no-print">
              <button
                type="button"
                onClick={() => onNavigate('cek-status')}
                className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                Pantau Status Pendaftaran
              </button>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setDocuments({});
                  setForm((prev) => ({
                    ...prev,
                    namaLengkap: '',
                    tempatLahir: '',
                    tanggalLahir: '',
                    asalSekolah: '',
                  }));
                }}
                className="text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                Daftarkan Calon Peserta Didik Lain
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/70 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            PPDB Online TA {settings.academicYear} · {settings.foundationName}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Formulir Pendaftaran Peserta Didik Baru
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Lengkapi data calon peserta didik, data orang tua/wali, serta unggah 4 dokumen persyaratan di bawah ini.
          </p>
        </div>

        {(formError || docError) && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>{formError || docError}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Pilihan Jenjang */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              1. Pilihan Jenjang Pendidikan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {settings.jenjangPrograms.map((prog) => {
                const selected = form.jenjang === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, jenjang: prog.id }))}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-teal-600 bg-teal-50/60'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">{prog.shortName}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">{prog.fullName}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Data Calon Peserta Didik */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-slate-900">
              2. Data Calon Peserta Didik
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nama Lengkap Calon Peserta Didik <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={form.namaLengkap}
                  onChange={(e) => setForm({ ...form, namaLengkap: e.target.value })}
                  placeholder="Contoh: Ahmad Fadhil Pratama"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Jenis Kelamin <span className="text-rose-600">*</span>
                </label>
                <select
                  value={form.jenisKelamin}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      jenisKelamin: e.target.value as 'Laki-laki' | 'Perempuan',
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-teal-600"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Asal Sekolah / Lembaga Sebelumnya
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={form.asalSekolah}
                  onChange={(e) => setForm({ ...form, asalSekolah: e.target.value })}
                  placeholder="Contoh: TK / RA / Belum Sekolah"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Tempat Lahir <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={form.tempatLahir}
                  onChange={(e) => setForm({ ...form, tempatLahir: e.target.value })}
                  placeholder="Contoh: Kulon Progo"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Tanggal Lahir <span className="text-rose-600">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.tanggalLahir}
                  onChange={(e) => setForm({ ...form, tanggalLahir: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Alamat Lengkap Calon Peserta Didik <span className="text-rose-600">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  maxLength={300}
                  value={form.alamatCalon}
                  onChange={(e) => setForm({ ...form, alamatCalon: e.target.value })}
                  placeholder="Dusun, RT/RW, Kalurahan, Kapanewon, Kabupaten"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>
            </div>
          </div>

          {/* Data Orang Tua */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-slate-900">
              3. Data Orang Tua / Wali
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nama Ayah <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={form.namaAyah}
                  onChange={(e) => setForm({ ...form, namaAyah: e.target.value })}
                  placeholder="Nama lengkap Ayah"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nama Ibu <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={form.namaIbu}
                  onChange={(e) => setForm({ ...form, namaIbu: e.target.value })}
                  placeholder="Nama lengkap Ibu"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nomor WhatsApp Orang Tua <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={25}
                  value={form.noWhatsapp}
                  onChange={(e) => setForm({ ...form, noWhatsapp: e.target.value })}
                  placeholder="Contoh: 081234567890"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Alamat Email Orang Tua
                </label>
                <input
                  type="email"
                  maxLength={120}
                  value={form.emailOrtu}
                  onChange={(e) => setForm({ ...form, emailOrtu: e.target.value })}
                  placeholder="Contoh: orangtua@email.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="block text-sm font-semibold text-slate-800">
                    Alamat Tempat Tinggal Orang Tua <span className="text-rose-600">*</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs text-teal-700 font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sameAddress}
                      onChange={(e) => setSameAddress(e.target.checked)}
                      className="rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                    />
                    Sama dengan alamat calon santri
                  </label>
                </div>
                <textarea
                  required
                  rows={2}
                  maxLength={300}
                  disabled={sameAddress}
                  value={form.alamatOrtu}
                  onChange={(e) => setForm({ ...form, alamatOrtu: e.target.value })}
                  placeholder="Alamat tempat tinggal orang tua/wali"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-teal-600 disabled:bg-slate-50"
                />
              </div>
            </div>
          </div>

          {/* Upload Dokumen */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                4. Unggah Dokumen Persyaratan
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Format yang didukung: Foto JPG/PNG/WebP (otomatis dikompres) atau dokumen PDF (maks. 550 KB).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DOC_FIELDS.map((field) => {
                const uploaded = documents[field.key];
                const isBusy = processingDoc === field.key;
                return (
                  <div
                    key={field.key}
                    className={`p-4 rounded-xl border ${
                      uploaded
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {field.label} <span className="text-rose-600">*</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{field.hint}</div>
                      </div>
                      {uploaded && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      )}
                    </div>

                    {uploaded ? (
                      <div className="mt-3 flex items-center gap-3 p-2.5 rounded-lg bg-white border border-emerald-200">
                        {uploaded.mimeType.startsWith('image/') ? (
                          <img
                            src={uploaded.dataUrl}
                            alt={field.label}
                            className="w-12 h-12 rounded object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                            <FileText className="w-6 h-6" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-slate-800 truncate">
                            {uploaded.fileName}
                          </div>
                          <div className="text-[11px] text-slate-500 tabular-nums">
                            {formatBytes(uploaded.fileSize)}
                          </div>
                        </div>
                        <label className="text-xs font-semibold text-teal-700 hover:text-teal-800 cursor-pointer shrink-0">
                          Ganti
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => handleFileChange(field.key, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    ) : (
                      <label className="mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dashed border-slate-300 bg-white hover:border-teal-500 text-xs font-semibold text-slate-700 cursor-pointer transition-colors">
                        {isBusy ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                            Memproses file...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 text-teal-600" />
                            Pilih / Foto {field.label}
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          disabled={isBusy}
                          onChange={(e) => handleFileChange(field.key, e)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Data pribadi peserta didik dijaga kerahasiaannya dan hanya digunakan panitia PPDB {settings.institutionName}.
            </p>
            <button
              type="submit"
              disabled={submitting || processingDoc !== null}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Mengirim Pendaftaran...
                </>
              ) : (
                'Kirim Formulir Pendaftaran'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
