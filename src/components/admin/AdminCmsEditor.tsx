import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Plus, RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '../../data/defaultContent';
import { processUploadFile } from '../../lib/imageUtils';
import { saveSiteSettings } from '../../services/ppdbService';
import type { JenjangType, SiteSettings } from '../../types/ppdb';

interface AdminCmsEditorProps {
  settings: SiteSettings;
}

type CmsSection = 'identitas' | 'profil' | 'visi' | 'jenjang' | 'keunggulan' | 'persyaratan' | 'kontak';

export function AdminCmsEditor({ settings }: AdminCmsEditorProps) {
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [section, setSection] = useState<CmsSection>('identitas');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const handleImageUpload = async (
    field: 'logoDataUrl' | 'bannerImageUrl',
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const processed = await processUploadFile(file, {
        maxDimension: field === 'logoDataUrl' ? 512 : 1400,
        allowPdf: false,
        maxDataUrlChars: field === 'logoDataUrl' ? 400000 : 750000,
      });
      setDraft((prev) => ({ ...prev, [field]: processed.dataUrl }));
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses gambar.',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleJenjangImageUpload = async (
    jenjangId: JenjangType,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const processed = await processUploadFile(file, {
        maxDimension: 1200,
        allowPdf: false,
        maxDataUrlChars: 650000,
      });
      setDraft((prev) => ({
        ...prev,
        jenjangPrograms: prev.jenjangPrograms.map((p) =>
          p.id === jenjangId ? { ...p, imageUrl: processed.dataUrl } : p
        ),
      }));
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengunggah gambar jenjang.',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await saveSiteSettings(draft);
      setMessage({
        type: 'success',
        text: 'Perubahan CMS berhasil disimpan dan langsung aktif di website.',
      });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menyimpan pengaturan CMS.',
      });
    } finally {
      setSaving(false);
    }
  };

  const sections: { id: CmsSection; label: string }[] = [
    { id: 'identitas', label: 'Logo, Nama & Banner' },
    { id: 'profil', label: 'Profil Lembaga' },
    { id: 'visi', label: 'Visi, Misi & Nilai' },
    { id: 'jenjang', label: 'Jenjang Pendidikan' },
    { id: 'keunggulan', label: 'Keunggulan' },
    { id: 'persyaratan', label: 'Persyaratan PPDB' },
    { id: 'kontak', label: 'Kontak & Maps' },
  ];

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            CMS Pengaturan Konten Website
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Ubah identitas, logo, banner, profil, visi misi, jenjang, persyaratan, dan kontak tanpa mengubah kode.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Semua Perubahan
        </button>
      </div>

      {message && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {message.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              section === s.id
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Section: Identitas & Banner */}
      {section === 'identitas' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lembaga Utama
              </label>
              <input
                type="text"
                value={draft.institutionName}
                onChange={(e) => setDraft({ ...draft, institutionName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Yayasan Penaung
              </label>
              <input
                type="text"
                value={draft.foundationName}
                onChange={(e) => setDraft({ ...draft, foundationName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tahun Ajaran PPDB
              </label>
              <input
                type="text"
                value={draft.academicYear}
                onChange={(e) => setDraft({ ...draft, academicYear: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Logo Lembaga (Header & Footer)
              </label>
              <div className="flex items-center gap-4">
                {draft.logoDataUrl ? (
                  <img
                    src={draft.logoDataUrl}
                    alt="Preview Logo"
                    className="w-16 h-16 object-contain rounded-lg border border-slate-200 bg-white p-1"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg border border-slate-200 bg-teal-50 flex items-center justify-center text-xs font-semibold text-teal-800">
                    Default
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-teal-600 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Unggah Logo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload('logoDataUrl', e)}
                      className="hidden"
                    />
                  </label>
                  {draft.logoDataUrl && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, logoDataUrl: '' })}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-600 hover:text-rose-700 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Default
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Foto Banner Beranda
              </label>
              <div className="flex items-center gap-4">
                <img
                  src={draft.bannerImageUrl}
                  alt="Preview Banner"
                  className="w-24 h-16 object-cover rounded-lg border border-slate-200"
                />
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-teal-600 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Ganti Foto Banner
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload('bannerImageUrl', e)}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, bannerImageUrl: DEFAULT_SITE_SETTINGS.bannerImageUrl })
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-600 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Default
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Utama Beranda (Hero Title)
              </label>
              <input
                type="text"
                value={draft.heroTitle}
                onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi Singkat Beranda
              </label>
              <textarea
                rows={3}
                value={draft.heroSubtitle}
                onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Section: Profil */}
      {section === 'profil' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          {[
            { key: 'profileHistory', label: 'Sejarah Singkat Lembaga' },
            { key: 'profileFoundation', label: 'Profil Yayasan Lebah Sentolo' },
            { key: 'profileIdentity', label: 'Identitas Lembaga' },
            { key: 'profileGoals', label: 'Tujuan Pendirian Lembaga' },
            { key: 'profileCulture', label: 'Budaya dan Lingkungan Pendidikan' },
          ].map((item) => (
            <div key={item.key}>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {item.label}
              </label>
              <textarea
                rows={3}
                value={String(draft[item.key as keyof SiteSettings] || '')}
                onChange={(e) =>
                  setDraft({ ...draft, [item.key]: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          ))}
        </div>
      )}

      {/* Section: Visi & Misi */}
      {section === 'visi' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Visi Lembaga
            </label>
            <textarea
              rows={2}
              value={draft.vision}
              onChange={(e) => setDraft({ ...draft, vision: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Daftar Misi</label>
              <button
                type="button"
                onClick={() => setDraft({ ...draft, missions: [...draft.missions, ''] })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Misi
              </button>
            </div>
            {draft.missions.map((m, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-500 w-6">0{idx + 1}</span>
                <input
                  type="text"
                  value={m}
                  onChange={(e) => {
                    const next = [...draft.missions];
                    next[idx] = e.target.value;
                    setDraft({ ...draft, missions: next });
                  }}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      missions: draft.missions.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                  aria-label="Hapus misi"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <label className="block text-xs font-semibold text-slate-700">
              Nilai-Nilai Utama Lembaga
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.values.map((val, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={val.title}
                    onChange={(e) => {
                      const next = [...draft.values];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraft({ ...draft, values: next });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={val.description}
                    onChange={(e) => {
                      const next = [...draft.values];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraft({ ...draft, values: next });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Section: Jenjang */}
      {section === 'jenjang' && (
        <div className="space-y-4">
          {draft.jenjangPrograms.map((prog, pIdx) => (
            <div key={prog.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-slate-900">
                  {prog.shortName} — {prog.fullName}
                </h3>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-teal-600 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Ganti Foto {prog.shortName}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleJenjangImageUpload(prog.id, e)}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tagline Singkat
                  </label>
                  <input
                    type="text"
                    value={prog.tagline}
                    onChange={(e) => {
                      const next = [...draft.jenjangPrograms];
                      next[pIdx] = { ...next[pIdx], tagline: e.target.value };
                      setDraft({ ...draft, jenjangPrograms: next });
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sasaran Usia & Jadwal
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={prog.ageOrTarget}
                      onChange={(e) => {
                        const next = [...draft.jenjangPrograms];
                        next[pIdx] = { ...next[pIdx], ageOrTarget: e.target.value };
                        setDraft({ ...draft, jenjangPrograms: next });
                      }}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={prog.scheduleSummary}
                      onChange={(e) => {
                        const next = [...draft.jenjangPrograms];
                        next[pIdx] = { ...next[pIdx], scheduleSummary: e.target.value };
                        setDraft({ ...draft, jenjangPrograms: next });
                      }}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Profil & Deskripsi Jenjang
                </label>
                <textarea
                  rows={3}
                  value={prog.profile}
                  onChange={(e) => {
                    const next = [...draft.jenjangPrograms];
                    next[pIdx] = { ...next[pIdx], profile: e.target.value };
                    setDraft({ ...draft, jenjangPrograms: next });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section: Keunggulan */}
      {section === 'keunggulan' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.advantages.map((adv, idx) => (
            <div key={adv.id} className="p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="text-xs font-mono text-teal-700 font-semibold">
                Keunggulan 0{idx + 1}
              </div>
              <input
                type="text"
                value={adv.title}
                onChange={(e) => {
                  const next = [...draft.advantages];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setDraft({ ...draft, advantages: next });
                }}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold"
              />
              <textarea
                rows={2}
                value={adv.description}
                onChange={(e) => {
                  const next = [...draft.advantages];
                  next[idx] = { ...next[idx], description: e.target.value };
                  setDraft({ ...draft, advantages: next });
                }}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
              />
            </div>
          ))}
        </div>
      )}

      {/* Section: Persyaratan */}
      {section === 'persyaratan' && (
        <div className="space-y-4">
          {draft.requirements.map((group, gIdx) => (
            <div key={group.jenjang} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">{group.title}</h3>
                <button
                  type="button"
                  onClick={() => {
                    const next = [...draft.requirements];
                    next[gIdx] = { ...next[gIdx], items: [...next[gIdx].items, ''] };
                    setDraft({ ...draft, requirements: next });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Syarat
                </button>
              </div>
              {group.items.map((item, iIdx) => (
                <div key={iIdx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const next = [...draft.requirements];
                      const nextItems = [...next[gIdx].items];
                      nextItems[iIdx] = e.target.value;
                      next[gIdx] = { ...next[gIdx], items: nextItems };
                      setDraft({ ...draft, requirements: next });
                    }}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...draft.requirements];
                      next[gIdx] = {
                        ...next[gIdx],
                        items: next[gIdx].items.filter((_, i) => i !== iIdx),
                      };
                      setDraft({ ...draft, requirements: next });
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="Hapus syarat"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Section: Kontak */}
      {section === 'kontak' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nomor WhatsApp Panitia (format 628xxx)
              </label>
              <input
                type="text"
                value={draft.whatsappNumber}
                onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Resmi Lembaga
              </label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Alamat Lengkap Lembaga
            </label>
            <textarea
              rows={2}
              value={draft.address}
              onChange={(e) => setDraft({ ...draft, address: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tautan Google Maps
              </label>
              <input
                type="url"
                value={draft.mapsUrl}
                onChange={(e) => setDraft({ ...draft, mapsUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Latitude Peta
              </label>
              <input
                type="number"
                step="0.0001"
                value={draft.mapLat}
                onChange={(e) => setDraft({ ...draft, mapLat: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Longitude Peta
              </label>
              <input
                type="number"
                step="0.0001"
                value={draft.mapLng}
                onChange={(e) => setDraft({ ...draft, mapLng: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Link Instagram
              </label>
              <input
                type="url"
                value={draft.instagramUrl}
                onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Link Facebook
              </label>
              <input
                type="url"
                value={draft.facebookUrl}
                onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Link YouTube
              </label>
              <input
                type="url"
                value={draft.youtubeUrl}
                onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
