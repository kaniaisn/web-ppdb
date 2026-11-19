import { ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface VisionMissionPageProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

export function VisionMissionPage({ settings, onNavigate }: VisionMissionPageProps) {
  return (
    <div className="bg-white">
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            {settings.institutionName} · {settings.foundationName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Visi, Misi, dan Nilai Pendidikan
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Arah perjuangan pendidikan kami dalam mendampingi pertumbuhan iman, ilmu, dan adab generasi muda Muslim.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Visi Card */}
          <div className="rounded-2xl bg-teal-900 text-white p-8 sm:p-12 border border-teal-800">
            <div className="flex items-center gap-2.5 text-amber-300 text-xs font-semibold tracking-wide mb-4">
              <Compass className="w-4 h-4" />
              <span>Visi {settings.institutionName}</span>
            </div>
            <blockquote
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-white max-w-4xl"
              style={{ textWrap: 'balance' }}
            >
              “{settings.vision}”
            </blockquote>
          </div>

          {/* Misi & Tujuan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-8 rounded-xl border border-slate-200 bg-white">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Misi Pendidikan
              </h2>
              <ol className="space-y-4">
                {settings.missions.map((mission, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-md w-7 h-7 flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {mission}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 p-8 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Tujuan Pendidikan
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {settings.profileGoals}
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Membaca Al-Qur'an tartil dan mencintai hafalan Al-Qur'an.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Terbiasa shalat tepat waktu, berdoa, dan berbakti kepada orang tua.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Siap melanjutkan pendidikan ke jenjang berikutnya dengan bekal ilmu dan adab.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => onNavigate('jenjang')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
                >
                  Lihat Kurikulum Tiap Jenjang
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Nilai-Nilai Utama */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Nilai-Nilai Utama Lembaga
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {settings.values.map((val, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl border border-slate-200 bg-white space-y-2.5"
                >
                  <div className="font-mono text-xs text-amber-700 font-semibold tabular-nums">
                    Nilai 0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
