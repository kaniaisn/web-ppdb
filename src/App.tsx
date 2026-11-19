import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { DEFAULT_GALLERY_ITEMS, DEFAULT_SITE_SETTINGS } from './data/defaultContent';
import { AdminPage } from './pages/AdminPage';
import { AdvantagesPage } from './pages/AdvantagesPage';
import { CheckStatusPage } from './pages/CheckStatusPage';
import { ContactPage } from './pages/ContactPage';
import { FlowRequirementsPage } from './pages/FlowRequirementsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { JenjangPage } from './pages/JenjangPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { VisionMissionPage } from './pages/VisionMissionPage';
import {
  buildWhatsappUrl,
  subscribeGalleryItems,
  subscribeSiteSettings,
} from './services/ppdbService';
import type { GalleryItem, JenjangType, PageRoute, SiteSettings } from './types/ppdb';

const VALID_ROUTES: PageRoute[] = [
  'beranda',
  'profil',
  'visi-misi',
  'jenjang',
  'jenjang-tkq',
  'jenjang-sdit',
  'jenjang-mdtu',
  'keunggulan',
  'alur-persyaratan',
  'daftar',
  'cek-status',
  'galeri',
  'kontak',
  'admin',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'beranda';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [selectedJenjangForRegister, setSelectedJenjangForRegister] = useState<
    JenjangType | undefined
  >(undefined);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const unsubSettings = subscribeSiteSettings(setSettings);
    const unsubGallery = subscribeGalleryItems(setGallery);

    const onHashChange = () => {
      setRoute(getInitialRoute());
    };
    const onMapsQuota = () => {
      setMapsQuotaExceeded(true);
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('gmp-quota-exceeded', onMapsQuota);

    return () => {
      unsubSettings();
      unsubGallery();
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('gmp-quota-exceeded', onMapsQuota);
    };
  }, []);

  const navigate = (nextRoute: PageRoute, jenjang?: JenjangType) => {
    if (jenjang) {
      setSelectedJenjangForRegister(jenjang);
    }
    setRoute(nextRoute);
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = nextRoute;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Assalamu'alaikum Panitia PPDB ${settings.institutionName} (${settings.foundationName}), saya ingin menanyakan informasi pendaftaran TA ${settings.academicYear}.`
  );

  const renderPage = () => {
    switch (route) {
      case 'beranda':
        return <HomePage settings={settings} gallery={gallery} onNavigate={navigate} />;
      case 'profil':
        return <ProfilePage settings={settings} gallery={gallery} onNavigate={navigate} />;
      case 'visi-misi':
        return <VisionMissionPage settings={settings} onNavigate={navigate} />;
      case 'jenjang':
        return <JenjangPage settings={settings} selectedJenjang={null} onNavigate={navigate} />;
      case 'jenjang-tkq':
        return <JenjangPage settings={settings} selectedJenjang="TKQ" onNavigate={navigate} />;
      case 'jenjang-sdit':
        return <JenjangPage settings={settings} selectedJenjang="SDIT" onNavigate={navigate} />;
      case 'jenjang-mdtu':
        return <JenjangPage settings={settings} selectedJenjang="MDTU" onNavigate={navigate} />;
      case 'keunggulan':
        return <AdvantagesPage settings={settings} onNavigate={navigate} />;
      case 'alur-persyaratan':
        return <FlowRequirementsPage settings={settings} onNavigate={navigate} />;
      case 'daftar':
        return (
          <RegisterPage
            settings={settings}
            initialJenjang={selectedJenjangForRegister}
            onNavigate={navigate}
          />
        );
      case 'cek-status':
        return <CheckStatusPage settings={settings} onNavigate={navigate} />;
      case 'galeri':
        return <GalleryPage settings={settings} gallery={gallery} />;
      case 'kontak':
        return <ContactPage settings={settings} />;
      case 'admin':
        return <AdminPage settings={settings} gallery={gallery} />;
      default:
        return <HomePage settings={settings} gallery={gallery} onNavigate={navigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm no-print">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Header currentRoute={route} onNavigate={navigate} settings={settings} />

        <main className="flex-1">{renderPage()}</main>

        <Footer onNavigate={navigate} settings={settings} />

        {/* Discreet WhatsApp Panitia Quick Button */}
        {route !== 'admin' && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi Panitia PPDB via WhatsApp"
            className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-lg hover:bg-emerald-800 transition-colors no-print"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp Panitia</span>
          </a>
        )}
      </div>
    </ErrorBoundary>
  );
}
