import { Mail, MapPin, Phone } from 'lucide-react';
import { buildWhatsappUrl } from '../services/ppdbService';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
  settings: SiteSettings;
}

export function Footer({ onNavigate, settings }: FooterProps) {
  const waHref = buildWhatsappUrl(
    settings.whatsappNumber,
    `Assalamu'alaikum Panitia PPDB ${settings.institutionName}, saya ingin bertanya informasi pendaftaran TA ${settings.academicYear}.`
  );

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1: Identitas Lembaga */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo
                logoDataUrl={settings.logoDataUrl}
                institutionName={settings.institutionName}
                sizeClass="w-10 h-10"
              />
              <div>
                <div className="text-base font-bold text-white leading-tight">
                  {settings.institutionName}
                </div>
                <div className="text-xs text-amber-400 font-medium mt-0.5">
                  {settings.foundationName}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Rumah Qur'an Temi di Kedokan Bunder, Indramayu adalah pusat pendidikan Qur'ani terpadu untuk jenjang TKQ, SDIT, dan MDTU yang memadukan pembelajaran Al-Qur'an Metode Ummi, akademik bermutu, dan pembentukan akhlak mulia.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  Instagram
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  Facebook
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  YouTube
                </a>
              )}
            </div>
          </div>

          {/* Kolom 2: Menu Navigasi */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigasi Website</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profil')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Profil Lembaga
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('visi-misi')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Visi dan Misi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('keunggulan')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Keunggulan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('alur-persyaratan')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Alur & Persyaratan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('galeri')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Galeri Kegiatan
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Jenjang & PPDB */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Jenjang Pendidikan</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('jenjang-tkq')}
                  className="hover:text-teal-400 transition-colors cursor-pointer text-left"
                >
                  TKQ · Taman Kanak-Kanak Al-Qur'an
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('jenjang-sdit')}
                  className="hover:text-teal-400 transition-colors cursor-pointer text-left"
                >
                  SDIT · Sekolah Dasar Islam Terpadu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('jenjang-mdtu')}
                  className="hover:text-teal-400 transition-colors cursor-pointer text-left"
                >
                  MDTU · Madrasah Diniyah Takmiliyah Ula
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('daftar')}
                  className="text-amber-400 hover:text-amber-300 font-medium transition-colors cursor-pointer"
                >
                  Formulir Pendaftaran TA {settings.academicYear}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cek-status')}
                  className="hover:text-teal-400 transition-colors cursor-pointer"
                >
                  Cek Status Pendaftaran
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak Lembaga */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Kontak & Lokasi</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: +{settings.whatsappNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300 hover:text-teal-200 underline underline-offset-4"
              >
                Lihat Lokasi di Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; 2027 {settings.institutionName} — {settings.foundationName}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Hubungi Panitia
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Portal Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
