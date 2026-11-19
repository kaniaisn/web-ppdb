import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileCheck2 } from 'lucide-react';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface FlowRequirementsPageProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

const FLOW_STEPS = [
  {
    title: 'Membuka Website PPDB',
    description: "Mengakses portal resmi PPDB Rumah Qur'an Temi (Yayasan Lebah Sentolo) melalui HP atau komputer.",
  },
  {
    title: 'Memilih Jenjang Pendidikan',
    description: 'Menentukan pilihan jenjang TKQ, SDIT, atau MDTU sesuai usia dan kebutuhan belajar calon santri.',
  },
  {
    title: 'Mengisi Formulir Pendaftaran Online',
    description: 'Melengkapi data diri calon peserta didik serta data orang tua/wali dengan benar dan akurat.',
  },
  {
    title: 'Mengunggah Dokumen Persyaratan',
    description: 'Mengunggah Kartu Keluarga, Akta Kelahiran, KTP orang tua, serta pas foto calon peserta didik.',
  },
  {
    title: 'Menunggu Verifikasi Panitia',
    description: 'Panitia PPDB melakukan pengecekan kelengkapan data dan kesesuaian dokumen yang diunggah.',
  },
  {
    title: 'Mendapatkan Informasi Hasil Pendaftaran',
    description: 'Orang tua dapat memantau status penerimaan secara online menggunakan Nomor Pendaftaran atau informasi resmi WhatsApp panitia.',
  },
  {
    title: 'Melakukan Daftar Ulang',
    description: 'Bagi calon peserta didik yang dinyatakan Diterima, melanjutkan tahapan daftar ulang sesuai ketentuan lembaga.',
  },
];

export function FlowRequirementsPage({ settings, onNavigate }: FlowRequirementsPageProps) {
  const [activeTab, setActiveTab] = useState<'UMUM' | JenjangType>('UMUM');

  const activeGroup =
    settings.requirements.find((r) => r.jenjang === activeTab) || settings.requirements[0];
  const umumGroup = settings.requirements.find((r) => r.jenjang === 'UMUM');

  return (
    <div className="bg-white">
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            Panduan PPDB TA {settings.academicYear} · {settings.foundationName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Alur dan Persyaratan Pendaftaran
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Ikuti 7 langkah pendaftaran online berikut dan siapkan berkas persyaratan sesuai jenjang pendidikan pilihan Anda.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Alur 7 Langkah */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Alur Pendaftaran Online
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FLOW_STEPS.map((step, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md tabular-nums">
                        Langkah 0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Persyaratan Per Jenjang */}
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50/60">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Persyaratan Pendaftaran
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Pilih tab jenjang di bawah untuk melihat ketentuan masing-masing jenjang.
                  </p>
                </div>
              </div>

              {/* Interactive Tabs */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl">
                {(['UMUM', 'TKQ', 'SDIT', 'MDTU'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === tab
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'UMUM' ? 'Berkas Umum' : `Jenjang ${tab}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {activeGroup?.title}
                </h3>
                <ul className="space-y-3">
                  {activeGroup?.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {activeTab !== 'UMUM' && umumGroup && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="text-sm font-bold text-slate-800 mb-3">
                      Ditambah Berkas Persyaratan Umum:
                    </h4>
                    <ul className="space-y-2">
                      {umumGroup.items.map((uItem, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>{uItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Siap Mengunggah Berkas?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Anda dapat langsung memfoto dokumen dari kamera HP (JPG/PNG) atau mengunggah file PDF. Sistem akan mengoptimalkan ukuran foto secara otomatis.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('daftar', activeTab === 'UMUM' ? undefined : activeTab)
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                  >
                    Lanjut ke Formulir {activeTab === 'UMUM' ? 'PPDB' : activeTab}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('cek-status')}
                    className="w-full px-5 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    Cek Status Pendaftaran
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
