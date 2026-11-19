import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { AdvantageIcon } from '../components/AdvantageIcon';
import { BrandLogo } from '../components/BrandLogo';
import { SmartImage } from '../components/SmartImage';
import { buildWhatsappUrl } from '../services/ppdbService';
import type { GalleryItem, JenjangType, PageRoute, SiteSettings } from '../types/ppdb';

interface HomePageProps {
  settings: SiteSettings;
  gallery: GalleryItem[];
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
}

export function HomePage({ settings, gallery, onNavigate }: HomePageProps) {
  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Assalamu'alaikum Panitia PPDB ${settings.institutionName} (${settings.foundationName}), saya ingin menanyakan informasi pendaftaran peserta didik baru TA ${settings.academicYear}.`
  );

  const previewGallery = gallery.slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 mb-5">
                <BrandLogo
                  logoDataUrl={settings.logoDataUrl}
                  institutionName={settings.institutionName}
                  sizeClass="w-11 h-11"
                />
                <div className="text-xs sm:text-sm font-semibold text-teal-800 tracking-wide">
                  <span>{settings.foundationName}</span>
                  <span className="mx-2 text-amber-600" aria-hidden="true">·</span>
                  <span className="text-amber-700">PPDB TA {settings.academicYear}</span>
                </div>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight leading-[1.16] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {settings.heroTitle}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-8">
                {settings.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('daftar')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('jenjang')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Lihat Program Pendidikan
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span className="font-medium text-slate-800">Penerimaan Terbuka:</span>
                <span>TKQ (Usia 4–6 Thn)</span>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span>SDIT (Kelas 1–6)</span>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span>MDTU (Usia SD)</span>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col"
            >
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SmartImage
                  src={settings.bannerImageUrl}
                  alt={`Kegiatan Belajar Al-Qur'an di ${settings.institutionName}`}
                  fallbackTitle={settings.institutionName}
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6">
                  <p className="text-xs font-semibold text-amber-300 tracking-wide">
                    Tahun Ajaran {settings.academicYear}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white mt-1">
                    {settings.institutionName} · {settings.foundationName}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TIGA JENJANG PENDIDIKAN */}
      <section className="bg-slate-50/70 py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
                Program Pendidikan Terpadu
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Tiga Jenjang Pendidikan {settings.institutionName}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('alur-persyaratan')}
              className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lihat Alur & Persyaratan PPDB
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {settings.jenjangPrograms.map((program) => {
              const routeMap: Record<JenjangType, PageRoute> = {
                TKQ: 'jenjang-tkq',
                SDIT: 'jenjang-sdit',
                MDTU: 'jenjang-mdtu',
              };
              return (
                <article
                  key={program.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-teal-500/70 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <SmartImage
                      src={program.imageUrl}
                      alt={`${program.shortName} - ${program.fullName}`}
                      fallbackTitle={program.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-medium text-slate-500 mb-1.5">
                      <span>{program.shortName}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{program.ageOrTarget}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {program.fullName}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                      {program.tagline}
                    </p>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate(routeMap[program.id])}
                        className="text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap cursor-pointer"
                      >
                        Detail Program
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('daftar', program.id)}
                        className="px-3.5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Daftar {program.shortName}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. KEUNGGULAN LEMBAGA */}
      <section className="bg-white py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-amber-700 tracking-wide mb-2">
              Keunggulan Pendidikan
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Mengapa Mempercayakan Pendidikan Putra-Putri Anda di {settings.institutionName}?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap jenjang dirancang dengan pembinaan Al-Qur’an yang terstandar, lingkungan yang menjaga adab, serta pendampingan guru yang tulus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings.advantages.map((adv, idx) => (
              <div
                key={adv.id}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                    <AdvantageIcon iconKey={adv.iconKey} />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                  {adv.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('keunggulan')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
            >
              Pelajari Seluruh Keunggulan Lembaga
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. GALERI KEGIATAN */}
      <section className="bg-slate-50/70 py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
                Dokumentasi Santri
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Galeri Kegiatan Pendidikan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('galeri')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap cursor-pointer"
            >
              Lihat Semua Foto
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate('galeri')}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer hover:border-teal-500/70 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-teal-700 font-medium mb-1">
                    {item.category}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA PENDAFTARAN, CEK STATUS & KONTAK */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-teal-900 text-white p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-amber-300 tracking-wide">
                PPDB Tahun Ajaran {settings.academicYear} · {settings.foundationName}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug" style={{ textWrap: 'balance' }}>
                Siap Daftarkan Putra-Putri Anda di {settings.institutionName}?
              </h2>
              <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed max-w-xl">
                Pendaftaran dapat dilakukan secara online melalui HP maupun komputer dengan mengunggah dokumen persyaratan. Panitia kami siap membantu apabila ada kendala.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('daftar')}
                  className="px-6 py-3 rounded-lg bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Isi Formulir PPDB
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('cek-status')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-teal-600 text-white text-sm font-semibold hover:bg-teal-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  Cek Status Pendaftaran
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-teal-950/60 border border-teal-700/60 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white">
                Informasi & Layanan Panitia PPDB
              </h3>
              <ul className="space-y-3 text-sm text-teal-100">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>Pendaftaran mudah, verifikasi transparan, dan bukti daftar langsung terbit.</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Hubungi Panitia (WhatsApp)
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="px-4 py-2.5 rounded-lg border border-teal-600 text-teal-100 hover:bg-teal-800 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Peta & Kontak Lengkap
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
