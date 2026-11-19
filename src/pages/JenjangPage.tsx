import { ArrowRight, CalendarClock, CheckCircle2, Users } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface JenjangPageProps {
  settings: SiteSettings;
  selectedJenjang?: JenjangType | null;
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

export function JenjangPage({ settings, selectedJenjang, onNavigate }: JenjangPageProps) {
  const routeByJenjang: Record<JenjangType, PageRoute> = {
    TKQ: 'jenjang-tkq',
    SDIT: 'jenjang-sdit',
    MDTU: 'jenjang-mdtu',
  };

  const activeProgram = selectedJenjang
    ? settings.jenjangPrograms.find((p) => p.id === selectedJenjang) || settings.jenjangPrograms[0]
    : null;

  return (
    <div className="bg-white">
      {/* Header + Segmented Jenjang Switcher */}
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            {settings.institutionName} · {settings.foundationName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            {activeProgram
              ? `${activeProgram.shortName} · ${activeProgram.fullName}`
              : 'Jenjang Pendidikan Terpadu'}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed mb-8">
            {activeProgram
              ? activeProgram.tagline
              : 'Pilih jenjang pendidikan sesuai usia dan kebutuhan belajar putra-putri Anda: TKQ, SDIT, dan MDTU.'}
          </p>

          {/* Interactive Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => onNavigate('jenjang')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                !selectedJenjang
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Jenjang
            </button>
            {settings.jenjangPrograms.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => onNavigate(routeByJenjang[prog.id])}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedJenjang === prog.id
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {prog.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Mode: All 3 Jenjang */}
      {!activeProgram ? (
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {settings.jenjangPrograms.map((program, idx) => (
              <div
                key={program.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden bg-slate-100">
                    <SmartImage
                      src={program.imageUrl}
                      alt={program.fullName}
                      fallbackTitle={program.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-xs font-medium text-teal-700 mb-2">
                      <span>{program.shortName}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{program.ageOrTarget}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{program.scheduleSummary}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                      {program.fullName}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {program.profile}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {program.curriculumList.map((item, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('daftar', program.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                    >
                      Daftar {program.shortName} Sekarang
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(routeByJenjang[program.id])}
                      className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
                    >
                      Halaman Detail {program.shortName}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        /* Dedicated Detail View for TKQ / SDIT / MDTU */
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Hero Detail Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <SmartImage
                    src={activeProgram.imageUrl}
                    alt={`${activeProgram.shortName} - ${activeProgram.fullName}`}
                    fallbackTitle={activeProgram.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 p-8 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Profil Program {activeProgram.shortName}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                    {activeProgram.profile}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 mb-1">
                        <Users className="w-4 h-4" />
                        <span>Sasaran Usia</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {activeProgram.ageOrTarget}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 mb-1">
                        <CalendarClock className="w-4 h-4" />
                        <span>Jadwal Belajar</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {activeProgram.scheduleSummary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('daftar', activeProgram.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                  >
                    Daftar {activeProgram.shortName} Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('alur-persyaratan')}
                    className="px-5 py-3 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    Lihat Persyaratan {activeProgram.shortName}
                  </button>
                </div>
              </div>
            </div>

            {/* Program & Pilar Pembelajaran */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Fokus Pembinaan & Program Pembelajaran {activeProgram.shortName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeProgram.highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl border border-slate-200 bg-white space-y-2.5"
                  >
                    <div className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                      Program 0{idx + 1}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{hl.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {hl.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kurikulum & Materi */}
            <div className="p-8 rounded-2xl bg-slate-50/70 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Struktur Materi & Pembiasaan {activeProgram.shortName}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeProgram.curriculumList.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
