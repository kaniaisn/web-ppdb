import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsappUrl } from '../services/ppdbService';
import type { SiteSettings } from '../types/ppdb';

interface ContactPageProps {
  settings: SiteSettings;
}

function InstitutionLocationMarker({ settings }: { settings: SiteSettings }) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const position = { lat: settings.mapLat, lng: settings.mapLng };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={settings.institutionName}
      >
        <Pin background="#0D9488" borderColor="#0F766E" glyphColor="#FBBF24" />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900">
            <div className="text-xs font-bold text-teal-800">{settings.institutionName}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{settings.foundationName}</div>
            <div className="text-[11px] text-slate-700 mt-1">{settings.address}</div>
            <a
              href={settings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-1.5 text-[11px] font-semibold text-teal-700 underline"
            >
              Buka Rute di Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ContactPage({ settings }: ContactPageProps) {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const waUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    `Assalamu'alaikum Panitia PPDB ${settings.institutionName} (${settings.foundationName}), saya ingin menanyakan informasi pendaftaran dan lokasi lembaga.`
  );

  return (
    <div className="bg-white">
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            Hubungi Kami · {settings.foundationName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Kontak & Lokasi {settings.institutionName}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Panitia PPDB siap melayani konsultasi program TKQ, SDIT, dan MDTU serta jadwal kunjungan silaturahmi ke lokasi lembaga.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 p-8 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-semibold text-amber-700 tracking-wide">
                  {settings.foundationName}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  {settings.institutionName}
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Alamat Lembaga</div>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">WhatsApp Panitia PPDB</div>
                    <p className="text-slate-600 mt-0.5 tabular-nums">+{settings.whatsappNumber}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Email Resmi</div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-teal-700 hover:underline mt-0.5 inline-block break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Media Sosial */}
              <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-500 mb-2.5">
                  Media Sosial Resmi
                </div>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  {settings.instagramUrl && (
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.facebookUrl && (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {settings.youtubeUrl && (
                    <a
                      href={settings.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Chat WhatsApp Panitia
              </a>
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                Google Maps
              </a>
            </div>
          </div>

          {/* Interactive Google Maps */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 flex flex-col">
            <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Peta Lokasi {settings.institutionName}
                </h3>
                <p className="text-xs text-slate-500">Sentolo, Kulon Progo, Daerah Istimewa Yogyakarta</p>
              </div>
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
              >
                Buka Aplikasi Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="h-[380px] lg:flex-1 lg:min-h-[400px] w-full relative">
              {mapsApiKey ? (
                <APIProvider apiKey={mapsApiKey} libraries={['marker']} language="id" region="ID">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={{ lat: settings.mapLat, lng: settings.mapLng }}
                    defaultZoom={15}
                    gestureHandling="greedy"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <InstitutionLocationMarker settings={settings} />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-teal-50 to-slate-100">
                  <MapPin className="w-10 h-10 text-teal-600 mb-3" />
                  <h4 className="text-base font-bold text-slate-900 mb-1">
                    {settings.institutionName} — {settings.foundationName}
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mb-5">{settings.address}</p>
                  <a
                    href={settings.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Buka Lokasi di Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
