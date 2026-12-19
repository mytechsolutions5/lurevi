'use client';

import React, { useState, useMemo, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/src/compat/router';
import OptimizedImage from './OptimizedImage';
import { generateProductUrl } from '../utils/slugUtils';

export interface FramedSlideItem {
  id: string;
  title: string;
  image: string;
  link?: string;
}

export interface FramedSliderConfig {
  enabled?: boolean;
  items?: FramedSlideItem[];
}

interface FramedPerspectiveSliderProps {
  products?: any[];
  slides?: any[];
  config?: FramedSliderConfig;
  className?: string;
}

const FALLBACK_ARTWORKS: FramedSlideItem[] = [
  {
    id: 'fallback-1',
    title: 'Twilight Stadium',
    image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/browse',
  },
  {
    id: 'fallback-2',
    title: 'Coastal Cove',
    image: 'https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/browse',
  },
  {
    id: 'fallback-3',
    title: 'Minimal Arch',
    image: 'https://images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/browse',
  },
  {
    id: 'fallback-4',
    title: 'Dusk Skyline',
    image: 'https://images.pexels.com/photos/1585325/pexels-photo-1585325.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/browse',
  },
  {
    id: 'fallback-5',
    title: 'Botanical Study',
    image: 'https://images.pexels.com/photos/1070527/pexels-photo-1070527.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/browse',
  },
];

function normalizeOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const FramedPerspectiveSlider: React.FC<FramedPerspectiveSliderProps> = ({
  products = [],
  slides = [],
  config,
  className = '',
}) => {
  if (config?.enabled === false) {
    return null;
  }

  const items = useMemo<FramedSlideItem[]>(() => {
    const customItems: FramedSlideItem[] = (config?.items || [])
      .filter((item) => item?.image)
      .map((item, idx) => ({
        id: String(item.id || `custom-${idx}`),
        title: item.title || 'Artwork',
        image: item.image,
        link: item.link || '/browse',
      }));

    if (customItems.length >= 1) {
      if (customItems.length >= 5) return customItems;
      const padded = [...customItems];
      for (const fb of FALLBACK_ARTWORKS) {
        if (padded.length >= 5) break;
        padded.push(fb);
      }
      return padded;
    }

    const productItems: FramedSlideItem[] = (products || [])
      .filter((p: any) => p?.main_image || (Array.isArray(p?.images) && p.images[0]))
      .slice(0, 10)
      .map((p: any) => ({
        id: String(p.id),
        title: p.title || 'Artwork',
        image: p.main_image || p.images[0],
        link: generateProductUrl(
          p.category || (Array.isArray(p.categories) ? p.categories[0] : '') || 'all',
          p.title
        ),
      }));

    if (productItems.length >= 5) return productItems;

    const slideItems: FramedSlideItem[] = (slides || [])
      .filter((s: any) => (Array.isArray(s?.images) && s.images[0]) || s?.image)
      .map((s: any, idx: number) => ({
        id: String(s.id || `slide-${idx}`),
        title: s.title || 'Artwork',
        image: (Array.isArray(s?.images) && s.images[0]) || s.image,
        link: s.link || '/browse',
      }));

    const combined = [...productItems, ...slideItems];
    if (combined.length >= 5) return combined;

    // Pad with fallback artworks so the 5-card perspective fan always looks balanced
    const padded = [...combined];
    for (const fb of FALLBACK_ARTWORKS) {
      if (padded.length >= 5) break;
      padded.push(fb);
    }
    return padded;
  }, [config, products, slides]);

  const [activeIndex, setActiveIndex] = useState(Math.min(2, Math.floor(items.length / 2)));
  const pointerStartX = useRef<number | null>(null);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) prev();
      else next();
    }
  };

  const getCardStyle = (offset: number): React.CSSProperties => {
    const abs = Math.abs(offset);
    if (abs > 2) {
      return {
        opacity: 0,
        pointerEvents: 'none',
        transform: `translateX(${offset < 0 ? '-140%' : '140%'}) translateY(-50%) scale(0.7)`,
        zIndex: 0,
      };
    }

    if (offset === 0) {
      return {
        transform: 'translateX(0%) translateY(-50%) translateZ(40px) rotateY(0deg) scale(1)',
        zIndex: 30,
        opacity: 1,
      };
    }

    if (offset === -1) {
      return {
        transform: 'translateX(-88%) translateY(-50%) translateZ(0px) rotateY(10deg) scale(0.92)',
        zIndex: 20,
        opacity: 1,
      };
    }

    if (offset === 1) {
      return {
        transform: 'translateX(88%) translateY(-50%) translateZ(0px) rotateY(-10deg) scale(0.92)',
        zIndex: 20,
        opacity: 1,
      };
    }

    if (offset === -2) {
      return {
        transform: 'translateX(-176%) translateY(-50%) translateZ(-40px) rotateY(18deg) scale(0.86)',
        zIndex: 10,
        opacity: 1,
      };
    }

    // offset === 2
    return {
      transform: 'translateX(176%) translateY(-50%) translateZ(-40px) rotateY(-18deg) scale(0.86)',
      zIndex: 10,
      opacity: 1,
    };
  };

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#FAF8F4] py-10 sm:py-14 lg:py-16 select-none ${className}`}
      aria-label="Featured framed prints"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* 3D Perspective Stage */}
        <div
          className="relative flex items-center justify-center h-[320px] sm:h-[400px] lg:h-[460px]"
          style={{ perspective: '1400px' }}
        >
          {items.map((item, idx) => {
            const offset = normalizeOffset(idx, activeIndex, items.length);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const style = getCardStyle(offset);

            const frameContent = (
              <div className="bg-white p-2.5 sm:p-3.5 lg:p-4 shadow-[0_14px_38px_rgba(0,0,0,0.10)] border border-black/[0.04] transition-shadow duration-500 hover:shadow-[0_18px_46px_rgba(0,0,0,0.14)]">
                <div className="relative aspect-[3/4] w-[200px] sm:w-[245px] lg:w-[285px] overflow-hidden bg-[#F2EFE9]">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                    width={600}
                    priority={abs <= 1}
                  />
                </div>
              </div>
            );

            return (
              <div
                key={item.id}
                style={style}
                className={`absolute top-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  abs === 2 ? 'hidden md:block' : ''
                }`}
              >
                {isCenter && item.link ? (
                  <Link
                    to={item.link}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded-sm"
                    draggable={false}
                  >
                    {frameContent}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded-sm"
                    aria-label={`View ${item.title}`}
                  >
                    {frameContent}
                  </button>
                )}
              </div>
            );
          })}

          {/* Left Arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous artwork"
            className="absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-black/[0.06] flex items-center justify-center transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95"
          >
            <ChevronLeft size={18} strokeWidth={2} />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={next}
            aria-label="Next artwork"
            className="absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-black/[0.06] flex items-center justify-center transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95"
          >
            <ChevronRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FramedPerspectiveSlider;
