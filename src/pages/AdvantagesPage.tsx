import { ArrowRight } from 'lucide-react';
import { AdvantageIcon } from '../components/AdvantageIcon';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface AdvantagesPageProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

export function AdvantagesPage({ settings, onNavigate }: AdvantagesPageProps) {
  return (
    <div className="bg-white">
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            Keunggulan Lembaga · {settings.institutionName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4 max-w-3xl" style={{ textWrap: 'balance' }}>
            Pilar Keunggulan Pendidikan di {settings.institutionName}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Kombinasi pembinaan Al-Qur'an Metode Ummi, penguatan adab harian, dan pendampingan akademik yang menyeluruh bagi setiap peserta didik.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {settings.advantages.map((adv, idx) => (
              <div
                key={adv.id}
                className="p-7 rounded-xl border border-slate-200 bg-white flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <AdvantageIcon iconKey={adv.iconKey} className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-amber-700 font-semibold tabular-nums">
                    Keunggulan {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{adv.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Tertarik bergabung pada Tahun Ajaran {settings.academicYear}?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Pilih jenjang TKQ, SDIT, atau MDTU dan lengkapi pendaftaran secara online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('jenjang')}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:border-teal-600 cursor-pointer"
              >
                Lihat Jenjang
              </button>
              <button
                type="button"
                onClick={() => onNavigate('daftar')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 cursor-pointer"
              >
                Daftar Sekarang
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
