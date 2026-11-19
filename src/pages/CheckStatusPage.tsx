import { useState, type FormEvent } from 'react';
import { Loader2, MessageCircle, Search, AlertCircle } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { formatTimestampId } from '../lib/exportUtils';
import { buildWhatsappUrl, lookupRegistrationStatus } from '../services/ppdbService';
import type { PageRoute, PublicStatusRecord, SiteSettings } from '../types/ppdb';

interface CheckStatusPageProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute) => void;
}

export function CheckStatusPage({ settings, onNavigate }: CheckStatusPageProps) {
  const [regNumber, setRegNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PublicStatusRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSearched(false);
    const cleaned = regNumber.trim().toUpperCase();
    if (!/^PPDB-2027-[A-Z0-9]+$/.test(cleaned)) {
      setError('Masukkan Nomor Pendaftaran yang valid, contoh format: PPDB-2027-XXXXXX.');
      return;
    }

    setLoading(true);
    try {
      const data = await lookupRegistrationStatus(cleaned);
      setResult(data);
      setSearched(true);
    } catch {
      setError('Gagal memeriksa status pendaftaran. Silakan coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  const waHelpUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Assalamu'alaikum Panitia PPDB ${settings.institutionName}, saya ingin menanyakan status pendaftaran dengan Nomor: ${regNumber.trim().toUpperCase() || '-'}`
  );

  return (
    <div className="bg-slate-50/70 py-14 min-h-[70vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            Layanan PPDB Online · {settings.institutionName}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Pantau Status Pendaftaran
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Masukkan Nomor Pendaftaran yang Anda peroleh setelah mengisi formulir PPDB untuk mengetahui perkembangan verifikasi berkas.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <label className="block text-sm font-semibold text-slate-800">
            Nomor Pendaftaran
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={regNumber}
              onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
              placeholder="Contoh: PPDB-2027-AB12CD"
              className="flex-1 px-4 py-3 rounded-lg border border-slate-300 font-mono text-sm uppercase focus:outline-none focus:border-teal-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Mencari...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Periksa Status
                </>
              )}
            </button>
          </div>
          {error && (
            <div className="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {searched && !result && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Nomor Pendaftaran Tidak Ditemukan
            </h2>
            <p className="text-sm text-slate-600">
              Pastikan penulisan Nomor Pendaftaran sudah sesuai dengan bukti pendaftaran Anda, atau hubungi panitia PPDB kami.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <a
                href={waHelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
              >
                <MessageCircle className="w-4 h-4" />
                Hubungi Panitia
              </a>
              <button
                type="button"
                onClick={() => onNavigate('daftar')}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:border-teal-600 cursor-pointer"
              >
                Formulir Baru
              </button>
            </div>
          </div>
        )}

        {result && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs text-slate-500">Nomor Pendaftaran</div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {result.registrationNumber}
                </div>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-slate-500">Inisial Nama Calon Santri</div>
                <div className="font-semibold text-slate-900 mt-0.5">{result.maskedName}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Jenjang Pendidikan</div>
                <div className="font-semibold text-slate-900 mt-0.5">{result.jenjang}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Pembaruan Terakhir</div>
                <div className="font-medium text-slate-700 tabular-nums mt-0.5">
                  {formatTimestampId(result.updatedAt)}
                </div>
              </div>
            </div>

            {result.catatanAdmin && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="text-xs font-semibold text-amber-900 mb-1">
                  Catatan dari Panitia PPDB:
                </div>
                <p className="text-sm text-amber-950">{result.catatanAdmin}</p>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={waHelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Tanya Panitia via WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
