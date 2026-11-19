import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { JenjangType, PageRoute, SiteSettings } from '../types/ppdb';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, jenjang?: JenjangType) => void;
  settings: SiteSettings;
}

export function Header({ currentRoute, onNavigate, settings }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'profil' | 'jenjang' | 'ppdb' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const go = (route: PageRoute, jenjang?: JenjangType) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(route, jenjang);
  };

  const isProfilActive =
    currentRoute === 'profil' || currentRoute === 'visi-misi' || currentRoute === 'keunggulan';
  const isJenjangActive =
    currentRoute === 'jenjang' ||
    currentRoute === 'jenjang-tkq' ||
    currentRoute === 'jenjang-sdit' ||
    currentRoute === 'jenjang-mdtu';
  const isPpdbActive =
    currentRoute === 'alur-persyaratan' ||
    currentRoute === 'cek-status' ||
    currentRoute === 'galeri' ||
    currentRoute === 'kontak';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => go('beranda')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-600 rounded-lg"
        >
          <BrandLogo
            logoDataUrl={settings.logoDataUrl}
            institutionName={settings.institutionName}
            sizeClass="w-9 h-9"
          />
          <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            {settings.institutionName}
          </span>
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          ref={navRef}
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => go('beranda')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentRoute === 'beranda'
                ? 'text-teal-700 font-semibold'
                : 'hover:text-slate-900'
            }`}
          >
            Beranda
          </button>

          {/* Dropdown Profil */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'profil' ? null : 'profil')}
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isProfilActive ? 'text-teal-700 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Profil
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openMenu === 'profil' && (
              <div className="absolute left-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => go('profil')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Profil Lembaga
                </button>
                <button
                  type="button"
                  onClick={() => go('visi-misi')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Visi dan Misi
                </button>
                <button
                  type="button"
                  onClick={() => go('keunggulan')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Keunggulan
                </button>
              </div>
            )}
          </div>

          {/* Dropdown Jenjang */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'jenjang' ? null : 'jenjang')}
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isJenjangActive ? 'text-teal-700 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Jenjang
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openMenu === 'jenjang' && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => go('jenjang')}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer border-b border-slate-100"
                >
                  Semua Jenjang Pendidikan
                </button>
                <button
                  type="button"
                  onClick={() => go('jenjang-tkq')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  TKQ · Taman Kanak-Kanak Al-Qur'an
                </button>
                <button
                  type="button"
                  onClick={() => go('jenjang-sdit')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  SDIT · Sekolah Dasar Islam Terpadu
                </button>
                <button
                  type="button"
                  onClick={() => go('jenjang-mdtu')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  MDTU · Madrasah Diniyah Takmiliyah Ula
                </button>
              </div>
            )}
          </div>

          {/* Dropdown Info PPDB */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'ppdb' ? null : 'ppdb')}
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isPpdbActive ? 'text-teal-700 font-semibold' : 'hover:text-slate-900'
              }`}
            >
              Informasi
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openMenu === 'ppdb' && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => go('alur-persyaratan')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Alur & Persyaratan
                </button>
                <button
                  type="button"
                  onClick={() => go('cek-status')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Cek Status Pendaftaran
                </button>
                <button
                  type="button"
                  onClick={() => go('galeri')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Galeri Kegiatan
                </button>
                <button
                  type="button"
                  onClick={() => go('kontak')}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
                >
                  Kontak & Lokasi
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('admin')}
            className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentRoute === 'admin'
                ? 'text-teal-700 font-semibold'
                : 'hover:text-slate-900'
            }`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: Primary Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => go('daftar')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            Daftar Sekarang
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu navigasi'}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 gap-1 text-sm">
            <button
              type="button"
              onClick={() => go('beranda')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-slate-800 hover:bg-teal-50"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => go('profil')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-slate-800 hover:bg-teal-50"
            >
              Profil Lembaga
            </button>
            <button
              type="button"
              onClick={() => go('visi-misi')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-slate-800 hover:bg-teal-50"
            >
              Visi dan Misi
            </button>
            <button
              type="button"
              onClick={() => go('keunggulan')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-medium text-slate-800 hover:bg-teal-50"
            >
              Keunggulan Lembaga
            </button>

            <div className="pt-2 pb-1 px-3 text-xs font-semibold text-teal-700">
              Jenjang Pendidikan
            </div>
            <button
              type="button"
              onClick={() => go('jenjang')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              Ringkasan 3 Jenjang
            </button>
            <button
              type="button"
              onClick={() => go('jenjang-tkq')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              TKQ (Taman Kanak-Kanak Al-Qur'an)
            </button>
            <button
              type="button"
              onClick={() => go('jenjang-sdit')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              SDIT (Sekolah Dasar Islam Terpadu)
            </button>
            <button
              type="button"
              onClick={() => go('jenjang-mdtu')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              MDTU (Madrasah Diniyah Takmiliyah Ula)
            </button>

            <div className="pt-2 pb-1 px-3 text-xs font-semibold text-teal-700">
              Pendaftaran & Informasi
            </div>
            <button
              type="button"
              onClick={() => go('alur-persyaratan')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              Alur & Persyaratan Pendaftaran
            </button>
            <button
              type="button"
              onClick={() => go('daftar')}
              className="w-full text-left px-3 py-2.5 rounded-lg font-semibold text-teal-700 hover:bg-teal-50"
            >
              Formulir Pendaftaran Online
            </button>
            <button
              type="button"
              onClick={() => go('cek-status')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              Cek Status Pendaftaran
            </button>
            <button
              type="button"
              onClick={() => go('galeri')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              Galeri Kegiatan
            </button>
            <button
              type="button"
              onClick={() => go('kontak')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50"
            >
              Kontak & Lokasi
            </button>
            <button
              type="button"
              onClick={() => go('admin')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-700 hover:bg-teal-50 border-t border-slate-100 mt-1 pt-3"
            >
              Dashboard Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
