'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Link } from '@/src/compat/router';
import OptimizedImage from './OptimizedImage';
import { generateProductUrl } from '../utils/slugUtils';

export interface CurvedStripItem {
  id: string;
  title?: string;
  image: string;
  link?: string;
}

export interface CurvedStripConfig {
  enabled?: boolean;
  items?: CurvedStripItem[];
}

interface CurvedStripGalleryProps {
  products?: any[];
  slides?: any[];
  config?: CurvedStripConfig;
  className?: string;
}

const FALLBACK_IMAGES: CurvedStripItem[] = [
  {
    id: 'curved-1',
    title: 'Editorial 1',
    image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/browse',
  },
  {
    id: 'curved-2',
    title: 'Editorial 2',
    image: 'https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/browse',
  },
  {
    id: 'curved-3',
    title: 'Editorial 3',
    image: 'https://images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/browse',
  },
  {
    id: 'curved-4',
    title: 'Editorial 4',
    image: 'https://images.pexels.com/photos/1585325/pexels-photo-1585325.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/browse',
  },
  {
    id: 'curved-5',
    title: 'Editorial 5',
    image: 'https://images.pexels.com/photos/1070527/pexels-photo-1070527.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/browse',
  },
];

function normalizeOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const CurvedStripGallery: React.FC<CurvedStripGalleryProps> = ({
  products = [],
  slides = [],
  config,
  className = '',
}) => {
  const items = useMemo<CurvedStripItem[]>(() => {
    const customItems: CurvedStripItem[] = (config?.items || [])
      .filter((item) => item?.image)
      .map((item, idx) => ({
        id: String(item.id || `curved-custom-${idx}`),
        title: item.title || 'Artwork',
        image: item.image,
        link: item.link || '/browse',
      }));

    if (customItems.length >= 1) {
      const padded = [...customItems];
      for (const fb of FALLBACK_IMAGES) {
        if (padded.length >= 5) break;
        padded.push(fb);
      }
      return padded;
    }

    const productItems: CurvedStripItem[] = (products || [])
      .filter((p: any) => p?.main_image || (Array.isArray(p?.images) && p.images[0]))
      .slice(0, 8)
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

    const slideItems: CurvedStripItem[] = (slides || [])
      .filter((s: any) => (Array.isArray(s?.images) && s.images[0]) || s?.image)
      .map((s: any, idx: number) => ({
        id: String(s.id || `curved-slide-${idx}`),
        title: s.title || 'Artwork',
        image: (Array.isArray(s?.images) && s.images[0]) || s.image,
        link: s.link || '/browse',
      }));

    const combined = [...productItems, ...slideItems];
    for (const fb of FALLBACK_IMAGES) {
      if (combined.length >= 5) break;
      combined.push(fb);
    }
    return combined;
  }, [config, products, slides]);

  const [activeIndex, setActiveIndex] = useState(Math.min(2, Math.floor(items.length / 2)));
  const pointerStartX = useRef<number | null>(null);

  if (config?.enabled === false) {
    return null;
  }

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) prev();
      else next();
    }
  };

  // Concave cylindrical arc matching the reference image
  const getCardStyle = (offset: number): React.CSSProperties => {
    const abs = Math.abs(offset);
    if (abs > 2) {
      return {
        opacity: 0,
        pointerEvents: 'none',
        transform: `translateX(${offset < 0 ? '-180%' : '180%'}) translateY(-50%) translateZ(180px) rotateY(${offset < 0 ? 48 : -48}deg)`,
        zIndex: 0,
      };
    }

    if (offset === 0) {
      return {
        transform: 'translateX(0%) translateY(-50%) translateZ(0px) rotateY(0deg) scale(1)',
        zIndex: 20,
        opacity: 1,
      };
    }

    if (offset === -1) {
      return {
        transform: 'translateX(-103%) translateY(-50%) translateZ(75px) rotateY(20deg) scale(1.03)',
        zIndex: 25,
        opacity: 1,
      };
    }

    if (offset === 1) {
      return {
        transform: 'translateX(103%) translateY(-50%) translateZ(75px) rotateY(-20deg) scale(1.03)',
        zIndex: 25,
        opacity: 1,
      };
    }

    if (offset === -2) {
      return {
        transform: 'translateX(-196%) translateY(-50%) translateZ(185px) rotateY(36deg) scale(1.08)',
        zIndex: 30,
        opacity: 1,
      };
    }

    // offset === 2
    return {
      transform: 'translateX(196%) translateY(-50%) translateZ(185px) rotateY(-36deg) scale(1.08)',
      zIndex: 30,
      opacity: 1,
    };
  };

  return (
    <section
      className={`relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 select-none ${className}`}
      aria-label="Curved image gallery"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div
        className="relative flex items-center justify-center w-full h-[260px] sm:h-[320px] lg:h-[380px]"
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
      >
        {items.map((item, idx) => {
          const offset = normalizeOffset(idx, activeIndex, items.length);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const style = getCardStyle(offset);

          const cardInner = (
            <div className="relative w-[220px] sm:w-[290px] lg:w-[340px] h-[220px] sm:h-[270px] lg:h-[310px] overflow-hidden bg-gray-100">
              <OptimizedImage
                src={item.image}
                alt={item.title || 'Gallery image'}
                className="w-full h-full object-cover"
                width={700}
                priority={abs <= 1}
              />
            </div>
          );

          return (
            <div
              key={item.id}
              style={style}
              className="absolute top-1/2 left-1/2 -ml-[110px] sm:-ml-[145px] lg:-ml-[170px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {isCenter && item.link ? (
                <Link to={item.link} className="block" draggable={false}>
                  {cardInner}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="block cursor-pointer focus:outline-none"
                  aria-label={`Focus ${item.title || 'image'}`}
                >
                  {cardInner}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CurvedStripGallery;
