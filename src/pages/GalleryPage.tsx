import { useState } from 'react';
import { X } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import type { GalleryCategory, GalleryItem, SiteSettings } from '../types/ppdb';

interface GalleryPageProps {
  settings: SiteSettings;
  gallery: GalleryItem[];
}

const CATEGORIES: ('Semua' | GalleryCategory)[] = [
  'Semua',
  'Pembelajaran',
  'Mengaji',
  'Keagamaan',
  'Ekstrakurikuler',
  'Kegiatan Santri',
  'Wisuda & Apresiasi',
  'Fasilitas',
];

export function GalleryPage({ settings, gallery }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | GalleryCategory>('Semua');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === 'Semua'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white">
      <section className="bg-slate-50/70 border-b border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-700 tracking-wide mb-2">
            Dokumentasi · {settings.institutionName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Galeri Kegiatan Pendidikan
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed mb-8">
            Potret kegiatan belajar Al-Qur’an, ibadah, ekstrakurikuler, wisuda tahfidz, serta fasilitas pendidikan di bawah naungan {settings.foundationName}.
          </p>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-slate-200 rounded-2xl bg-slate-50/50">
              <p className="text-sm text-slate-600">
                Belum ada dokumentasi pada kategori <strong>{selectedCategory}</strong>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  className="group rounded-xl border border-slate-200 bg-white overflow-hidden cursor-pointer hover:border-teal-500/80 transition-colors"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <div className="text-xs font-medium text-teal-700">
                      {item.category}
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <SmartImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                fallbackTitle={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup foto"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs font-semibold text-teal-700 mb-1">
                {lightboxItem.category}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
