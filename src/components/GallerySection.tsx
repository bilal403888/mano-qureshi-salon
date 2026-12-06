import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/salon';
import { SalonImage } from './SalonImage';

const GALLERY_CATEGORIES: { label: string; value: GalleryCategory }[] = [
  { label: 'All', value: 'All' },
  { label: 'Salon & Spa', value: 'Salon & Spa' },
  { label: 'Makeup', value: 'Makeup' },
  { label: 'Hair & Nails', value: 'Hair & Nails' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          setSelectedItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          setSelectedItem(visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, visibleItems]);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!selectedItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === selectedItem.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % visibleItems.length
        : (idx - 1 + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[nextIdx]);
  };

  return (
    <section id="gallery" className="border-b border-[#EDE2DC] bg-[#FBF8F5] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#B88E52] uppercase">
              Beauty Gallery
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-semibold text-[#2D1F1A] [text-wrap:balance]">
              Service Aesthetics &amp; Visual Inspiration
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#59443C]">
              Representative beauty photography showcasing the soft, luminous finishes, hair
              styling, and spa calm offered across our service menu.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E5D5CE] bg-[#F7EFEA] p-1 self-start md:self-auto"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = filter === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat.value)}
                  className={`min-h-[38px] cursor-pointer rounded-xl px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#2D1F1A] text-[#FBF8F5]'
                      : 'text-[#59443C] hover:bg-white/70 hover:text-[#2D1F1A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#E6D5CE] bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View larger image: ${item.title}`}
                className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F4E4DF] text-left"
              >
                <SalonImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#2D1F1A]/75 text-[#FBF8F5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="p-5">
                <p className="text-xs font-medium text-[#B88E52]">{item.category}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2D1F1A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#59443C]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1F1A]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E6D5CE]/30 bg-[#FBF8F5] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#2D1F1A]/80 text-[#FBF8F5] transition-colors hover:bg-[#2D1F1A]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#F4E4DF]">
              <SalonImage
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-xs font-medium text-[#B88E52]">{selectedItem.category}</p>
                <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#2D1F1A]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#59443C]">{selectedItem.caption}</p>
              </div>

              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateLightbox('prev')}
                    aria-label="Previous image"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DFCFC7] bg-white text-[#2D1F1A] transition-colors hover:bg-[#F4E4DF]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox('next')}
                    aria-label="Next image"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DFCFC7] bg-white text-[#2D1F1A] transition-colors hover:bg-[#F4E4DF]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
