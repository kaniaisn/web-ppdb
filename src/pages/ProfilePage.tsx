import { ArrowRight, BookOpen, Building2, HeartHandshake, Target } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import type { GalleryItem, JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface ProfilePageProps {
  settings: SiteSettings;
  gallery: GalleryItem[];
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

export function ProfilePage({ settings, gallery, onNavigate }: ProfilePageProps) {
  const docs = gallery.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            {settings.foundationName} · Profil Lembaga
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight max-w-3xl mb-4" style={{ textWrap: 'balance' }}>
            Mengenal Lebih Dekat {settings.institutionName}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Lembaga pendidikan Islam terpadu di bawah naungan {settings.foundationName} yang berkomitmen mencetak generasi Qur'ani melalui jenjang TKQ, SDIT, dan MDTU.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Sejarah & Yayasan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Sejarah Singkat {settings.institutionName}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {settings.profileHistory}
              </p>
            </div>

            <div className="p-8 rounded-xl border border-slate-200 bg-white space-y-4">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Profil {settings.foundationName}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {settings.profileFoundation}
              </p>
            </div>
          </div>

          {/* Identitas, Tujuan, Budaya */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
              <h3 className="text-lg font-bold text-slate-900">Identitas Lembaga</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {settings.profileIdentity}
              </p>
            </div>

            <div className="p-7 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-2 text-teal-700">
                <Target className="w-4 h-4" />
                <h3 className="text-lg font-bold text-slate-900">Tujuan Pendirian</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {settings.profileGoals}
              </p>
            </div>

            <div className="p-7 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700">
                <HeartHandshake className="w-4 h-4" />
                <h3 className="text-lg font-bold text-slate-900">Budaya & Lingkungan</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {settings.profileCulture}
              </p>
            </div>
          </div>

          {/* Dokumentasi Kegiatan */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Dokumentasi Kegiatan</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Potret suasana belajar Al-Qur'an, pembiasaan ibadah, dan kebersamaan santri.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap cursor-pointer"
              >
                Buka Galeri Lengkap
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {docs.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 overflow-hidden bg-white"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-medium text-teal-700 mb-1">
                      {item.category}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('visi-misi')}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
            >
              Baca Visi & Misi Lembaga
            </button>
            <button
              type="button"
              onClick={() => onNavigate('daftar')}
              className="px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
            >
              Daftar PPDB TA {settings.academicYear}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
