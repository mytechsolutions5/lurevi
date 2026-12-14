'use client';

import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    THREE?: any;
  }
}

const THREE_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

function loadThreeScript(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.THREE) return Promise.resolve(window.THREE);

  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${THREE_CDN_URL}"]`) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(window.THREE));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.src = THREE_CDN_URL;
    script.async = true;
    script.onload = () => resolve(window.THREE);
    script.onerror = () => reject(new Error('Failed to load Three.js'));
    document.head.appendChild(script);
  });
}

export interface Gallery3DArtwork {
  id: string;
  artist: string;
  title: string;
  year: string;
  type: string;
  medium: string;
  origin: string;
  wall: 'inner' | 'outer';
  angle: number;
  aspect: number;
  height: number;
  basePrice: number;
  remaining: number;
  theme?: string;
  imageFile?: string;
  imageUrl?: string;
  matchTokens?: string[];
  description: string;
}

export interface Gallery3DConfig {
  enabled?: boolean;
  artworks?: Gallery3DArtwork[];
}

interface CitrusSeasonGallery3DProps {
  galleryConfig?: Gallery3DConfig;
}

const CitrusSeasonGallery3D: React.FC<CitrusSeasonGallery3DProps> = ({ galleryConfig }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  if (galleryConfig?.enabled === false) {
    return null;
  }

  useEffect(() => {
    let disposed = false;
    let cleanupFn: (() => void) | null = null;

    loadThreeScript()
      .then((THREE) => {
        if (disposed || !THREE || !rootRef.current) return;

        // =======================================================================
        // 1. EXHIBITION CURATED DATA (Admin-configured or default Citrus Season)
        // =======================================================================
        const DEFAULT_ARTWORKS: Gallery3DArtwork[] = [
          {
            id: 'grapefruit-halves',
            artist: 'Juno Basset',
            title: 'Grapefruit Halves',
            year: '2024',
            type: 'PRINT',
            medium: 'Gouache & Colored Pencil on Arches',
            origin: 'Marseille, France',
            wall: 'inner',
            angle: 0.24,
            aspect: 0.78,
            height: 3.75,
            basePrice: 320,
            remaining: 9,
            theme: 'grapefruit',
            description:
              'Two freshly halved ruby grapefruits rest on a hand-glazed blue gingham dish, balancing crisp Mediterranean morning light with tactile gouache brushwork and airy cream negative space.',
          },
          {
            id: 'blood-orange-bowl',
            artist: 'Pim Halden',
            title: 'Blood Orange Bowl',
            year: '2024',
            type: 'PRINT',
            medium: 'Matte Gouache on Cold-Press Cotton',
            origin: 'Palermo, Italy',
            wall: 'outer',
            angle: 0.23,
            aspect: 0.76,
            height: 3.78,
            basePrice: 380,
            remaining: 6,
            theme: 'blood-orange',
            description:
              'Set against an electric ultramarine cobalt ground, Halden piles Sicilian tarocco oranges inside a fluted ceramic vessel, letting a single split blood orange anchor the composition with crimson warmth.',
          },
          {
            id: 'teacup-lemon',
            artist: 'Ada Morrow',
            title: 'Teacup & Lemon',
            year: '2024',
            type: 'PRINT',
            medium: 'Egg Tempera & Gouache Study',
            origin: 'Lisbon, Portugal',
            wall: 'outer',
            angle: 0.42,
            aspect: 0.75,
            height: 3.6,
            basePrice: 290,
            remaining: 14,
            theme: 'teacup-lemon',
            description:
              'A Delft-inspired botanical porcelain cup floats within a saturated buttercup-yellow field, crowned by a translucent slice of Amalfi lemon drifting across warm amber tea.',
          },
          {
            id: 'potted-calamondin',
            artist: 'Etta Bloom',
            title: 'Potted Calamondin',
            year: '2024',
            type: 'PRINT',
            medium: 'Acrylic Gouache on Linen Panel',
            origin: 'Valencia, Spain',
            wall: 'inner',
            angle: 0.56,
            aspect: 0.76,
            height: 3.65,
            basePrice: 340,
            remaining: 11,
            theme: 'potted-citrus',
            description:
              'Painted from a sun-drenched courtyard balcony, a miniature calamondin tree rises from hand-thrown terracotta against a blush stucco wall.',
          },
          {
            id: 'lemon-pitcher',
            artist: 'Nora Vane',
            title: 'Lemon Sprig in Pitcher',
            year: '2024',
            type: 'PRINT',
            medium: 'Gouache & Chalk Pastel',
            origin: 'Menton, France',
            wall: 'outer',
            angle: 0.62,
            aspect: 0.75,
            height: 3.55,
            basePrice: 310,
            remaining: 8,
            theme: 'lemon-pitcher',
            description:
              'Freshly cut lemon boughs burst out of a blue-striped farmhouse pitcher, contrasting vivid cadmium yellow fruit against a tender rose-petal background.',
          },
          {
            id: 'peonies-gingham',
            artist: 'Clara Solis',
            title: 'Peonies & Gingham',
            year: '2024',
            type: 'PRINT',
            medium: 'Oil & Gouache on Paper',
            origin: 'Seville, Spain',
            wall: 'outer',
            angle: 0.82,
            aspect: 0.75,
            height: 3.55,
            basePrice: 330,
            remaining: 12,
            theme: 'peonies-gingham',
            description:
              'Blush garden peonies tumble from a cobalt jug over a crisp checkered cloth, bathed in golden afternoon warmth.',
          },
          {
            id: 'tangerine-bowl',
            artist: 'Theo Kestrel',
            title: 'Tangerine Bowl',
            year: '2024',
            type: 'PRINT',
            medium: 'Gouache & Ink Wash',
            origin: 'Nice, France',
            wall: 'outer',
            angle: 1.02,
            aspect: 0.75,
            height: 3.55,
            basePrice: 300,
            remaining: 17,
            theme: 'tangerine-bowl',
            description:
              'A striped porcelain bowl brimming with sweet clementines sits atop a coral-striped linen runner—an exuberant celebration of winter harvest geometry.',
          },
          {
            id: 'sunlit-bergamot',
            artist: 'Lucia Ferri',
            title: 'Sunlit Bergamot',
            year: '2024',
            type: 'PRINT',
            medium: 'Casein & Gouache on Board',
            origin: 'Reggio Calabria, Italy',
            wall: 'inner',
            angle: 1.04,
            aspect: 0.76,
            height: 3.6,
            basePrice: 360,
            remaining: 5,
            theme: 'bergamot',
            description:
              'Fragrant green-gold Calabrian bergamots rest on a scalloped blue saucer, captured with brisk, sunlit brushwork.',
          },
          {
            id: 'morning-lemons',
            artist: 'Mina Lind',
            title: 'Morning Lemons',
            year: '2024',
            type: 'PRINT',
            medium: 'Gouache on Cotton Rag',
            origin: 'Copenhagen, Denmark',
            wall: 'outer',
            angle: 1.24,
            aspect: 0.75,
            height: 3.55,
            basePrice: 295,
            remaining: 19,
            theme: 'morning-lemons',
            description:
              'A quiet breakfast table vignette pairing a cobalt-striped water jug with two luminous lemons on checkered cotton.',
          },
          {
            id: 'citrus-blossoms',
            artist: 'Soren Vale',
            title: 'Blossoms in Cobalt',
            year: '2024',
            type: 'PRINT',
            medium: 'Oil Pastel & Gouache',
            origin: 'Antwerp, Belgium',
            wall: 'outer',
            angle: 1.46,
            aspect: 0.75,
            height: 3.55,
            basePrice: 315,
            remaining: 10,
            theme: 'blossoms-vase',
            description:
              'Soft ivory orange-blossom clusters rise from a striped ceramic pitcher against a powdered rose backdrop.',
          },
          {
            id: 'seville-marmalade',
            artist: 'Bramwell Holt',
            title: 'Seville Marmalade',
            year: '2024',
            type: 'PRINT',
            medium: 'Acrylic Gouache on Rag',
            origin: 'Bath, United Kingdom',
            wall: 'inner',
            angle: 1.5,
            aspect: 0.76,
            height: 3.6,
            basePrice: 350,
            remaining: 7,
            theme: 'marmalade',
            description:
              'A sunlit glass preserve jar glowing with amber marmalade stands sentinel beside halved bitter Seville oranges on a cerulean backdrop.',
          },
          {
            id: 'fig-clementine',
            artist: 'Cleo Marais',
            title: 'Fig & Clementine',
            year: '2024',
            type: 'PRINT',
            medium: 'Matte Gouache Study',
            origin: 'Aix-en-Provence, France',
            wall: 'outer',
            angle: 1.68,
            aspect: 0.75,
            height: 3.55,
            basePrice: 345,
            remaining: 4,
            theme: 'fig-clementine',
            description:
              'Split purple figs reveal jewel-like ruby interiors beside a bright peeled clementine on a celadon-tinted table.',
          },
          {
            id: 'manhattan-streetwear-golden-hour',
            artist: 'Manhattan Campaign',
            title: 'Manhattan Streetwear at Golden Hour',
            year: '2026',
            type: 'EDITORIAL',
            medium: '35mm Digital Editorial · Archival C-Print',
            origin: 'Midtown, New York',
            wall: 'inner',
            angle: 1.92,
            aspect: 0.68,
            height: 3.7,
            basePrice: 440,
            remaining: 8,
            theme: 'manhattan-golden-1',
            imageFile: 'Manhattan Streetwear at Golden Hour-1.png',
            matchTokens: ['golden hour-1', 'streetwear at golden', 'golden-1'],
            description:
              'Captured outside a Fifth Avenue limestone storefront as warm sunset light slices down Midtown toward the Empire State Building—pairing a tailored black bomber and oxblood hoodie with low-top burgundy star-wing sneakers.',
          },
          {
            id: 'golden-hour-manhattan-stride',
            artist: 'Manhattan Campaign',
            title: 'Golden Hour Manhattan Stride',
            year: '2026',
            type: 'EDITORIAL',
            medium: 'Low-Angle Street Photography · Matte Pigment Print',
            origin: 'Fifth Avenue, New York',
            wall: 'outer',
            angle: 1.92,
            aspect: 0.75,
            height: 3.7,
            basePrice: 460,
            remaining: 5,
            theme: 'manhattan-stride-2',
            imageFile: 'Golden Hour Manhattan Stride-2.png',
            matchTokens: ['stride-2', 'manhattan stride', 'stride'],
            description:
              'A dynamic low-angle crosswalk study illuminated by late-afternoon Manhattan sun flare, framing the sculpted crimson-burgundy leather silhouette against iconic yellow taxis and rising limestone shadows.',
          },
          {
            id: 'manhattan-burgundy-editorial',
            artist: 'Manhattan Campaign',
            title: 'Manhattan Burgundy Editorial',
            year: '2026',
            type: 'LOOKBOOK',
            medium: '4-Panel Contact Sheet · Museum Rag Print',
            origin: 'Midtown Plaza, New York',
            wall: 'outer',
            angle: 2.18,
            aspect: 0.88,
            height: 3.65,
            basePrice: 490,
            remaining: 6,
            theme: 'manhattan-editorial-3',
            imageFile: 'Manhattan Burgundy Streetwear Editorial-3.png',
            matchTokens: ['editorial-3', 'burgundy streetwear', 'editorial'],
            description:
              'A four-frame architectural lookbook sheet staged across sunlit granite plaza steps—combining full-length motion, seated portraiture, and a razor-sharp macro profile of the tonal burgundy star-wing sole.',
          },
          {
            id: 'rainy-manhattan-sneaker-showcase',
            artist: 'Manhattan Campaign',
            title: 'Rainy Manhattan Sneaker Showcase',
            year: '2026',
            type: 'LOOKBOOK',
            medium: 'Nocturnal Editorial Plate · Archival Rag Print',
            origin: 'Midtown West, New York',
            wall: 'inner',
            angle: 2.34,
            aspect: 0.88,
            height: 3.65,
            basePrice: 520,
            remaining: 4,
            theme: 'manhattan-rainy-4',
            imageFile: 'Rainy Manhattan Streetwear Sneaker Showcase-4.png',
            matchTokens: ['showcase-4', 'rainy manhattan', 'rainy', 'sneaker showcase'],
            description:
              'Shot after dusk along rain-drenched Manhattan pavement glowing with amber storefront reflections and the lit Empire State spire—paired with close-ups of the pebbled burgundy grain, debossed emblem, and wet-asphalt heel profile.',
          },
        ];

        const ARTWORKS: Gallery3DArtwork[] =
          galleryConfig?.artworks && galleryConfig.artworks.length > 0
            ? galleryConfig.artworks.map((a, idx) => ({
                ...a,
                id: a.id || `admin-art-${idx}`,
                artist: a.artist || 'Lurevi Studio',
                title: a.title || `Artwork ${idx + 1}`,
                year: a.year || '2026',
                type: a.type || 'PRINT',
                medium: a.medium || 'Archival Giclée on Cotton Rag',
                origin: a.origin || 'New York',
                wall: a.wall === 'inner' ? 'inner' : 'outer',
                angle: typeof a.angle === 'number' ? a.angle : 0.24 + idx * 0.18,
                aspect: typeof a.aspect === 'number' ? a.aspect : 0.76,
                height: typeof a.height === 'number' ? a.height : 3.65,
                basePrice: typeof a.basePrice === 'number' ? a.basePrice : 320,
                remaining: typeof a.remaining === 'number' ? a.remaining : 10,
                theme: a.theme || 'grapefruit',
                description: a.description || 'Curated edition from the Lurevi 3D Gallery.',
              }))
            : DEFAULT_ARTWORKS;

        const artworkCanvases = new Map<string, HTMLCanvasElement>();
        const artworkTextures = new Map<string, any>();

        // =======================================================================
        // 2. PROCEDURAL PAINTERLY & EDITORIAL ARTWORK ENGINE
        // =======================================================================
        function drawBurgundySneaker(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, flip = false) {
          ctx.save();
          ctx.translate(x, y);
          if (flip) ctx.scale(-1, 1);

          ctx.fillStyle = '#4A0C18';
          ctx.beginPath();
          ctx.roundRect(-w * 0.48, h * 0.14, w * 0.96, h * 0.24, 6);
          ctx.fill();

          const upperGrad = ctx.createLinearGradient(0, -h * 0.4, 0, h * 0.2);
          upperGrad.addColorStop(0, '#8D1B30');
          upperGrad.addColorStop(0.55, '#6E1122');
          upperGrad.addColorStop(1, '#4C0A17');
          ctx.fillStyle = upperGrad;
          ctx.beginPath();
          ctx.moveTo(-w * 0.46, h * 0.16);
          ctx.quadraticCurveTo(-w * 0.48, -h * 0.08, -w * 0.18, -h * 0.14);
          ctx.lineTo(w * 0.08, -h * 0.42);
          ctx.quadraticCurveTo(w * 0.22, -h * 0.24, w * 0.42, -h * 0.34);
          ctx.quadraticCurveTo(w * 0.48, -h * 0.05, w * 0.45, h * 0.16);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#A6273F';
          ctx.strokeStyle = '#3B0610';
          ctx.lineWidth = Math.max(1.2, w * 0.012);
          ctx.beginPath();
          ctx.moveTo(-w * 0.16, -h * 0.01);
          ctx.lineTo(w * 0.06, -h * 0.04);
          ctx.lineTo(w * 0.14, -h * 0.2);
          ctx.lineTo(w * 0.17, -h * 0.02);
          ctx.lineTo(w * 0.31, h * 0.04);
          ctx.lineTo(w * 0.12, h * 0.05);
          ctx.lineTo(w * 0.04, h * 0.13);
          ctx.lineTo(w * 0.04, h * 0.02);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = '#A1263D';
          ctx.lineWidth = Math.max(1.5, h * 0.035);
          for (let i = 0; i < 4; i++) {
            const lx = -w * 0.14 + i * w * 0.06;
            const ly = -h * 0.13 - i * h * 0.06;
            ctx.beginPath();
            ctx.moveTo(lx, ly);
            ctx.lineTo(lx + w * 0.06, ly + h * 0.05);
            ctx.stroke();
          }

          ctx.restore();
        }

        function drawEmpireSpire(ctx: CanvasRenderingContext2D, cx: number, topY: number, height: number, color: string, lit = false) {
          ctx.save();
          ctx.fillStyle = color;
          ctx.fillRect(cx - 1.5, topY, 3, height * 0.18);
          ctx.fillRect(cx - height * 0.035, topY + height * 0.16, height * 0.07, height * 0.1);
          ctx.fillRect(cx - height * 0.07, topY + height * 0.25, height * 0.14, height * 0.16);
          ctx.fillRect(cx - height * 0.11, topY + height * 0.4, height * 0.22, height * 0.6);

          if (lit) {
            const glow = ctx.createRadialGradient(cx, topY + height * 0.22, 4, cx, topY + height * 0.22, height * 0.28);
            glow.addColorStop(0, 'rgba(255, 224, 150, 0.72)');
            glow.addColorStop(1, 'rgba(255, 224, 150, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(cx - height * 0.3, topY, height * 0.6, height * 0.55);

            ctx.fillStyle = 'rgba(255, 232, 170, 0.75)';
            for (let wy = topY + height * 0.28; wy < topY + height * 0.95; wy += 12) {
              ctx.fillRect(cx - height * 0.08, wy, height * 0.16, 3);
            }
          }
          ctx.restore();
        }

        function drawGinghamRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, cell: number, colorA: string, colorB: string) {
          ctx.save();
          ctx.fillStyle = colorA;
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = colorB;
          for (let gx = x; gx < x + w; gx += cell * 2) {
            ctx.globalAlpha = 0.48;
            ctx.fillRect(gx, y, cell, h);
          }
          for (let gy = y; gy < y + h; gy += cell * 2) {
            ctx.globalAlpha = 0.48;
            ctx.fillRect(x, gy, w, cell);
          }
          ctx.restore();
        }

        function drawCitrusCrossSection(
          ctx: CanvasRenderingContext2D,
          cx: number,
          cy: number,
          rx: number,
          ry: number,
          rot: number,
          rindColor: string,
          fleshColor: string,
          pithColor?: string
        ) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rot);

          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fillStyle = rindColor;
          ctx.fill();

          ctx.beginPath();
          ctx.ellipse(0, 0, rx * 0.89, ry * 0.89, 0, 0, Math.PI * 2);
          ctx.fillStyle = pithColor || '#FFF6E8';
          ctx.fill();

          const segCount = 10;
          for (let i = 0; i < segCount; i++) {
            const a0 = (i / segCount) * Math.PI * 2 + 0.08;
            const a1 = ((i + 1) / segCount) * Math.PI * 2 - 0.08;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.ellipse(0, 0, rx * 0.8, ry * 0.8, 0, a0, a1);
            ctx.closePath();
            ctx.fillStyle = fleshColor;
            ctx.fill();

            const mid = (a0 + a1) / 2;
            ctx.beginPath();
            ctx.ellipse(
              Math.cos(mid) * rx * 0.52,
              Math.sin(mid) * ry * 0.52,
              rx * 0.08,
              ry * 0.05,
              mid,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            ctx.fill();
          }

          ctx.beginPath();
          ctx.ellipse(0, 0, rx * 0.11, ry * 0.11, 0, 0, Math.PI * 2);
          ctx.fillStyle = pithColor || '#FFF6E8';
          ctx.fill();

          ctx.restore();
        }

        function drawStripedPitcher(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, stripeColor: string) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(scale, scale);

          ctx.beginPath();
          ctx.strokeStyle = '#F7F5F0';
          ctx.lineWidth = 22;
          ctx.arc(72, -18, 52, -Math.PI * 0.45, Math.PI * 0.48);
          ctx.stroke();
          ctx.strokeStyle = stripeColor;
          ctx.lineWidth = 6;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(-58, -112);
          ctx.quadraticCurveTo(-50, -52, -78, 12);
          ctx.quadraticCurveTo(-96, 82, -50, 126);
          ctx.lineTo(50, 126);
          ctx.quadraticCurveTo(96, 82, 78, 12);
          ctx.quadraticCurveTo(50, -52, 62, -112);
          ctx.quadraticCurveTo(0, -126, -58, -112);
          ctx.closePath();

          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#FBF9F4';
          ctx.fillRect(-120, -140, 240, 280);

          ctx.fillStyle = stripeColor;
          for (let sx = -88; sx <= 88; sx += 28) {
            ctx.beginPath();
            ctx.moveTo(sx - 6, -135);
            ctx.quadraticCurveTo(sx - 12, 18, sx - 4, 135);
            ctx.lineTo(sx + 8, 135);
            ctx.quadraticCurveTo(sx + 2, 18, sx + 6, -135);
            ctx.closePath();
            ctx.fill();
          }

          const shade = ctx.createLinearGradient(-90, 0, 90, 0);
          shade.addColorStop(0, 'rgba(30,45,85,0.18)');
          shade.addColorStop(0.35, 'rgba(255,255,255,0.12)');
          shade.addColorStop(1, 'rgba(24,36,68,0.22)');
          ctx.fillStyle = shade;
          ctx.fillRect(-120, -140, 240, 280);
          ctx.restore();

          ctx.beginPath();
          ctx.ellipse(2, -112, 58, 13, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#E6E9F0';
          ctx.fill();
          ctx.strokeStyle = stripeColor;
          ctx.lineWidth = 4;
          ctx.stroke();

          ctx.restore();
        }

        function addPaperTexture(ctx: CanvasRenderingContext2D, w: number, h: number) {
          ctx.save();
          ctx.globalAlpha = 0.045;
          for (let i = 0; i < 1600; i++) {
            const px = Math.random() * w;
            const py = Math.random() * h;
            const s = 1 + Math.random() * 2.2;
            ctx.fillStyle = i % 2 === 0 ? '#5C4D3C' : '#FFFFFF';
            ctx.fillRect(px, py, s, s);
          }
          ctx.restore();
        }

        function paintArtworkToCanvas(art: (typeof ARTWORKS)[number], width = 640, height = 832) {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d')!;
          const w = width;
          const h = height;

          ctx.fillStyle = '#FBF6EB';
          ctx.fillRect(0, 0, w, h);

          switch (art.theme) {
            case 'grapefruit': {
              const bg = ctx.createLinearGradient(0, 0, 0, h);
              bg.addColorStop(0, '#FDF9F0');
              bg.addColorStop(1, '#F5ECE0');
              ctx.fillStyle = bg;
              ctx.fillRect(0, 0, w, h);

              ctx.beginPath();
              ctx.ellipse(w * 0.52, h * 0.57, w * 0.37, h * 0.28, -0.06, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(72, 58, 42, 0.14)';
              ctx.fill();

              ctx.save();
              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.54, w * 0.37, h * 0.27, -0.06, 0, Math.PI * 2);
              ctx.clip();
              drawGinghamRect(ctx, w * 0.08, h * 0.22, w * 0.85, h * 0.65, 34, '#FAF9F6', '#336FD1');
              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.54, w * 0.25, h * 0.18, -0.06, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(26, 62, 130, 0.22)';
              ctx.lineWidth = 8;
              ctx.stroke();
              ctx.restore();

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.54, w * 0.37, h * 0.27, -0.06, 0, Math.PI * 2);
              ctx.strokeStyle = '#2B5EB5';
              ctx.lineWidth = 5;
              ctx.stroke();

              ctx.beginPath();
              ctx.ellipse(w * 0.59, h * 0.42, w * 0.19, h * 0.15, 0.42, 0, Math.PI * 2);
              ctx.fillStyle = '#F39445';
              ctx.fill();
              drawCitrusCrossSection(ctx, w * 0.58, h * 0.4, w * 0.17, h * 0.13, 0.45, '#F5A54A', '#EE6146', '#FFF4E2');

              ctx.beginPath();
              ctx.ellipse(w * 0.44, h * 0.57, w * 0.22, h * 0.18, -0.22, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(130, 52, 24, 0.2)';
              ctx.fill();
              ctx.beginPath();
              ctx.ellipse(w * 0.42, h * 0.55, w * 0.21, h * 0.17, -0.24, 0, Math.PI * 2);
              ctx.fillStyle = '#F29A44';
              ctx.fill();
              drawCitrusCrossSection(ctx, w * 0.41, h * 0.53, w * 0.2, h * 0.16, -0.24, '#F7AD52', '#EA563D', '#FFF6E8');
              break;
            }
            case 'blood-orange': {
              ctx.fillStyle = '#1E64D8';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#E8DFD1';
              ctx.fillRect(0, h * 0.78, w, h * 0.22);

              ctx.beginPath();
              ctx.ellipse(w * 0.51, h * 0.85, w * 0.26, h * 0.055, 0, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(18, 42, 102, 0.24)';
              ctx.fill();

              const oranges = [
                { x: w * 0.34, y: h * 0.47, r: w * 0.155, col: '#F2741F' },
                { x: w * 0.67, y: h * 0.46, r: w * 0.165, col: '#EB6A14' },
                { x: w * 0.51, y: h * 0.34, r: w * 0.15, col: '#F58524' },
              ];
              oranges.forEach((o) => {
                const g = ctx.createRadialGradient(o.x - o.r * 0.3, o.y - o.r * 0.3, o.r * 0.1, o.x, o.y, o.r);
                g.addColorStop(0, '#FFA33B');
                g.addColorStop(0.65, o.col);
                g.addColorStop(1, '#C44711');
                ctx.beginPath();
                ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
                ctx.fillStyle = g;
                ctx.fill();
              });

              drawCitrusCrossSection(ctx, w * 0.51, h * 0.35, w * 0.14, h * 0.115, 0.1, '#E86C1A', '#A81E2B', '#FDECD6');
              drawCitrusCrossSection(ctx, w * 0.47, h * 0.53, w * 0.145, h * 0.11, -0.25, '#EC741E', '#B7222D', '#FDEBD2');

              ctx.save();
              ctx.beginPath();
              ctx.moveTo(w * 0.16, h * 0.54);
              ctx.quadraticCurveTo(w * 0.2, h * 0.85, w * 0.5, h * 0.85);
              ctx.quadraticCurveTo(w * 0.8, h * 0.85, w * 0.84, h * 0.54);
              ctx.quadraticCurveTo(w * 0.5, h * 0.61, w * 0.16, h * 0.54);
              ctx.closePath();
              ctx.clip();

              ctx.fillStyle = '#F7F5F0';
              ctx.fillRect(0, h * 0.5, w, h * 0.4);

              ctx.fillStyle = '#3368C4';
              for (let i = -4; i <= 4; i++) {
                ctx.beginPath();
                ctx.moveTo(w * 0.5 + i * 48 - 10, h * 0.53);
                ctx.quadraticCurveTo(w * 0.5 + i * 38, h * 0.71, w * 0.5 + i * 26 - 6, h * 0.86);
                ctx.lineTo(w * 0.5 + i * 26 + 10, h * 0.86);
                ctx.quadraticCurveTo(w * 0.5 + i * 38 + 16, h * 0.71, w * 0.5 + i * 48 + 12, h * 0.53);
                ctx.closePath();
                ctx.fill();
              }

              const bowlShade = ctx.createLinearGradient(w * 0.15, 0, w * 0.85, 0);
              bowlShade.addColorStop(0, 'rgba(18,38,94,0.22)');
              bowlShade.addColorStop(0.5, 'rgba(255,255,255,0.06)');
              bowlShade.addColorStop(1, 'rgba(18,38,94,0.25)');
              ctx.fillStyle = bowlShade;
              ctx.fillRect(0, h * 0.5, w, h * 0.4);
              ctx.restore();
              break;
            }
            case 'teacup-lemon': {
              ctx.fillStyle = '#FFE347';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#F7D436';
              ctx.fillRect(0, h * 0.66, w, h * 0.34);

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.71, w * 0.35, h * 0.1, 0, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(150, 110, 10, 0.18)';
              ctx.fill();

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.67, w * 0.34, h * 0.095, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#FCFBF7';
              ctx.fill();
              ctx.strokeStyle = '#2B57B5';
              ctx.lineWidth = 7;
              ctx.stroke();

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.67, w * 0.24, h * 0.06, 0, 0, Math.PI * 2);
              ctx.strokeStyle = '#5382D6';
              ctx.lineWidth = 3;
              ctx.stroke();

              ctx.beginPath();
              ctx.arc(w * 0.72, h * 0.54, 46, -Math.PI * 0.45, Math.PI * 0.48);
              ctx.strokeStyle = '#FCFBF7';
              ctx.lineWidth = 18;
              ctx.stroke();
              ctx.strokeStyle = '#2B57B5';
              ctx.lineWidth = 5;
              ctx.stroke();

              ctx.save();
              ctx.beginPath();
              ctx.moveTo(w * 0.27, h * 0.43);
              ctx.quadraticCurveTo(w * 0.28, h * 0.67, w * 0.5, h * 0.67);
              ctx.quadraticCurveTo(w * 0.72, h * 0.67, w * 0.73, h * 0.43);
              ctx.closePath();
              ctx.clip();

              ctx.fillStyle = '#FCFBF7';
              ctx.fillRect(w * 0.2, h * 0.4, w * 0.6, h * 0.3);

              ctx.fillStyle = '#2D5EC0';
              for (let i = 0; i < 6; i++) {
                const fx = w * 0.31 + i * 48;
                const fy = h * 0.55 + (i % 2 === 0 ? -12 : 14);
                for (let p = 0; p < 5; p++) {
                  const pa = (p / 5) * Math.PI * 2;
                  ctx.beginPath();
                  ctx.arc(fx + Math.cos(pa) * 10, fy + Math.sin(pa) * 10, 7, 0, Math.PI * 2);
                  ctx.fill();
                }
                ctx.beginPath();
                ctx.arc(fx, fy, 4, 0, Math.PI * 2);
                ctx.fillStyle = '#FCFBF7';
                ctx.fill();
                ctx.fillStyle = '#2D5EC0';
              }
              ctx.restore();

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.43, w * 0.23, h * 0.065, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#FCFBF7';
              ctx.fill();
              ctx.strokeStyle = '#2B57B5';
              ctx.lineWidth = 5;
              ctx.stroke();

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.435, w * 0.2, h * 0.05, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#E09A2B';
              ctx.fill();

              drawCitrusCrossSection(ctx, w * 0.5, h * 0.43, w * 0.13, h * 0.036, 0.05, '#F6D738', '#FFF275', '#FFFBE2');
              break;
            }
            case 'lemon-pitcher': {
              ctx.fillStyle = '#F6B5C2';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#F3E5D8';
              ctx.fillRect(0, h * 0.78, w, h * 0.22);

              const leaves = [
                [-110, -170, -0.7],
                [-65, -240, -0.35],
                [0, -270, 0.05],
                [78, -230, 0.45],
                [118, -165, 0.85],
                [-130, -100, -1.1],
                [125, -90, 1.15],
                [-40, -155, -0.5],
                [48, -150, 0.5],
              ];
              ctx.save();
              ctx.translate(w * 0.5, h * 0.56);
              ctx.strokeStyle = '#2E6942';
              ctx.lineWidth = 7;
              [
                [-90, -160],
                [0, -250],
                [95, -170],
              ].forEach(([tx, ty]) => {
                ctx.beginPath();
                ctx.moveTo(0, -80);
                ctx.quadraticCurveTo(tx * 0.4, ty * 0.55, tx, ty);
                ctx.stroke();
              });

              leaves.forEach(([lx, ly, rot]) => {
                ctx.save();
                ctx.translate(lx, ly);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, 22, 54, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#2A6B41';
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(4, 0, 10, 44, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#408A55';
                ctx.fill();
                ctx.restore();
              });

              [
                [-76, -155, -0.4],
                [22, -210, 0.3],
                [84, -142, 0.5],
                [-14, -135, -0.15],
              ].forEach(([lx, ly, rot]) => {
                ctx.save();
                ctx.translate(lx, ly);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, 36, 48, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#FBD929';
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(-10, -12, 10, 22, 0, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,235,0.45)';
                ctx.fill();
                ctx.restore();
              });
              ctx.restore();

              drawStripedPitcher(ctx, w * 0.5, h * 0.67, 1.38, '#2D5EC0');
              break;
            }
            case 'peonies-gingham': {
              ctx.fillStyle = '#FCE67D';
              ctx.fillRect(0, 0, w, h);
              drawGinghamRect(ctx, 0, h * 0.72, w, h * 0.28, 30, '#FAF8F3', '#3D71CA');

              ctx.save();
              ctx.translate(w * 0.5, h * 0.55);
              for (let i = 0; i < 8; i++) {
                const a = -Math.PI * 0.85 + (i / 7) * Math.PI * 0.7;
                ctx.save();
                ctx.rotate(a);
                ctx.beginPath();
                ctx.ellipse(0, -185, 22, 62, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#33754A';
                ctx.fill();
                ctx.restore();
              }

              const blooms: [number, number, number, string][] = [
                [-82, -165, 58, '#F48DA6'],
                [78, -162, 54, '#F7A2B6'],
                [0, -215, 64, '#EE7694'],
                [-28, -128, 52, '#FAD0D8'],
                [42, -120, 48, '#F2829F'],
              ];
              blooms.forEach(([bx, by, br, col]) => {
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fillStyle = col;
                ctx.fill();
                ctx.beginPath();
                ctx.arc(bx - 6, by - 6, br * 0.65, 0, Math.PI * 2);
                ctx.fillStyle = '#FFE4EB';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(bx, by, br * 0.26, 0, Math.PI * 2);
                ctx.fillStyle = '#F7C948';
                ctx.fill();
              });
              ctx.restore();

              drawStripedPitcher(ctx, w * 0.5, h * 0.67, 1.32, '#2B5BC0');
              break;
            }
            case 'tangerine-bowl': {
              ctx.fillStyle = '#F5BEB7';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#FBF6EF';
              ctx.fillRect(0, h * 0.7, w, h * 0.3);
              ctx.fillStyle = '#EE8F86';
              for (let x = 0; x < w; x += 38) {
                ctx.fillRect(x, h * 0.7, 16, h * 0.3);
              }

              const fruits: [number, number, number, string][] = [
                [w * 0.34, h * 0.52, 56, '#F26B1D'],
                [w * 0.66, h * 0.52, 56, '#EA5E14'],
                [w * 0.5, h * 0.5, 60, '#F77E24'],
                [w * 0.42, h * 0.41, 52, '#F5721C'],
                [w * 0.58, h * 0.42, 50, '#FA8B2B'],
              ];
              ctx.save();
              ctx.translate(w * 0.52, h * 0.34);
              ctx.rotate(-0.45);
              ctx.beginPath();
              ctx.ellipse(0, 0, 20, 52, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#2F7A47';
              ctx.fill();
              ctx.restore();

              fruits.forEach(([fx, fy, fr, col]) => {
                ctx.beginPath();
                ctx.arc(fx, fy, fr, 0, Math.PI * 2);
                ctx.fillStyle = col;
                ctx.fill();
                ctx.beginPath();
                ctx.arc(fx - fr * 0.28, fy - fr * 0.28, fr * 0.24, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 224, 155, 0.38)';
                ctx.fill();
              });

              ctx.save();
              ctx.beginPath();
              ctx.moveTo(w * 0.2, h * 0.56);
              ctx.quadraticCurveTo(w * 0.25, h * 0.8, w * 0.5, h * 0.8);
              ctx.quadraticCurveTo(w * 0.75, h * 0.8, w * 0.8, h * 0.56);
              ctx.closePath();
              ctx.clip();
              ctx.fillStyle = '#FAF8F3';
              ctx.fillRect(0, h * 0.54, w, h * 0.3);
              ctx.fillStyle = '#3165C7';
              for (let sx = w * 0.22; sx < w * 0.8; sx += 34) {
                ctx.fillRect(sx, h * 0.54, 14, h * 0.3);
              }
              ctx.restore();
              break;
            }
            case 'potted-citrus': {
              ctx.fillStyle = '#F5C4BC';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#EDE0D0';
              ctx.fillRect(0, h * 0.76, w, h * 0.24);

              ctx.strokeStyle = '#6D4B34';
              ctx.lineWidth = 18;
              ctx.beginPath();
              ctx.moveTo(w * 0.5, h * 0.64);
              ctx.quadraticCurveTo(w * 0.48, h * 0.48, w * 0.51, h * 0.35);
              ctx.stroke();

              const canopy = [
                [0, -150, 95],
                [-75, -110, 75],
                [78, -115, 76],
                [-45, -185, 72],
                [48, -185, 70],
              ];
              canopy.forEach(([cx, cy, r]) => {
                ctx.beginPath();
                ctx.arc(w * 0.5 + cx, h * 0.48 + cy, r, 0, Math.PI * 2);
                ctx.fillStyle = '#2A6D43';
                ctx.fill();
              });
              canopy.forEach(([cx, cy, r]) => {
                ctx.beginPath();
                ctx.arc(w * 0.5 + cx - 10, h * 0.48 + cy - 10, r * 0.62, 0, Math.PI * 2);
                ctx.fillStyle = '#3F8E57';
                ctx.fill();
              });

              [
                [-75, -120],
                [0, -170],
                [65, -130],
                [-28, -95],
                [40, -90],
                [-48, -195],
                [42, -190],
              ].forEach(([fx, fy]) => {
                ctx.beginPath();
                ctx.arc(w * 0.5 + fx, h * 0.48 + fy, 22, 0, Math.PI * 2);
                ctx.fillStyle = '#F58524';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(w * 0.5 + fx - 6, h * 0.48 + fy - 6, 6, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,240,180,0.5)';
                ctx.fill();
              });

              ctx.beginPath();
              ctx.moveTo(w * 0.34, h * 0.62);
              ctx.lineTo(w * 0.66, h * 0.62);
              ctx.lineTo(w * 0.61, h * 0.85);
              ctx.lineTo(w * 0.39, h * 0.85);
              ctx.closePath();
              ctx.fillStyle = '#D66D43';
              ctx.fill();

              ctx.fillStyle = '#E17C52';
              ctx.fillRect(w * 0.32, h * 0.59, w * 0.36, 32);
              break;
            }
            case 'morning-lemons': {
              ctx.fillStyle = '#F5C9D3';
              ctx.fillRect(0, 0, w, h);
              drawGinghamRect(ctx, 0, h * 0.68, w, h * 0.32, 32, '#FAF8F4', '#376BC7');

              ctx.save();
              ctx.translate(w * 0.55, h * 0.44);
              for (let i = -2; i <= 2; i++) {
                ctx.save();
                ctx.rotate(i * 0.35);
                ctx.beginPath();
                ctx.ellipse(0, -110, 20, 56, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#2F7347';
                ctx.fill();
                ctx.restore();
              }
              ctx.restore();

              drawStripedPitcher(ctx, w * 0.55, h * 0.56, 1.25, '#2E5EC0');

              [
                [w * 0.32, h * 0.74, -0.25],
                [w * 0.46, h * 0.78, 0.2],
              ].forEach(([lx, ly, r]) => {
                ctx.save();
                ctx.translate(lx, ly);
                ctx.rotate(r);
                ctx.beginPath();
                ctx.ellipse(0, 0, 56, 40, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#FBD929';
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(-14, -10, 18, 8, 0, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,240,0.5)';
                ctx.fill();
                ctx.restore();
              });
              break;
            }
            case 'blossoms-vase': {
              ctx.fillStyle = '#F3C7CE';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#DCE6F5';
              ctx.fillRect(0, h * 0.76, w, h * 0.24);

              ctx.save();
              ctx.translate(w * 0.5, h * 0.52);
              for (let i = -3; i <= 3; i++) {
                ctx.save();
                ctx.rotate(i * 0.28);
                ctx.beginPath();
                ctx.ellipse(0, -155, 18, 52, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#38774E';
                ctx.fill();
                ctx.restore();
              }
              [
                [-76, -160, 48],
                [72, -155, 46],
                [0, -210, 54],
                [-24, -120, 44],
                [36, -118, 42],
              ].forEach(([bx, by, br]) => {
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fillStyle = '#FFFDF8';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(bx, by, br * 0.3, 0, Math.PI * 2);
                ctx.fillStyle = '#F7C948';
                ctx.fill();
              });
              ctx.restore();

              drawStripedPitcher(ctx, w * 0.5, h * 0.66, 1.32, '#3568C9');
              break;
            }
            case 'bergamot': {
              ctx.fillStyle = '#F8E3B4';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#EFE3CF';
              ctx.fillRect(0, h * 0.72, w, h * 0.28);

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.68, w * 0.36, h * 0.13, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#FAF8F3';
              ctx.fill();
              ctx.strokeStyle = '#2B5EB5';
              ctx.lineWidth = 10;
              ctx.stroke();

              ctx.beginPath();
              ctx.arc(w * 0.38, h * 0.54, 86, 0, Math.PI * 2);
              ctx.fillStyle = '#8FB944';
              ctx.fill();
              ctx.beginPath();
              ctx.arc(w * 0.63, h * 0.55, 82, 0, Math.PI * 2);
              ctx.fillStyle = '#A8CC45';
              ctx.fill();
              drawCitrusCrossSection(ctx, w * 0.52, h * 0.64, 88, 66, -0.15, '#7EA838', '#D7E56C', '#FAF7E8');
              break;
            }
            case 'marmalade': {
              ctx.fillStyle = '#5394E6';
              ctx.fillRect(0, 0, w, h);
              drawGinghamRect(ctx, 0, h * 0.73, w, h * 0.27, 28, '#FAF8F4', '#E58E7C');

              ctx.fillStyle = '#E87E1A';
              ctx.beginPath();
              ctx.roundRect(w * 0.3, h * 0.34, w * 0.4, h * 0.43, 38);
              ctx.fill();

              ctx.fillStyle = '#FDF9EE';
              ctx.fillRect(w * 0.35, h * 0.48, w * 0.3, h * 0.16);
              ctx.strokeStyle = '#2A2E47';
              ctx.lineWidth = 3;
              ctx.strokeRect(w * 0.365, h * 0.495, w * 0.27, h * 0.13);

              ctx.fillStyle = '#F7E7C6';
              ctx.beginPath();
              ctx.roundRect(w * 0.31, h * 0.27, w * 0.38, h * 0.09, 20);
              ctx.fill();

              drawCitrusCrossSection(ctx, w * 0.68, h * 0.74, 78, 62, 0.2, '#E86C1A', '#F49129', '#FFF5E4');
              break;
            }
            case 'fig-clementine': {
              ctx.fillStyle = '#DCE6D5';
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = '#F3EBE0';
              ctx.fillRect(0, h * 0.7, w, h * 0.3);

              ctx.beginPath();
              ctx.ellipse(w * 0.5, h * 0.64, w * 0.38, h * 0.17, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFDF9';
              ctx.fill();
              ctx.strokeStyle = '#B8C4B0';
              ctx.lineWidth = 4;
              ctx.stroke();

              [
                [w * 0.36, h * 0.54],
                [w * 0.5, h * 0.49],
              ].forEach(([fx, fy]) => {
                ctx.beginPath();
                ctx.ellipse(fx, fy, 64, 76, -0.15, 0, Math.PI * 2);
                ctx.fillStyle = '#5B3455';
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(fx + 6, fy + 8, 46, 56, -0.15, 0, Math.PI * 2);
                ctx.fillStyle = '#D94F6B';
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(fx + 6, fy + 10, 26, 34, -0.15, 0, Math.PI * 2);
                ctx.fillStyle = '#F28B82';
                ctx.fill();
              });

              ctx.beginPath();
              ctx.arc(w * 0.65, h * 0.61, 66, 0, Math.PI * 2);
              ctx.fillStyle = '#F57A20';
              ctx.fill();
              break;
            }
            case 'manhattan-golden-1': {
              const sky = ctx.createLinearGradient(0, 0, 0, h);
              sky.addColorStop(0, '#E8ECF2');
              sky.addColorStop(0.35, '#F6DFC0');
              sky.addColorStop(0.65, '#C9A886');
              sky.addColorStop(1, '#584B42');
              ctx.fillStyle = sky;
              ctx.fillRect(0, 0, w, h);

              drawEmpireSpire(ctx, w * 0.24, h * 0.04, h * 0.54, '#8A878C', false);

              ctx.fillStyle = '#4B3E36';
              ctx.fillRect(0, 0, w * 0.14, h * 0.64);

              ctx.fillStyle = '#B8A695';
              ctx.fillRect(w * 0.72, 0, w * 0.28, h);
              ctx.fillStyle = '#191718';
              ctx.beginPath();
              ctx.moveTo(w * 0.68, 0);
              ctx.lineTo(w * 0.86, 0);
              ctx.lineTo(w * 0.82, h * 0.18);
              ctx.lineTo(w * 0.58, h * 0.22);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = '#DFC8A6';
              ctx.font = `600 ${Math.round(w * 0.032)}px "Cormorant Garamond", Georgia, serif`;
              ctx.textAlign = 'center';
              ctx.fillText('MANHATTAN', w * 0.72, h * 0.115);
              ctx.font = `400 ${Math.round(w * 0.018)}px Inter, sans-serif`;
              ctx.fillText('NEW YORK', w * 0.72, h * 0.142);

              ctx.fillStyle = '#8F847B';
              ctx.fillRect(0, h * 0.64, w, h * 0.36);
              ctx.fillStyle = 'rgba(28, 22, 18, 0.28)';
              ctx.beginPath();
              ctx.moveTo(w * 0.24, h * 0.92);
              ctx.lineTo(w * 0.78, h * 0.88);
              ctx.lineTo(w * 0.85, h);
              ctx.lineTo(w * 0.16, h);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = '#E5A923';
              ctx.beginPath();
              ctx.roundRect(-w * 0.02, h * 0.55, w * 0.16, h * 0.075, 10);
              ctx.fill();

              ctx.fillStyle = '#C99B7B';
              ctx.beginPath();
              ctx.ellipse(w * 0.45, h * 0.145, w * 0.052, h * 0.042, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#181414';
              ctx.beginPath();
              ctx.ellipse(w * 0.445, h * 0.112, w * 0.07, h * 0.03, -0.1, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillRect(w * 0.405, h * 0.132, w * 0.088, h * 0.015);

              ctx.fillStyle = '#1A1A1D';
              ctx.beginPath();
              ctx.moveTo(w * 0.36, h * 0.21);
              ctx.lineTo(w * 0.63, h * 0.2);
              ctx.lineTo(w * 0.69, h * 0.38);
              ctx.lineTo(w * 0.59, h * 0.47);
              ctx.lineTo(w * 0.33, h * 0.46);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = '#621322';
              ctx.beginPath();
              ctx.moveTo(w * 0.41, h * 0.19);
              ctx.lineTo(w * 0.54, h * 0.19);
              ctx.lineTo(w * 0.52, h * 0.45);
              ctx.lineTo(w * 0.37, h * 0.45);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = '#161618';
              ctx.beginPath();
              ctx.moveTo(w * 0.34, h * 0.45);
              ctx.lineTo(w * 0.57, h * 0.45);
              ctx.lineTo(w * 0.53, h * 0.72);
              ctx.lineTo(w * 0.45, h * 0.85);
              ctx.lineTo(w * 0.37, h * 0.84);
              ctx.lineTo(w * 0.41, h * 0.66);
              ctx.lineTo(w * 0.31, h * 0.58);
              ctx.closePath();
              ctx.fill();

              ctx.beginPath();
              ctx.moveTo(w * 0.43, h * 0.58);
              ctx.lineTo(w * 0.59, h * 0.74);
              ctx.lineTo(w * 0.54, h * 0.8);
              ctx.lineTo(w * 0.36, h * 0.64);
              ctx.closePath();
              ctx.fill();

              drawBurgundySneaker(ctx, w * 0.61, h * 0.82, w * 0.18, h * 0.08, false);
              drawBurgundySneaker(ctx, w * 0.39, h * 0.89, w * 0.22, h * 0.085, true);
              break;
            }
            case 'manhattan-stride-2': {
              const sky = ctx.createLinearGradient(0, 0, w, h);
              sky.addColorStop(0, '#B9C7D6');
              sky.addColorStop(0.4, '#FDE7B6');
              sky.addColorStop(0.65, '#E4A85B');
              sky.addColorStop(1, '#4C3D34');
              ctx.fillStyle = sky;
              ctx.fillRect(0, 0, w, h);

              ctx.fillStyle = '#2B2B30';
              ctx.fillRect(0, 0, w * 0.38, h * 0.62);
              ctx.strokeStyle = 'rgba(245, 200, 125, 0.35)';
              ctx.lineWidth = 2;
              for (let gx = 20; gx < w * 0.38; gx += 34) {
                ctx.beginPath();
                ctx.moveTo(gx, 0);
                ctx.lineTo(gx, h * 0.62);
                ctx.stroke();
              }

              drawEmpireSpire(ctx, w * 0.77, h * 0.01, h * 0.58, '#A99584', false);

              const flare = ctx.createRadialGradient(w * 0.92, h * 0.42, 8, w * 0.92, h * 0.42, w * 0.42);
              flare.addColorStop(0, 'rgba(255, 248, 220, 0.95)');
              flare.addColorStop(0.4, 'rgba(255, 198, 102, 0.45)');
              flare.addColorStop(1, 'rgba(255, 198, 102, 0)');
              ctx.fillStyle = flare;
              ctx.fillRect(0, 0, w, h);

              ctx.fillStyle = '#3C3531';
              ctx.fillRect(0, h * 0.64, w, h * 0.36);
              ctx.fillStyle = '#DCCBB4';
              for (let s = 0; s < 4; s++) {
                const sy = h * 0.72 + s * h * 0.07;
                ctx.fillRect(0, sy, w, h * 0.032);
              }

              [
                [w * 0.22, h * 0.55, w * 0.19, h * 0.1],
                [w * 0.61, h * 0.55, w * 0.18, h * 0.095],
              ].forEach(([tx, ty, tw, th]) => {
                ctx.fillStyle = '#E5A924';
                ctx.beginPath();
                ctx.roundRect(tx, ty, tw, th, 12);
                ctx.fill();
                ctx.fillStyle = '#332C26';
                ctx.fillRect(tx + tw * 0.14, ty + th * 0.14, tw * 0.72, th * 0.32);
              });

              ctx.fillStyle = '#C99878';
              ctx.beginPath();
              ctx.ellipse(w * 0.54, h * 0.1, w * 0.055, h * 0.045, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#171413';
              ctx.beginPath();
              ctx.ellipse(w * 0.535, h * 0.068, w * 0.072, h * 0.03, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillRect(w * 0.505, h * 0.085, w * 0.088, h * 0.016);

              const hGrad = ctx.createLinearGradient(w * 0.3, h * 0.15, w * 0.64, h * 0.42);
              hGrad.addColorStop(0, '#5A101E');
              hGrad.addColorStop(0.55, '#460B16');
              hGrad.addColorStop(1, '#7A1B2D');
              ctx.fillStyle = hGrad;
              ctx.beginPath();
              ctx.moveTo(w * 0.43, h * 0.14);
              ctx.quadraticCurveTo(w * 0.31, h * 0.22, w * 0.33, h * 0.42);
              ctx.lineTo(w * 0.58, h * 0.43);
              ctx.quadraticCurveTo(w * 0.63, h * 0.27, w * 0.55, h * 0.16);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = '#151517';
              ctx.beginPath();
              ctx.moveTo(w * 0.41, h * 0.42);
              ctx.lineTo(w * 0.51, h * 0.48);
              ctx.lineTo(w * 0.31, h * 0.74);
              ctx.lineTo(w * 0.24, h * 0.7);
              ctx.closePath();
              ctx.fill();

              ctx.beginPath();
              ctx.moveTo(w * 0.41, h * 0.4);
              ctx.lineTo(w * 0.57, h * 0.41);
              ctx.lineTo(w * 0.64, h * 0.8);
              ctx.lineTo(w * 0.51, h * 0.81);
              ctx.closePath();
              ctx.fill();

              drawBurgundySneaker(ctx, w * 0.28, h * 0.77, w * 0.2, h * 0.085, false);
              drawBurgundySneaker(ctx, w * 0.65, h * 0.85, w * 0.32, h * 0.115, false);
              break;
            }
            case 'manhattan-editorial-3': {
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, w, h);
              const gap = 8;
              const leftW = Math.round(w * 0.59);
              const rightX = leftW + gap;
              const rightW = w - rightX;
              const panelH1 = Math.round(h * 0.41);
              const panelH2 = Math.round(h * 0.28);
              const panelH3 = h - panelH1 - panelH2 - gap * 2;

              ctx.save();
              ctx.beginPath();
              ctx.rect(0, 0, leftW, h);
              ctx.clip();
              const sky = ctx.createLinearGradient(0, 0, 0, h * 0.48);
              sky.addColorStop(0, '#89B4DF');
              sky.addColorStop(1, '#DCE8F4');
              ctx.fillStyle = sky;
              ctx.fillRect(0, 0, leftW, h);
              drawEmpireSpire(ctx, leftW * 0.18, h * 0.04, h * 0.35, '#8FA2B8', false);
              ctx.fillStyle = '#2B3E4A';
              ctx.fillRect(leftW * 0.34, 0, leftW * 0.66, h * 0.38);
              for (let st = 0; st < 7; st++) {
                ctx.fillStyle = st % 2 === 0 ? '#989189' : '#7C756E';
                ctx.fillRect(0, h * 0.42 + st * h * 0.09, leftW, h * 0.092);
              }
              ctx.fillStyle = '#C99878';
              ctx.beginPath();
              ctx.ellipse(leftW * 0.47, h * 0.18, leftW * 0.11, h * 0.055, -0.1, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#151414';
              ctx.fillRect(leftW * 0.39, h * 0.155, leftW * 0.16, h * 0.022);
              ctx.fillStyle = '#621323';
              ctx.beginPath();
              ctx.roundRect(leftW * 0.22, h * 0.23, leftW * 0.68, h * 0.28, 36);
              ctx.fill();
              ctx.fillStyle = '#151517';
              ctx.beginPath();
              ctx.roundRect(leftW * 0.08, h * 0.4, leftW * 0.66, h * 0.38, 28);
              ctx.fill();
              drawBurgundySneaker(ctx, leftW * 0.18, h * 0.85, leftW * 0.34, h * 0.12, true);
              drawBurgundySneaker(ctx, leftW * 0.48, h * 0.81, leftW * 0.46, h * 0.14, true);
              ctx.restore();

              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, 0, rightW, panelH1);
              ctx.clip();
              ctx.fillStyle = '#B9CEE0';
              ctx.fillRect(rightX, 0, rightW, panelH1);
              ctx.fillStyle = '#7E7A76';
              ctx.fillRect(rightX, panelH1 * 0.66, rightW, panelH1 * 0.34);
              ctx.fillStyle = '#621323';
              ctx.beginPath();
              ctx.roundRect(rightX + rightW * 0.4, panelH1 * 0.14, rightW * 0.34, panelH1 * 0.3, 18);
              ctx.fill();
              ctx.fillStyle = '#151517';
              ctx.fillRect(rightX + rightW * 0.44, panelH1 * 0.42, rightW * 0.24, panelH1 * 0.42);
              drawBurgundySneaker(ctx, rightX + rightW * 0.52, panelH1 * 0.9, rightW * 0.22, panelH1 * 0.1, true);
              ctx.restore();

              const p3Y = panelH1 + gap;
              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, p3Y, rightW, panelH2);
              ctx.clip();
              ctx.fillStyle = '#7A7876';
              ctx.fillRect(rightX, p3Y, rightW, panelH2);
              ctx.fillStyle = '#9E9A96';
              ctx.fillRect(rightX, p3Y + panelH2 * 0.78, rightW, panelH2 * 0.22);
              ctx.fillStyle = '#151517';
              ctx.fillRect(rightX + rightW * 0.36, p3Y, rightW * 0.48, panelH2 * 0.36);
              drawBurgundySneaker(ctx, rightX + rightW * 0.5, p3Y + panelH2 * 0.62, rightW * 0.86, panelH2 * 0.52, true);
              ctx.restore();

              const p4Y = p3Y + panelH2 + gap;
              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, p4Y, rightW, panelH3);
              ctx.clip();
              ctx.fillStyle = '#3F525F';
              ctx.fillRect(rightX, p4Y, rightW, panelH3);
              ctx.fillStyle = '#C99878';
              ctx.beginPath();
              ctx.ellipse(rightX + rightW * 0.6, p4Y + panelH3 * 0.28, rightW * 0.13, panelH3 * 0.16, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#621323';
              ctx.beginPath();
              ctx.roundRect(rightX + rightW * 0.14, p4Y + panelH3 * 0.36, rightW * 0.66, panelH3 * 0.72, 34);
              ctx.fill();
              ctx.restore();
              break;
            }
            case 'manhattan-rainy-4': {
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, w, h);
              const gap = 8;
              const leftW = Math.round(w * 0.52);
              const rightX = leftW + gap;
              const rightW = w - rightX;
              const panelH1 = Math.round(h * 0.36);
              const panelH2 = Math.round(h * 0.27);
              const panelH3 = h - panelH1 - panelH2 - gap * 2;

              ctx.save();
              ctx.beginPath();
              ctx.rect(0, 0, leftW, h);
              ctx.clip();
              const night = ctx.createLinearGradient(0, 0, 0, h);
              night.addColorStop(0, '#12151E');
              night.addColorStop(0.55, '#2A221C');
              night.addColorStop(1, '#3B2B1E');
              ctx.fillStyle = night;
              ctx.fillRect(0, 0, leftW, h);

              drawEmpireSpire(ctx, leftW * 0.18, h * 0.01, h * 0.45, '#282E3A', true);

              const shopGlow = ctx.createLinearGradient(leftW * 0.78, 0, leftW, 0);
              shopGlow.addColorStop(0, 'rgba(255, 178, 72, 0.18)');
              shopGlow.addColorStop(1, 'rgba(255, 198, 108, 0.82)');
              ctx.fillStyle = shopGlow;
              ctx.fillRect(leftW * 0.74, 0, leftW * 0.26, h * 0.74);

              const wet = ctx.createLinearGradient(0, h * 0.68, leftW, h);
              wet.addColorStop(0, '#2B2320');
              wet.addColorStop(0.5, '#C88D48');
              wet.addColorStop(1, '#4C3625');
              ctx.fillStyle = wet;
              ctx.fillRect(0, h * 0.68, leftW, h * 0.32);

              ctx.fillStyle = '#E0A122';
              ctx.beginPath();
              ctx.roundRect(0, h * 0.55, leftW * 0.22, h * 0.065, 8);
              ctx.fill();

              ctx.fillStyle = '#C99878';
              ctx.beginPath();
              ctx.ellipse(leftW * 0.52, h * 0.11, leftW * 0.09, h * 0.04, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#5E0F1F';
              ctx.beginPath();
              ctx.roundRect(leftW * 0.36, h * 0.16, leftW * 0.46, h * 0.29, 28);
              ctx.fill();
              ctx.fillStyle = '#131316';
              ctx.beginPath();
              ctx.moveTo(leftW * 0.38, h * 0.43);
              ctx.lineTo(leftW * 0.64, h * 0.43);
              ctx.lineTo(leftW * 0.75, h * 0.8);
              ctx.lineTo(leftW * 0.62, h * 0.82);
              ctx.lineTo(leftW * 0.48, h * 0.62);
              ctx.lineTo(leftW * 0.34, h * 0.88);
              ctx.lineTo(leftW * 0.22, h * 0.86);
              ctx.closePath();
              ctx.fill();
              drawBurgundySneaker(ctx, leftW * 0.27, h * 0.92, leftW * 0.34, h * 0.085, true);
              drawBurgundySneaker(ctx, leftW * 0.72, h * 0.84, leftW * 0.28, h * 0.08, true);
              ctx.restore();

              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, 0, rightW, panelH1);
              ctx.clip();
              ctx.fillStyle = '#181412';
              ctx.fillRect(rightX, 0, rightW, panelH1);
              const bokeh = ctx.createRadialGradient(rightX + rightW * 0.2, panelH1 * 0.5, 8, rightX + rightW * 0.2, panelH1 * 0.5, rightW * 0.45);
              bokeh.addColorStop(0, 'rgba(255, 195, 92, 0.85)');
              bokeh.addColorStop(1, 'rgba(255, 195, 92, 0)');
              ctx.fillStyle = bokeh;
              ctx.fillRect(rightX, 0, rightW, panelH1);
              drawBurgundySneaker(ctx, rightX + rightW * 0.5, panelH1 * 0.6, rightW * 0.78, panelH1 * 0.56, true);
              ctx.restore();

              const p3Y = panelH1 + gap;
              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, p3Y, rightW, panelH2);
              ctx.clip();
              const leather = ctx.createLinearGradient(rightX, p3Y, rightX + rightW, p3Y + panelH2);
              leather.addColorStop(0, '#4E0A16');
              leather.addColorStop(0.5, '#7A1629');
              leather.addColorStop(1, '#3D0711');
              ctx.fillStyle = leather;
              ctx.fillRect(rightX, p3Y, rightW, panelH2);
              ctx.fillStyle = '#992038';
              ctx.strokeStyle = '#2B040B';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(rightX + rightW * 0.36, p3Y + panelH2 * 0.54);
              ctx.lineTo(rightX + rightW * 0.58, p3Y + panelH2 * 0.5);
              ctx.lineTo(rightX + rightW * 0.54, p3Y + panelH2 * 0.24);
              ctx.lineTo(rightX + rightW * 0.68, p3Y + panelH2 * 0.46);
              ctx.lineTo(rightX + rightW * 0.88, p3Y + panelH2 * 0.56);
              ctx.lineTo(rightX + rightW * 0.66, p3Y + panelH2 * 0.58);
              ctx.lineTo(rightX + rightW * 0.74, p3Y + panelH2 * 0.82);
              ctx.lineTo(rightX + rightW * 0.56, p3Y + panelH2 * 0.62);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();

              const p4Y = p3Y + panelH2 + gap;
              ctx.save();
              ctx.beginPath();
              ctx.rect(rightX, p4Y, rightW, panelH3);
              ctx.clip();
              ctx.fillStyle = '#222124';
              ctx.fillRect(rightX, p4Y, rightW, panelH3);
              const road = ctx.createLinearGradient(rightX, p4Y + panelH3 * 0.6, rightX, p4Y + panelH3);
              road.addColorStop(0, '#3D3732');
              road.addColorStop(1, '#7D6A54');
              ctx.fillStyle = road;
              ctx.fillRect(rightX, p4Y + panelH3 * 0.62, rightW, panelH3 * 0.38);
              ctx.fillStyle = '#6D1223';
              ctx.beginPath();
              ctx.roundRect(rightX + rightW * 0.36, p4Y + panelH3 * 0.16, rightW * 0.26, panelH3 * 0.62, 26);
              ctx.fill();
              ctx.restore();
              break;
            }
          }

          addPaperTexture(ctx, w, h);
          return canvas;
        }

        function buildWallPlacardCanvas(art: (typeof ARTWORKS)[number]) {
          const c = document.createElement('canvas');
          c.width = 512;
          c.height = 180;
          const ctx = c.getContext('2d')!;
          ctx.clearRect(0, 0, c.width, c.height);

          ctx.textAlign = 'left';
          ctx.fillStyle = '#242220';
          ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
          ctx.fillText(art.artist, 12, 48);

          ctx.fillStyle = '#3B3834';
          ctx.font = 'italic 500 35px "Cormorant Garamond", Georgia, serif';
          ctx.fillText(art.title, 12, 92);

          ctx.fillStyle = '#5C5852';
          ctx.font = '500 18px "JetBrains Mono", monospace';
          ctx.fillText(`${art.year} · ${art.type}`, 12, 130);

          return c;
        }

        function buildMuseumSideCardCanvas(art: (typeof ARTWORKS)[number]) {
          const c = document.createElement('canvas');
          c.width = 220;
          c.height = 148;
          const ctx = c.getContext('2d')!;

          ctx.fillStyle = '#F7F5F0';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.strokeStyle = 'rgba(40, 36, 32, 0.14)';
          ctx.lineWidth = 3;
          ctx.strokeRect(1.5, 1.5, c.width - 3, c.height - 3);

          ctx.fillStyle = '#242220';
          ctx.font = '600 18px Inter, sans-serif';
          ctx.fillText(art.artist, 16, 36);

          ctx.fillStyle = '#524E49';
          ctx.font = 'italic 16px "Cormorant Garamond", Georgia, serif';
          ctx.fillText(art.title.slice(0, 22), 16, 62);

          ctx.fillStyle = '#8C867E';
          ctx.fillRect(16, 82, 125, 3);
          ctx.fillRect(16, 94, 96, 3);
          ctx.fillRect(16, 114, 58, 3);

          return c;
        }

        function drawPhotoOntoArtworkCanvas(targetCanvas: HTMLCanvasElement, img: HTMLImageElement) {
          const ctx = targetCanvas.getContext('2d')!;
          const cw = targetCanvas.width;
          const ch = targetCanvas.height;
          const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
          const canvasAspect = cw / Math.max(1, ch);

          let sx = 0;
          let sy = 0;
          let sw = img.naturalWidth;
          let sh = img.naturalHeight;

          if (imgAspect > canvasAspect) {
            sw = img.naturalHeight * canvasAspect;
            sx = (img.naturalWidth - sw) / 2;
          } else {
            sh = img.naturalWidth / canvasAspect;
            sy = (img.naturalHeight - sh) / 2;
          }

          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
        }

        function applyLoadedImageToArtwork(artId: string, img: HTMLImageElement) {
          const canvas = artworkCanvases.get(artId);
          if (!canvas) return;
          drawPhotoOntoArtworkCanvas(canvas, img);

          const tex = artworkTextures.get(artId);
          if (tex) tex.needsUpdate = true;
          if (state.mode === 'list') renderListView();
          if (state.activeArtId === artId) {
            const detailCanvas = document.getElementById('art-detail-canvas') as HTMLCanvasElement | null;
            if (detailCanvas) {
              const dctx = detailCanvas.getContext('2d')!;
              dctx.clearRect(0, 0, detailCanvas.width, detailCanvas.height);
              dctx.drawImage(canvas, 0, 0, detailCanvas.width, detailCanvas.height);
            }
          }
        }

        function tryAutoLoadLocalImages() {
          ARTWORKS.forEach((art) => {
            if (art.imageUrl) {
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.onload = () => applyLoadedImageToArtwork(art.id, img);
              img.onerror = () => {};
              img.src = art.imageUrl;
              return;
            }
            if (!art.imageFile) return;
            const img = new Image();
            img.onload = () => applyLoadedImageToArtwork(art.id, img);
            img.onerror = () => {};
            img.src = `/${encodeURIComponent(art.imageFile)}`;
          });
        }

        function handleUploadedFiles(fileList: FileList | null) {
          const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
          if (files.length === 0) return;

          const usedIds = new Set<string>();
          const manhattanArts = ARTWORKS.filter((a) => Boolean(a.imageFile));
          let loadedCount = 0;

          files.forEach((file) => {
            const lowerName = file.name.toLowerCase();
            let targetArt = manhattanArts.find(
              (a) =>
                !usedIds.has(a.id) &&
                ((a.imageFile && lowerName === a.imageFile.toLowerCase()) ||
                  (a.matchTokens && a.matchTokens.some((tok) => lowerName.includes(tok))))
            );

            if (!targetArt) {
              targetArt = ARTWORKS.find((a) => !usedIds.has(a.id));
            }
            if (!targetArt) return;

            usedIds.add(targetArt.id);
            const blobUrl = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
              applyLoadedImageToArtwork(targetArt!.id, img);
              URL.revokeObjectURL(blobUrl);
              loadedCount += 1;
              if (loadedCount === files.length || loadedCount === usedIds.size) {
                showToast(`Loaded ${loadedCount} ${loadedCount === 1 ? 'photo' : 'photos'} onto 3D gallery walls`);
              }
            };
            img.onerror = () => URL.revokeObjectURL(blobUrl);
            img.src = blobUrl;
          });
        }

        ARTWORKS.forEach((art) => {
          const cw = Math.round(832 * art.aspect);
          artworkCanvases.set(art.id, paintArtworkToCanvas(art, cw, 832));
        });

        // =======================================================================
        // 3. THREE.JS CURVED ARCHITECTURAL GALLERY ENGINE
        // =======================================================================
        let scene: any, camera: any, renderer: any, raycaster: any;
        const clickableMeshes: any[] = [];
        const paintingGroups: any[] = [];
        const dustPoints: any = null;

        const R_INNER = 26.0;
        const R_OUTER = 34.4;
        const R_CAM = (R_INNER + R_OUTER) / 2;
        const WALL_HEIGHT = 8.6;
        const MIN_THETA = 0.0;
        const MAX_THETA = 2.22;

        const CURRENCIES: Record<string, { symbol: string; rate: number }> = {
          USD: { symbol: '$', rate: 1 },
          EUR: { symbol: '€', rate: 0.92 },
          GBP: { symbol: '£', rate: 0.79 },
        };

        const SIZE_MULTIPLIERS: Record<string, { label: string; mult: number }> = {
          small: { label: '16 × 20 in', mult: 1 },
          medium: { label: '24 × 32 in', mult: 1.45 },
          large: { label: '30 × 40 in', mult: 1.95 },
        };

        const state = {
          mode: 'gallery' as 'gallery' | 'list',
          activeArtId: null as string | null,
          nearestIndex: -1,
          currency: 'USD',
          selectedFrame: 'black',
          selectedSize: 'small',
          isZoomed: false,
          searchQuery: '',
          favorites: new Set<string>(),
          bag: [] as { artId: string; size: string; frame: string; qty: number }[],
        };

        let currentTheta = 0;
        let targetTheta = 0;
        let isPointerDown = false;
        let pointerMoved = false;
        let dragStartX = 0;
        let dragStartScrollY = 0;
        const pointerNdc = new THREE.Vector2(-99, -99);
        let hoveredArt: (typeof ARTWORKS)[number] | null = null;

        let focusedGroup: any = null;
        let pendingHoverGroup: any = null;
        let pendingHoverSince = 0;
        let focusEngagedAt = 0;
        let focusStartTheta = 0;
        let isReturningToCorridor = false;

        let lastFrameTime = 0;
        let lastPointerMoveTime = 0;
        let lastScrollTime = 0;
        let scrollCooldownUntil = 0;
        let pointerSpeed = 0;
        const lastPointerClient = { x: 0, y: 0 };

        const currentCamPos = new THREE.Vector3();
        const currentLookAt = new THREE.Vector3();
        const desiredCamPos = new THREE.Vector3();
        const desiredLookAt = new THREE.Vector3();
        const camPosVel = new THREE.Vector3();
        const lookAtVel = new THREE.Vector3();
        let cameraPoseInitialized = false;
        let rafId = 0;

        function smoothDampVec3(current: any, target: any, velocity: any, smoothTime: number, dt: number) {
          const safeTime = Math.max(0.0001, smoothTime);
          const omega = 2.0 / safeTime;
          const x = omega * dt;
          const exp = 1.0 / (1.0 + x + 0.48 * x * x + 0.235 * x * x * x);

          const changeX = current.x - target.x;
          const changeY = current.y - target.y;
          const changeZ = current.z - target.z;

          const tempX = (velocity.x + omega * changeX) * dt;
          const tempY = (velocity.y + omega * changeY) * dt;
          const tempZ = (velocity.z + omega * changeZ) * dt;

          velocity.x = (velocity.x - omega * tempX) * exp;
          velocity.y = (velocity.y - omega * tempY) * exp;
          velocity.z = (velocity.z - omega * tempZ) * exp;

          current.x = target.x + (changeX + tempX) * exp;
          current.y = target.y + (changeY + tempY) * exp;
          current.z = target.z + (changeZ + tempZ) * exp;
        }

        function clearImageFocus() {
          if (focusedGroup) {
            isReturningToCorridor = true;
          }
          focusedGroup = null;
          pendingHoverGroup = null;
          pendingHoverSince = 0;
        }

        function computeFrontOnCameraPose(group: any, outPos: any, outLook: any) {
          const art = group.userData.art;
          const artPos = group.position;

          const normalX = art.wall === 'inner' ? Math.cos(art.angle) : -Math.cos(art.angle);
          const normalZ = art.wall === 'inner' ? -Math.sin(art.angle) : Math.sin(art.angle);

          const aspect = window.innerWidth / Math.max(1, window.innerHeight);
          const tanHalfV = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
          const artW = art.height * art.aspect;
          const distForHeight = (art.height * 1.48) / (2 * tanHalfV);
          const distForWidth = (artW * 1.62) / (2 * tanHalfV * aspect);
          const viewDist = Math.min(6.0, Math.max(4.5, Math.max(distForHeight, distForWidth)));

          outPos.set(artPos.x + normalX * viewDist, artPos.y - 0.08, artPos.z + normalZ * viewDist);
          outLook.set(artPos.x, artPos.y - 0.18, artPos.z);
        }

        function seededRand(seed: number) {
          let s = seed % 2147483647;
          if (s <= 0) s += 2147483646;
          return function () {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
          };
        }

        function heightCanvasToNormalCanvas(heightCanvas: HTMLCanvasElement, strength = 2.6) {
          const w = heightCanvas.width;
          const h = heightCanvas.height;
          const hctx = heightCanvas.getContext('2d')!;
          const src = hctx.getImageData(0, 0, w, h).data;

          const normalCanvas = document.createElement('canvas');
          normalCanvas.width = w;
          normalCanvas.height = h;
          const nctx = normalCanvas.getContext('2d')!;
          const dstImg = nctx.createImageData(w, h);
          const dst = dstImg.data;

          const sample = (x: number, y: number) => {
            const wx = (x + w) % w;
            const wy = Math.max(0, Math.min(h - 1, y));
            return src[(wy * w + wx) * 4] / 255;
          };

          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              const tl = sample(x - 1, y - 1);
              const t = sample(x, y - 1);
              const tr = sample(x + 1, y - 1);
              const l = sample(x - 1, y);
              const r = sample(x + 1, y);
              const bl = sample(x - 1, y + 1);
              const b = sample(x, y + 1);
              const br = sample(x + 1, y + 1);

              const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
              const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
              const dz = 1.0;
              const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

              const idx = (y * w + x) * 4;
              dst[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
              dst[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
              dst[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
              dst[idx + 3] = 255;
            }
          }

          nctx.putImageData(dstImg, 0, 0);
          return normalCanvas;
        }

        function createGalleryEnvironment(webglRenderer: any) {
          const pmrem = new THREE.PMREMGenerator(webglRenderer);
          pmrem.compileEquirectangularShader();

          const envScene = new THREE.Scene();
          envScene.background = new THREE.Color(0xd6d2c9);

          const shell = new THREE.Mesh(
            new THREE.BoxGeometry(26, 12, 26),
            new THREE.MeshBasicMaterial({ color: 0xcfcac0, side: THREE.BackSide })
          );
          envScene.add(shell);

          const skylight = new THREE.Mesh(
            new THREE.PlaneGeometry(20, 7),
            new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
          );
          skylight.position.set(0, 5.8, 0);
          skylight.rotation.x = Math.PI / 2;
          envScene.add(skylight);

          [-11.8, 11.8].forEach((sideX) => {
            const bounce = new THREE.Mesh(
              new THREE.PlaneGeometry(20, 6.5),
              new THREE.MeshBasicMaterial({ color: 0xd8d4cc, side: THREE.DoubleSide })
            );
            bounce.position.set(sideX, 0.5, 0);
            bounce.rotation.y = sideX < 0 ? Math.PI / 2 : -Math.PI / 2;
            envScene.add(bounce);

            for (let z = -8; z <= 8; z += 4) {
              const spotOrb = new THREE.Mesh(
                new THREE.PlaneGeometry(1.5, 1.5),
                new THREE.MeshBasicMaterial({ color: 0xfffcf5, side: THREE.DoubleSide })
              );
              spotOrb.position.set(sideX * 0.52, 5.5, z);
              spotOrb.rotation.x = Math.PI / 2;
              envScene.add(spotOrb);
            }
          });

          const floorBounce = new THREE.Mesh(
            new THREE.PlaneGeometry(24, 24),
            new THREE.MeshBasicMaterial({ color: 0xc9a47b, side: THREE.DoubleSide })
          );
          floorBounce.position.set(0, -5.8, 0);
          floorBounce.rotation.x = -Math.PI / 2;
          envScene.add(floorBounce);

          const envRT = pmrem.fromScene(envScene, 0.045);
          pmrem.dispose();
          return envRT.texture;
        }

        function createRealisticPlasterTextures(repeatX: number) {
          const size = 1024;
          const rand = seededRand(4099);

          const albedoCanvas = document.createElement('canvas');
          albedoCanvas.width = size;
          albedoCanvas.height = size;
          const actx = albedoCanvas.getContext('2d')!;

          const heightCanvas = document.createElement('canvas');
          heightCanvas.width = size;
          heightCanvas.height = size;
          const bctx = heightCanvas.getContext('2d')!;

          const roughCanvas = document.createElement('canvas');
          roughCanvas.width = size;
          roughCanvas.height = size;
          const rctx = roughCanvas.getContext('2d')!;

          const wallGrad = actx.createLinearGradient(0, 0, 0, size);
          wallGrad.addColorStop(0.0, '#DDDAD2');
          wallGrad.addColorStop(0.16, '#CBC7BE');
          wallGrad.addColorStop(0.54, '#C2BEB4');
          wallGrad.addColorStop(0.88, '#BCB6AA');
          wallGrad.addColorStop(1.0, '#A9A296');
          actx.fillStyle = wallGrad;
          actx.fillRect(0, 0, size, size);

          bctx.fillStyle = '#808080';
          bctx.fillRect(0, 0, size, size);
          rctx.fillStyle = '#D4D4D4';
          rctx.fillRect(0, 0, size, size);

          for (let i = 0; i < 240; i++) {
            const cx = rand() * size;
            const cy = rand() * size;
            const rx = 50 + rand() * 155;
            const ry = 35 + rand() * 110;
            const isLight = rand() > 0.48;
            const alpha = 0.04 + rand() * 0.07;

            const drawPatch = (ox: number) => {
              const g = actx.createRadialGradient(cx + ox, cy, 4, cx + ox, cy, rx);
              g.addColorStop(0, isLight ? `rgba(242, 239, 232, ${alpha})` : `rgba(128, 123, 114, ${alpha})`);
              g.addColorStop(1, 'rgba(0, 0, 0, 0)');
              actx.fillStyle = g;
              actx.beginPath();
              actx.ellipse(cx + ox, cy, rx, ry, 0, 0, Math.PI * 2);
              actx.fill();

              rctx.fillStyle = isLight ? 'rgba(170, 170, 170, 0.14)' : 'rgba(238, 238, 238, 0.14)';
              rctx.beginPath();
              rctx.ellipse(cx + ox, cy, rx * 0.85, ry * 0.85, 0, 0, Math.PI * 2);
              rctx.fill();
            };

            drawPatch(0);
            if (cx - rx < 0) drawPatch(size);
            if (cx + rx > size) drawPatch(-size);
          }

          for (let i = 0; i < 820; i++) {
            const x = rand() * size;
            const y = rand() * size;
            const len = 36 + rand() * 115;
            const angle = (rand() - 0.5) * 0.9;
            const bright = rand() > 0.5;

            const drawStroke = (ox: number) => {
              actx.save();
              actx.translate(x + ox, y);
              actx.rotate(angle);
              actx.strokeStyle = bright ? 'rgba(246, 244, 238, 0.065)' : 'rgba(116, 111, 102, 0.06)';
              actx.lineWidth = 2 + rand() * 6;
              actx.beginPath();
              actx.moveTo(-len / 2, 0);
              actx.quadraticCurveTo(0, (rand() - 0.5) * 18, len / 2, 0);
              actx.stroke();
              actx.restore();

              bctx.save();
              bctx.translate(x + ox, y);
              bctx.rotate(angle);
              bctx.strokeStyle = bright ? 'rgba(222,222,222,0.14)' : 'rgba(45,45,45,0.14)';
              bctx.lineWidth = 1.6 + rand() * 4.0;
              bctx.beginPath();
              bctx.moveTo(-len / 2, 0);
              bctx.quadraticCurveTo(0, (rand() - 0.5) * 14, len / 2, 0);
              bctx.stroke();
              bctx.restore();
            };

            drawStroke(0);
            if (x < 95) drawStroke(size);
            if (x > size - 95) drawStroke(-size);
          }

          for (let i = 0; i < 18000; i++) {
            const px = rand() * size;
            const py = rand() * size;
            const s = 1 + rand() * 1.4;
            const isLight = rand() > 0.5;
            actx.fillStyle = isLight ? 'rgba(250, 248, 244, 0.055)' : 'rgba(105, 100, 92, 0.055)';
            actx.fillRect(px, py, s, s);
            bctx.fillStyle = isLight ? 'rgba(235,235,235,0.13)' : 'rgba(28,28,28,0.13)';
            bctx.fillRect(px, py, s, s);
          }

          const normalCanvas = heightCanvasToNormalCanvas(heightCanvas, 1.9);

          const configure = (canvas: HTMLCanvasElement, isSRGB: boolean) => {
            const tex = new THREE.CanvasTexture(canvas);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.repeat.set(repeatX, 1);
            if (isSRGB) tex.encoding = THREE.sRGBEncoding;
            if (renderer) tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            return tex;
          };

          return {
            map: configure(albedoCanvas, true),
            normalMap: configure(normalCanvas, false),
            roughnessMap: configure(roughCanvas, false),
          };
        }

        function createRealisticFloorTextures() {
          const w = 1024;
          const h = 1024;
          const rand = seededRand(8821);

          const albedoCanvas = document.createElement('canvas');
          albedoCanvas.width = w;
          albedoCanvas.height = h;
          const actx = albedoCanvas.getContext('2d')!;

          const heightCanvas = document.createElement('canvas');
          heightCanvas.width = w;
          heightCanvas.height = h;
          const bctx = heightCanvas.getContext('2d')!;

          const roughCanvas = document.createElement('canvas');
          roughCanvas.width = w;
          roughCanvas.height = h;
          const rctx = roughCanvas.getContext('2d')!;

          actx.fillStyle = '#C6A077';
          actx.fillRect(0, 0, w, h);
          bctx.fillStyle = '#888888';
          bctx.fillRect(0, 0, w, h);
          rctx.fillStyle = '#5E5E5E';
          rctx.fillRect(0, 0, w, h);

          const plankRows = 12;
          const rowH = h / plankRows;
          const palette = [
            [206, 170, 128],
            [194, 155, 113],
            [214, 180, 139],
            [186, 145, 102],
            [201, 163, 121],
            [190, 150, 108],
          ];

          for (let row = 0; row < plankRows; row++) {
            const y0 = Math.round(row * rowH);
            const y1 = Math.round((row + 1) * rowH);
            const ph = y1 - y0;

            const seamX = Math.floor(((row * 0.37 + 0.18) % 1) * w);
            const segments = [
              { x0: 0, x1: seamX, col: palette[Math.floor(rand() * palette.length)] },
              { x0: seamX, x1: w, col: palette[Math.floor(rand() * palette.length)] },
            ];

            segments.forEach((seg) => {
              const [r, g, b] = seg.col;
              const sw = seg.x1 - seg.x0;
              if (sw <= 0) return;

              const grad = actx.createLinearGradient(seg.x0, y0, seg.x1, y0);
              grad.addColorStop(0, `rgb(${r - 6}, ${g - 5}, ${b - 4})`);
              grad.addColorStop(0.5, `rgb(${r + 5}, ${g + 4}, ${b + 3})`);
              grad.addColorStop(1, `rgb(${r - 4}, ${g - 4}, ${b - 3})`);
              actx.fillStyle = grad;
              actx.fillRect(seg.x0, y0, sw, ph);

              const rv = 78 + Math.floor(rand() * 34);
              rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
              rctx.fillRect(seg.x0, y0, sw, ph);

              actx.save();
              actx.beginPath();
              actx.rect(seg.x0, y0, sw, ph);
              actx.clip();

              bctx.save();
              bctx.beginPath();
              bctx.rect(seg.x0, y0, sw, ph);
              bctx.clip();

              const grainLines = 22;
              const knotX = seg.x0 + rand() * sw;
              const knotY = y0 + (0.2 + rand() * 0.6) * ph;
              const hasKnot = rand() > 0.55;

              for (let gl = 0; gl < grainLines; gl++) {
                const gy = y0 + (gl / grainLines) * ph + (rand() - 0.5) * 4;
                const amp = 1.5 + rand() * 5.2;
                const freq = 0.006 + rand() * 0.011;
                const phase = rand() * Math.PI * 2;
                const dark = rand() > 0.35;

                actx.strokeStyle = dark
                  ? `rgba(110, 74, 40, ${0.08 + rand() * 0.14})`
                  : `rgba(244, 224, 194, ${0.06 + rand() * 0.09})`;
                actx.lineWidth = 0.8 + rand() * 2.2;
                actx.beginPath();
                for (let x = seg.x0; x <= seg.x1; x += 16) {
                  let wy = gy + Math.sin(x * freq + phase) * amp;
                  if (hasKnot) {
                    const dx = x - knotX;
                    const dist = Math.sqrt(dx * dx + (gy - knotY) * (gy - knotY));
                    if (dist < 42) {
                      wy += (gy > knotY ? 1 : -1) * (1 - dist / 42) * 8;
                    }
                  }
                  if (x === seg.x0) actx.moveTo(x, wy);
                  else actx.lineTo(x, wy);
                }
                actx.stroke();

                bctx.strokeStyle = dark ? 'rgba(96,96,96,0.22)' : 'rgba(164,164,164,0.18)';
                bctx.lineWidth = 1.0 + rand() * 1.4;
                bctx.stroke();
              }

              if (hasKnot) {
                const krx = 7 + rand() * 9;
                const kry = 3 + rand() * 4;
                actx.fillStyle = 'rgba(92, 58, 30, 0.38)';
                actx.beginPath();
                actx.ellipse(knotX, knotY, krx, kry, 0, 0, Math.PI * 2);
                actx.fill();
                actx.strokeStyle = 'rgba(72, 44, 22, 0.32)';
                actx.lineWidth = 1.5;
                actx.stroke();
              }

              actx.restore();
              bctx.restore();
            });

            actx.fillStyle = 'rgba(84, 54, 28, 0.42)';
            actx.fillRect(0, y0, w, 2);
            actx.fillStyle = 'rgba(248, 232, 206, 0.2)';
            actx.fillRect(0, y0 + 2, w, 1.5);

            bctx.fillStyle = 'rgba(22, 22, 22, 0.92)';
            bctx.fillRect(0, y0, w, 3);
            rctx.fillStyle = 'rgba(225, 225, 225, 0.9)';
            rctx.fillRect(0, y0, w, 3);

            actx.fillStyle = 'rgba(84, 54, 28, 0.38)';
            actx.fillRect(seamX, y0, 2, ph);
            bctx.fillStyle = 'rgba(25, 25, 25, 0.85)';
            bctx.fillRect(seamX, y0, 2.5, ph);
          }

          const normalCanvas = heightCanvasToNormalCanvas(heightCanvas, 1.65);

          const configureFloor = (canvas: HTMLCanvasElement, isSRGB: boolean) => {
            const tex = new THREE.CanvasTexture(canvas);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(16, 1);
            if (isSRGB) tex.encoding = THREE.sRGBEncoding;
            if (renderer) tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            return tex;
          };

          return {
            map: configureFloor(albedoCanvas, true),
            normalMap: configureFloor(normalCanvas, false),
            roughnessMap: configureFloor(roughCanvas, false),
          };
        }

        function createCurvedFloorGeometry(innerR: number, outerR: number, startAngle: number, endAngle: number, segs: number) {
          const positions: number[] = [];
          const normals: number[] = [];
          const uvs: number[] = [];
          const indices: number[] = [];

          for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = startAngle + t * (endAngle - startAngle);
            const cosA = Math.cos(ang);
            const sinA = Math.sin(ang);

            positions.push(innerR * cosA, 0, -innerR * sinA);
            normals.push(0, 1, 0);
            uvs.push(t, 0);

            positions.push(outerR * cosA, 0, -outerR * sinA);
            normals.push(0, 1, 0);
            uvs.push(t, 1);

            if (i < segs) {
              const base = i * 2;
              indices.push(base, base + 1, base + 2);
              indices.push(base + 1, base + 3, base + 2);
            }
          }

          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
          geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
          geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
          geo.setIndex(indices);
          return geo;
        }

        function createCottonRagNormalMap() {
          const size = 256;
          const rand = seededRand(7723);
          const hCanvas = document.createElement('canvas');
          hCanvas.width = size;
          hCanvas.height = size;
          const ctx = hCanvas.getContext('2d')!;
          ctx.fillStyle = '#808080';
          ctx.fillRect(0, 0, size, size);

          for (let y = 0; y < size; y += 2) {
            for (let x = 0; x < size; x += 2) {
              const v = 116 + Math.floor(rand() * 24);
              ctx.fillStyle = `rgb(${v},${v},${v})`;
              ctx.fillRect(x, y, 2, 2);
            }
          }
          const nCanvas = heightCanvasToNormalCanvas(hCanvas, 1.35);
          const tex = new THREE.CanvasTexture(nCanvas);
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(4, 5);
          return tex;
        }

        function createFloorBounceTexture(artCanvas: HTMLCanvasElement) {
          const sampleC = document.createElement('canvas');
          sampleC.width = 8;
          sampleC.height = 8;
          const sctx = sampleC.getContext('2d')!;
          sctx.drawImage(artCanvas, 0, 0, 8, 8);
          const data = sctx.getImageData(0, 0, 8, 8).data;
          let r = 0,
            g = 0,
            b = 0;
          const count = data.length / 4;
          for (let i = 0; i < data.length; i += 4) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
          }
          r = Math.round((r / count) * 0.45 + 255 * 0.55);
          g = Math.round((g / count) * 0.45 + 234 * 0.55);
          b = Math.round((b / count) * 0.45 + 198 * 0.55);

          const c = document.createElement('canvas');
          c.width = 256;
          c.height = 256;
          const ctx = c.getContext('2d')!;
          const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 122);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.24)`);
          grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.09)`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 256, 256);
          return new THREE.CanvasTexture(c);
        }

        function createSoftGlowTexture(rgbaInner: string, rgbaOuter: string) {
          const c = document.createElement('canvas');
          c.width = 256;
          c.height = 256;
          const ctx = c.getContext('2d')!;
          const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
          g.addColorStop(0, rgbaInner);
          g.addColorStop(0.55, rgbaInner.replace(/[\d.]+\)$/, '0.28)'));
          g.addColorStop(1, rgbaOuter);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 256, 256);
          return new THREE.CanvasTexture(c);
        }

        function createSpotlightConeTexture() {
          const c = document.createElement('canvas');
          c.width = 256;
          c.height = 384;
          const ctx = c.getContext('2d')!;
          ctx.clearRect(0, 0, 256, 384);

          const g = ctx.createRadialGradient(128, 42, 8, 128, 185, 190);
          g.addColorStop(0.0, 'rgba(255, 244, 222, 0.42)');
          g.addColorStop(0.28, 'rgba(255, 232, 198, 0.24)');
          g.addColorStop(0.65, 'rgba(255, 218, 172, 0.08)');
          g.addColorStop(1.0, 'rgba(255, 212, 165, 0)');

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(96, 0);
          ctx.lineTo(160, 0);
          ctx.lineTo(256, 384);
          ctx.lineTo(0, 384);
          ctx.closePath();
          ctx.clip();
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 256, 384);
          ctx.restore();

          return new THREE.CanvasTexture(c);
        }

        function getResponsiveFov() {
          const aspect = window.innerWidth / Math.max(1, window.innerHeight);
          if (aspect < 0.85) return 68;
          if (aspect < 1.15) return 60;
          return 54;
        }

        function initThreeGallery() {
          const canvas = document.getElementById('gallery-canvas') as HTMLCanvasElement;
          scene = new THREE.Scene();
          scene.background = new THREE.Color(0xd5d1c8);
          scene.fog = new THREE.Fog(0xd5d1c8, 34, 86);

          camera = new THREE.PerspectiveCamera(getResponsiveFov(), window.innerWidth / window.innerHeight, 0.1, 140);

          renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            powerPreference: 'high-performance',
          });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.outputEncoding = THREE.sRGBEncoding;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.06;
          renderer.physicallyCorrectLights = false;

          try {
            scene.environment = createGalleryEnvironment(renderer);
          } catch (envErr) {
            console.warn('Environment map fallback:', envErr);
          }

          raycaster = new THREE.Raycaster();

          const ambient = new THREE.AmbientLight(0xfffcf5, 0.56);
          scene.add(ambient);

          const hemi = new THREE.HemisphereLight(0xffffff, 0xc9a882, 0.62);
          scene.add(hemi);

          const galleryLightAngles = [0.06, 0.36, 0.66, 0.96, 1.26, 1.56, 1.86, 2.16, 2.46];
          galleryLightAngles.forEach((ang) => {
            const lx = R_CAM * Math.cos(ang);
            const lz = -R_CAM * Math.sin(ang);
            const ptLight = new THREE.PointLight(0xfff6ea, 0.72, 32, 1.45);
            ptLight.position.set(lx, WALL_HEIGHT - 0.65, lz);
            scene.add(ptLight);
          });

          const innerPlaster = createRealisticPlasterTextures(18);
          const outerPlaster = createRealisticPlasterTextures(24);

          const innerGeo = new THREE.CylinderGeometry(R_INNER, R_INNER, WALL_HEIGHT, 180, 1, true);
          const innerMat = new THREE.MeshStandardMaterial({
            map: innerPlaster.map,
            normalMap: innerPlaster.normalMap,
            normalScale: new THREE.Vector2(0.75, 0.75),
            roughnessMap: innerPlaster.roughnessMap,
            roughness: 0.88,
            metalness: 0.02,
            envMapIntensity: 0.5,
            side: THREE.FrontSide,
          });
          const innerWall = new THREE.Mesh(innerGeo, innerMat);
          innerWall.position.y = WALL_HEIGHT / 2;
          scene.add(innerWall);

          const outerGeo = new THREE.CylinderGeometry(R_OUTER, R_OUTER, WALL_HEIGHT, 180, 1, true);
          const outerMat = new THREE.MeshStandardMaterial({
            map: outerPlaster.map,
            normalMap: outerPlaster.normalMap,
            normalScale: new THREE.Vector2(0.75, 0.75),
            roughnessMap: outerPlaster.roughnessMap,
            roughness: 0.88,
            metalness: 0.02,
            envMapIntensity: 0.5,
            side: THREE.BackSide,
          });
          const outerWall = new THREE.Mesh(outerGeo, outerMat);
          outerWall.position.y = WALL_HEIGHT / 2;
          scene.add(outerWall);

          const whiteBaseboardMat = new THREE.MeshStandardMaterial({
            color: 0xf6f4ee,
            roughness: 0.34,
            metalness: 0.02,
            envMapIntensity: 0.65,
            side: THREE.DoubleSide,
          });
          const soffitMat = new THREE.MeshStandardMaterial({
            color: 0xe6e3dc,
            roughness: 0.72,
            metalness: 0.02,
            envMapIntensity: 0.55,
            side: THREE.DoubleSide,
          });
          const coveGlowMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide,
          });
          const blackTrackMat = new THREE.MeshStandardMaterial({
            color: 0x1b1c1f,
            roughness: 0.34,
            metalness: 0.78,
            envMapIntensity: 1.0,
            side: THREE.DoubleSide,
          });

          const innerBaseboard = new THREE.Mesh(
            new THREE.CylinderGeometry(R_INNER + 0.08, R_INNER + 0.08, 0.32, 180, 1, true),
            whiteBaseboardMat
          );
          innerBaseboard.position.y = 0.16;
          scene.add(innerBaseboard);

          const innerBaseTopLip = new THREE.Mesh(new THREE.RingGeometry(R_INNER, R_INNER + 0.085, 180), whiteBaseboardMat);
          innerBaseTopLip.rotation.x = -Math.PI / 2;
          innerBaseTopLip.position.y = 0.32;
          scene.add(innerBaseTopLip);

          const outerBaseboard = new THREE.Mesh(
            new THREE.CylinderGeometry(R_OUTER - 0.08, R_OUTER - 0.08, 0.32, 180, 1, true),
            whiteBaseboardMat
          );
          outerBaseboard.position.y = 0.16;
          scene.add(outerBaseboard);

          const outerBaseTopLip = new THREE.Mesh(new THREE.RingGeometry(R_OUTER - 0.085, R_OUTER, 180), whiteBaseboardMat);
          outerBaseTopLip.rotation.x = -Math.PI / 2;
          outerBaseTopLip.position.y = 0.32;
          scene.add(outerBaseTopLip);

          const coveDropHeight = 0.62;
          const innerSoffitEdgeR = R_INNER + 0.95;
          const outerSoffitEdgeR = R_OUTER - 1.35;

          const innerSoffitLedge = new THREE.Mesh(new THREE.RingGeometry(R_INNER - 0.1, innerSoffitEdgeR, 180), soffitMat);
          innerSoffitLedge.rotation.x = Math.PI / 2;
          innerSoffitLedge.position.y = WALL_HEIGHT - coveDropHeight;
          scene.add(innerSoffitLedge);

          const outerSoffitLedge = new THREE.Mesh(new THREE.RingGeometry(outerSoffitEdgeR, R_OUTER + 0.1, 180), soffitMat);
          outerSoffitLedge.rotation.x = Math.PI / 2;
          outerSoffitLedge.position.y = WALL_HEIGHT - coveDropHeight;
          scene.add(outerSoffitLedge);

          const innerSoffitRiser = new THREE.Mesh(
            new THREE.CylinderGeometry(innerSoffitEdgeR, innerSoffitEdgeR, coveDropHeight + 0.25, 180, 1, true),
            soffitMat
          );
          innerSoffitRiser.position.y = WALL_HEIGHT - coveDropHeight / 2 + 0.12;
          scene.add(innerSoffitRiser);

          const outerSoffitRiser = new THREE.Mesh(
            new THREE.CylinderGeometry(outerSoffitEdgeR, outerSoffitEdgeR, coveDropHeight + 0.25, 180, 1, true),
            soffitMat
          );
          outerSoffitRiser.position.y = WALL_HEIGHT - coveDropHeight / 2 + 0.12;
          scene.add(outerSoffitRiser);

          const outerCoveLightBand = new THREE.Mesh(
            new THREE.RingGeometry(outerSoffitEdgeR - 0.45, outerSoffitEdgeR + 0.02, 180),
            coveGlowMat
          );
          outerCoveLightBand.rotation.x = Math.PI / 2;
          outerCoveLightBand.position.y = WALL_HEIGHT - coveDropHeight + 0.16;
          scene.add(outerCoveLightBand);

          const innerCoveLightBand = new THREE.Mesh(
            new THREE.RingGeometry(innerSoffitEdgeR - 0.02, innerSoffitEdgeR + 0.4, 180),
            coveGlowMat
          );
          innerCoveLightBand.rotation.x = Math.PI / 2;
          innerCoveLightBand.position.y = WALL_HEIGHT - coveDropHeight + 0.16;
          scene.add(innerCoveLightBand);

          const ceilingGeo = new THREE.RingGeometry(R_INNER - 0.3, R_OUTER + 0.3, 180);
          const ceilingMat = new THREE.MeshStandardMaterial({
            color: 0xe9e6df,
            roughness: 0.85,
            metalness: 0.02,
            side: THREE.DoubleSide,
          });
          const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
          ceiling.rotation.x = Math.PI / 2;
          ceiling.position.y = WALL_HEIGHT + 0.24;
          scene.add(ceiling);

          const trackRailRadii = [R_INNER + 2.15, R_OUTER - 2.35];
          trackRailRadii.forEach((railRadius) => {
            const trackRail = new THREE.Mesh(
              new THREE.CylinderGeometry(railRadius, railRadius, 0.065, 180, 1, true),
              blackTrackMat
            );
            trackRail.position.y = WALL_HEIGHT - 0.72;
            scene.add(trackRail);

            for (let a = -0.1; a <= 2.7; a += 0.38) {
              const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.96, 8), blackTrackMat);
              rod.position.set(railRadius * Math.cos(a), WALL_HEIGHT - 0.24, -railRadius * Math.sin(a));
              scene.add(rod);
            }
          });

          const floorTex = createRealisticFloorTextures();
          const floorGeo = createCurvedFloorGeometry(R_INNER - 0.3, R_OUTER + 0.3, -0.45, 3.35, 220);
          const floorMat = new THREE.MeshPhysicalMaterial({
            map: floorTex.map,
            normalMap: floorTex.normalMap,
            normalScale: new THREE.Vector2(0.42, 0.42),
            roughnessMap: floorTex.roughnessMap,
            roughness: 0.44,
            metalness: 0.02,
            clearcoat: 0.34,
            clearcoatRoughness: 0.24,
            envMapIntensity: 0.95,
            side: THREE.DoubleSide,
          });
          const floor = new THREE.Mesh(floorGeo, floorMat);
          floor.position.y = 0;
          scene.add(floor);

          const shadowTex = createSoftGlowTexture('rgba(28, 25, 22, 0.46)', 'rgba(28, 25, 22, 0)');
          const spotlightTex = createSpotlightConeTexture();
          const cottonNormalTex = createCottonRagNormalMap();

          const blackFrameMat = new THREE.MeshStandardMaterial({
            color: 0x1b1c1f,
            roughness: 0.42,
            metalness: 0.18,
            envMapIntensity: 0.95,
          });
          const blackFrameInnerMat = new THREE.MeshStandardMaterial({
            color: 0x111214,
            roughness: 0.58,
            metalness: 0.1,
          });
          const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.055,
            roughness: 0.05,
            metalness: 0.05,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            envMapIntensity: 1.35,
            depthWrite: false,
          });
          const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xfff8ea });

          ARTWORKS.forEach((art, idx) => {
            const group = new THREE.Group();
            const h = art.height;
            const w = h * art.aspect;

            const radius = art.wall === 'inner' ? R_INNER + 0.14 : R_OUTER - 0.14;
            const px = radius * Math.cos(art.angle);
            const pz = -radius * Math.sin(art.angle);
            const py = 3.72;

            group.position.set(px, py, pz);
            if (art.wall === 'inner') {
              group.lookAt(px * 2, py, pz * 2);
            } else {
              group.lookAt(0, py, 0);
            }

            const washMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(w * 2.0, h * 1.9),
              new THREE.MeshBasicMaterial({
                map: spotlightTex,
                transparent: true,
                opacity: 0.42,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
              })
            );
            washMesh.position.set(0, 0.65, -0.11);
            group.add(washMesh);

            const trackR = art.wall === 'inner' ? R_INNER + 2.15 : R_OUTER - 2.35;
            const trackStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), blackTrackMat);
            trackStem.position.set(trackR * Math.cos(art.angle), WALL_HEIGHT - 0.82, -trackR * Math.sin(art.angle));
            scene.add(trackStem);

            const trackCan = new THREE.Group();
            trackCan.position.set(trackR * Math.cos(art.angle), WALL_HEIGHT - 0.94, -trackR * Math.sin(art.angle));
            const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 0.28, 14), blackTrackMat);
            canBody.rotation.x = Math.PI / 2;
            trackCan.add(canBody);
            const canLens = new THREE.Mesh(new THREE.CircleGeometry(0.066, 14), lampGlowMat);
            canLens.position.z = 0.145;
            trackCan.add(canLens);
            trackCan.lookAt(px, py + 0.15, pz);
            scene.add(trackCan);

            const outerShadowMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(w + 0.65, h + 0.65),
              new THREE.MeshBasicMaterial({
                map: shadowTex,
                transparent: true,
                opacity: 0.72,
                depthWrite: false,
              })
            );
            outerShadowMesh.position.set(0.06, -0.14, -0.09);
            group.add(outerShadowMesh);

            const frameDepth = 0.16;
            const railThick = 0.085;
            const outerW = w + railThick * 2;
            const outerH = h + railThick * 2;

            const backBoard = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, h + 0.02, 0.03), blackFrameInnerMat);
            backBoard.position.z = 0.005;
            group.add(backBoard);

            const topRail = new THREE.Mesh(
              new THREE.BoxGeometry(outerW, railThick, frameDepth),
              [blackFrameInnerMat, blackFrameInnerMat, blackFrameMat, blackFrameInnerMat, blackFrameMat, blackFrameInnerMat]
            );
            topRail.position.set(0, outerH / 2 - railThick / 2, frameDepth / 2 - 0.01);
            group.add(topRail);

            const bottomRail = new THREE.Mesh(
              new THREE.BoxGeometry(outerW, railThick, frameDepth),
              [blackFrameInnerMat, blackFrameInnerMat, blackFrameInnerMat, blackFrameMat, blackFrameMat, blackFrameInnerMat]
            );
            bottomRail.position.set(0, -outerH / 2 + railThick / 2, frameDepth / 2 - 0.01);
            group.add(bottomRail);

            const leftRail = new THREE.Mesh(
              new THREE.BoxGeometry(railThick, outerH - railThick * 2, frameDepth),
              [blackFrameInnerMat, blackFrameMat, blackFrameInnerMat, blackFrameInnerMat, blackFrameMat, blackFrameInnerMat]
            );
            leftRail.position.set(-outerW / 2 + railThick / 2, 0, frameDepth / 2 - 0.01);
            group.add(leftRail);

            const rightRail = new THREE.Mesh(
              new THREE.BoxGeometry(railThick, outerH - railThick * 2, frameDepth),
              [blackFrameMat, blackFrameInnerMat, blackFrameInnerMat, blackFrameInnerMat, blackFrameMat, blackFrameInnerMat]
            );
            rightRail.position.set(outerW / 2 - railThick / 2, 0, frameDepth / 2 - 0.01);
            group.add(rightRail);

            const artCanvas = artworkCanvases.get(art.id)!;
            const artTex = new THREE.CanvasTexture(artCanvas);
            artTex.encoding = THREE.sRGBEncoding;
            artTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            artworkTextures.set(art.id, artTex);

            const artMat = new THREE.MeshStandardMaterial({
              map: artTex,
              emissive: new THREE.Color(0xffffff),
              emissiveMap: artTex,
              emissiveIntensity: 0.34,
              normalMap: cottonNormalTex,
              normalScale: new THREE.Vector2(0.12, 0.12),
              roughness: 0.78,
              metalness: 0.0,
              envMapIntensity: 0.25,
            });

            const artMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artMat);
            artMesh.position.z = 0.036;
            artMesh.userData = { artId: art.id, index: idx };
            group.add(artMesh);

            clickableMeshes.push(artMesh);

            const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.01, h - 0.01), glassMat);
            glassPane.position.z = frameDepth - 0.032;
            glassPane.raycast = () => {};
            group.add(glassPane);

            const bounceR = art.wall === 'inner' ? R_INNER + 1.55 : R_OUTER - 1.55;
            const floorBounceMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(w * 1.45, 2.3),
              new THREE.MeshBasicMaterial({
                map: createFloorBounceTexture(artCanvas),
                transparent: true,
                opacity: 0.45,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
              })
            );
            floorBounceMesh.rotation.x = -Math.PI / 2;
            floorBounceMesh.rotation.z = art.angle;
            floorBounceMesh.position.set(bounceR * Math.cos(art.angle), 0.012, -bounceR * Math.sin(art.angle));
            scene.add(floorBounceMesh);

            const placardTex = new THREE.CanvasTexture(buildWallPlacardCanvas(art));
            placardTex.encoding = THREE.sRGBEncoding;
            const placardW = Math.min(w * 0.92, 2.25);
            const placardH = placardW * (180 / 512);
            const placardMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(placardW, placardH),
              new THREE.MeshBasicMaterial({
                map: placardTex,
                transparent: true,
                depthWrite: false,
              })
            );
            placardMesh.position.set(-outerW / 2 + placardW / 2, -outerH / 2 - 0.44, -0.02);
            group.add(placardMesh);

            const sideCardTex = new THREE.CanvasTexture(buildMuseumSideCardCanvas(art));
            sideCardTex.encoding = THREE.sRGBEncoding;
            const sideCardW = 0.42;
            const sideCardH = 0.28;
            const sideCardMesh = new THREE.Mesh(
              new THREE.BoxGeometry(sideCardW, sideCardH, 0.02),
              new THREE.MeshStandardMaterial({
                map: sideCardTex,
                roughness: 0.82,
                metalness: 0.0,
              })
            );
            sideCardMesh.position.set(outerW / 2 + 0.34, -outerH * 0.24, -0.02);
            group.add(sideCardMesh);

            group.userData = {
              art,
              baseScale: 1,
              currentScale: 1,
              artMesh,
            };

            scene.add(group);
            paintingGroups.push(group);
          });
        }

        // =======================================================================
        // 4. SCROLL, DRAG, HOVER & CLICK INTERACTIONS
        // =======================================================================
        function getMaxScroll() {
          const track = document.getElementById('scroll-track');
          if (!track) return 1;
          return Math.max(1, track.offsetHeight - window.innerHeight);
        }

        function syncTargetThetaFromScroll() {
          if (state.mode !== 'gallery' || state.activeArtId) return;
          const p = Math.min(1, Math.max(0, window.scrollY / getMaxScroll()));
          targetTheta = MIN_THETA + p * (MAX_THETA - MIN_THETA);
        }

        function scrollToTheta(theta: number) {
          clearImageFocus();
          lastScrollTime = performance.now();
          scrollCooldownUntil = lastScrollTime + 500;
          const clamped = Math.min(MAX_THETA, Math.max(MIN_THETA, theta));
          const p = (clamped - MIN_THETA) / (MAX_THETA - MIN_THETA);
          window.scrollTo({
            top: p * getMaxScroll(),
            behavior: 'smooth',
          });
        }

        function updateNearestArtworkHUD() {
          const lookAngle = currentTheta + 0.24;
          let bestIdx = 0;
          let bestDist = Infinity;
          ARTWORKS.forEach((art, idx) => {
            const d = Math.abs(art.angle - lookAngle);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });

          if (bestIdx !== state.nearestIndex) {
            state.nearestIndex = bestIdx;
            const art = ARTWORKS[bestIdx];
            const tag = document.getElementById('nearest-art-tag');
            if (tag) {
              tag.textContent = `${String(bestIdx + 1).padStart(2, '0')} / ${ARTWORKS.length} · ${art.title}`;
            }
          }
        }

        function animateLoop(now?: number) {
          if (disposed) return;
          rafId = requestAnimationFrame(animateLoop);

          const timestamp = typeof now === 'number' ? now : performance.now();
          const dt = lastFrameTime
            ? Math.min(0.05, Math.max(0.001, (timestamp - lastFrameTime) / 1000))
            : 1 / 60;
          lastFrameTime = timestamp;

          pointerSpeed *= Math.exp(-12 * dt);

          // Keep fixed hero HUD non-interactive once user scrolls past the gallery into page sections
          const hudEl = document.getElementById('gallery-hud');
          const pastGallery = window.scrollY > getMaxScroll() + 24;
          if (hudEl) {
            hudEl.style.opacity = pastGallery ? '0' : '1';
            hudEl.style.pointerEvents = pastGallery ? 'none' : '';
          }

          if (state.mode === 'gallery' && !state.activeArtId) {
            syncTargetThetaFromScroll();

            if (
              focusedGroup &&
              ((isPointerDown && pointerMoved) || Math.abs(targetTheta - focusStartTheta) > 0.005)
            ) {
              clearImageFocus();
              lastScrollTime = timestamp;
              scrollCooldownUntil = timestamp + 480;
            }

            const thetaAlpha = 1 - Math.exp(-5.8 * dt);
            currentTheta += (targetTheta - currentTheta) * thetaAlpha;

            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObjects(clickableMeshes, false);
            const validHit = !isPointerDown && !pastGallery && hits.length > 0 && hits[0].distance < 22 ? hits[0] : null;
            const hitGroup = validHit
              ? paintingGroups.find((g) => g.userData.art.id === validHit.object.userData.artId)
              : null;

            const canTriggerFocus =
              !isPointerDown &&
              !pastGallery &&
              timestamp > scrollCooldownUntil &&
              lastPointerMoveTime > lastScrollTime;

            const dwellMs = focusedGroup ? 160 : 200;

            if (hitGroup) {
              if (focusedGroup === hitGroup) {
                pendingHoverGroup = null;
                pendingHoverSince = 0;
              } else if (canTriggerFocus) {
                if (pendingHoverGroup !== hitGroup || pointerSpeed > 1.2) {
                  pendingHoverGroup = hitGroup;
                  pendingHoverSince = timestamp;
                } else if (timestamp - pendingHoverSince >= dwellMs) {
                  focusedGroup = hitGroup;
                  pendingHoverGroup = null;
                  pendingHoverSince = 0;
                  focusEngagedAt = timestamp;
                  focusStartTheta = targetTheta;
                  isReturningToCorridor = false;
                }
              }
            } else {
              pendingHoverGroup = null;
              pendingHoverSince = 0;
            }

            if (focusedGroup) {
              computeFrontOnCameraPose(focusedGroup, desiredCamPos, desiredLookAt);
            } else {
              const baseCamY = 3.55;
              const camX = R_CAM * Math.cos(currentTheta);
              const camZ = -R_CAM * Math.sin(currentTheta);
              desiredCamPos.set(camX, baseCamY, camZ);

              const lookTheta = currentTheta + 0.34;
              const lookX = R_CAM * Math.cos(lookTheta);
              const lookZ = -R_CAM * Math.sin(lookTheta);
              desiredLookAt.set(lookX, baseCamY, lookZ);
            }

            if (!cameraPoseInitialized) {
              currentCamPos.copy(desiredCamPos);
              currentLookAt.copy(desiredLookAt);
              camPosVel.set(0, 0, 0);
              lookAtVel.set(0, 0, 0);
              cameraPoseInitialized = true;
            } else if (focusedGroup) {
              smoothDampVec3(currentCamPos, desiredCamPos, camPosVel, 0.36, dt);
              smoothDampVec3(currentLookAt, desiredLookAt, lookAtVel, 0.32, dt);
            } else if (isReturningToCorridor) {
              smoothDampVec3(currentCamPos, desiredCamPos, camPosVel, 0.28, dt);
              smoothDampVec3(currentLookAt, desiredLookAt, lookAtVel, 0.25, dt);

              if (
                currentCamPos.distanceTo(desiredCamPos) < 0.025 &&
                currentLookAt.distanceTo(desiredLookAt) < 0.025
              ) {
                currentCamPos.copy(desiredCamPos);
                currentLookAt.copy(desiredLookAt);
                camPosVel.set(0, 0, 0);
                lookAtVel.set(0, 0, 0);
                isReturningToCorridor = false;
              }
            } else {
              currentCamPos.copy(desiredCamPos);
              currentLookAt.copy(desiredLookAt);
            }

            camera.position.copy(currentCamPos);
            camera.lookAt(currentLookAt);
            camera.updateMatrixWorld();

            const canvasEl = document.getElementById('gallery-canvas');
            const pillEl = document.getElementById('hover-art-pill');
            const pillLabel = document.getElementById('hover-art-label');
            const activeDisplayGroup = focusedGroup || hitGroup;
            hoveredArt = activeDisplayGroup ? activeDisplayGroup.userData.art : null;

            if (canvasEl) {
              if (hitGroup && !isPointerDown) {
                canvasEl.classList.add('is-hovering-art');
              } else {
                canvasEl.classList.remove('is-hovering-art');
              }
            }

            if (pillEl && pillLabel) {
              if (hoveredArt && !isPointerDown && !pastGallery) {
                pillLabel.textContent = `${hoveredArt.artist} — ${hoveredArt.title}`;
                pillEl.classList.remove('opacity-0', 'scale-95');
                pillEl.classList.add('opacity-100', 'scale-100');
              } else {
                pillEl.classList.add('opacity-0', 'scale-95');
                pillEl.classList.remove('opacity-100', 'scale-100');
              }
            }

            const scaleAlpha = 1 - Math.exp(-9 * dt);
            paintingGroups.forEach((grp) => {
              const isHovered = hoveredArt && grp.userData.art.id === hoveredArt.id;
              const targetScale = isHovered ? 1.028 : 1.0;
              grp.userData.currentScale += (targetScale - grp.userData.currentScale) * scaleAlpha;
              grp.scale.setScalar(grp.userData.currentScale);
            });

            if (dustPoints) {
              dustPoints.rotation.y += dt * 0.0022;
              dustPoints.position.y = Math.sin(timestamp * 0.00045) * 0.08;
            }

            updateNearestArtworkHUD();
            renderer.render(scene, camera);
          }
        }

        // =======================================================================
        // 5. FORMATTERS, LIST VIEW, ART PAGE & COLLECTOR'S BAG
        // =======================================================================
        function formatPrice(baseUsd: number, sizeKey = 'small') {
          const curr = CURRENCIES[state.currency];
          const mult = SIZE_MULTIPLIERS[sizeKey].mult;
          const val = Math.round(baseUsd * mult * curr.rate);
          return `${curr.symbol}${val.toLocaleString()}`;
        }

        let toastTimer: any = null;
        function showToast(msg: string) {
          const el = document.getElementById('toast-banner');
          const txt = document.getElementById('toast-message');
          if (!el || !txt) return;
          txt.textContent = msg;
          el.classList.remove('opacity-0', 'translate-y-3');
          el.classList.add('opacity-100', 'translate-y-0');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            el.classList.add('opacity-0', 'translate-y-3');
            el.classList.remove('opacity-100', 'translate-y-0');
          }, 2400);
        }

        function updateHeaderBadges() {
          const favBadge = document.getElementById('fav-badge');
          const bagBadge = document.getElementById('bag-badge');
          if (favBadge) {
            if (state.favorites.size > 0) {
              favBadge.textContent = String(state.favorites.size);
              favBadge.classList.remove('hidden');
            } else {
              favBadge.classList.add('hidden');
            }
          }

          const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
          if (bagBadge) {
            if (totalQty > 0) {
              bagBadge.textContent = String(totalQty);
              bagBadge.classList.remove('hidden');
            } else {
              bagBadge.classList.add('hidden');
            }
          }
        }

        function setGalleryMode(nextMode: 'gallery' | 'list') {
          state.mode = nextMode;
          const listEl = document.getElementById('list-view');
          const hudEl = document.getElementById('gallery-hud');
          const btnGallery = document.getElementById('toggle-gallery-btn');
          const btnList = document.getElementById('toggle-list-btn');
          if (!listEl || !hudEl || !btnGallery || !btnList) return;

          if (nextMode === 'list') {
            listEl.classList.remove('hidden');
            hudEl.classList.add('hidden');
            btnList.classList.add('bg-[#2A2E47]', 'text-[#FBF7EE]');
            btnList.classList.remove('text-[#6E665C]');
            btnGallery.classList.remove('bg-[#2A2E47]', 'text-[#FBF7EE]');
            btnGallery.classList.add('text-[#6E665C]');
            renderListView();
          } else {
            listEl.classList.add('hidden');
            hudEl.classList.remove('hidden');
            btnGallery.classList.add('bg-[#2A2E47]', 'text-[#FBF7EE]');
            btnGallery.classList.remove('text-[#6E665C]');
            btnList.classList.remove('bg-[#2A2E47]', 'text-[#FBF7EE]');
            btnList.classList.add('text-[#6E665C]');
          }
        }

        function renderListView() {
          const grid = document.getElementById('list-grid');
          const countLabel = document.getElementById('list-count-label');
          if (!grid || !countLabel) return;
          const q = state.searchQuery.trim().toLowerCase();
          const filtered = ARTWORKS.filter(
            (a) =>
              !q ||
              a.title.toLowerCase().includes(q) ||
              a.artist.toLowerCase().includes(q) ||
              a.origin.toLowerCase().includes(q)
          );

          countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'WORK' : 'WORKS'}`;
          grid.innerHTML = '';

          if (filtered.length === 0) {
            grid.innerHTML = `
              <div class="col-span-full py-20 text-center text-[#7C756A]">
                <p class="font-serif-editorial text-2xl text-[#222538]">No matching paintings found.</p>
                <p class="mt-2 text-xs font-mono-label uppercase tracking-[0.1em]">Try searching for "Lemon", "Orange", or "Juno".</p>
              </div>
            `;
            return;
          }

          filtered.forEach((art) => {
            const card = document.createElement('article');
            card.className = 'group cursor-pointer flex flex-col';
            card.addEventListener('click', () => openArtPage(art.id));

            const frameWrap = document.createElement('div');
            frameWrap.className =
              'rounded-xl bg-[#EFE6D6] p-6 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1.5 border border-[#2A2E47]/[0.06]';

            const oakShell = document.createElement('div');
            oakShell.className = 'art-frame-oak p-2.5 rounded-[2px]';

            const thumb = document.createElement('canvas');
            thumb.width = Math.round(416 * art.aspect);
            thumb.height = 416;
            thumb.className = 'block w-full h-auto max-w-[205px]';
            thumb.getContext('2d')!.drawImage(artworkCanvases.get(art.id)!, 0, 0, thumb.width, thumb.height);

            oakShell.appendChild(thumb);
            frameWrap.appendChild(oakShell);

            const meta = document.createElement('div');
            meta.className = 'mt-4 flex items-start justify-between gap-3';
            meta.innerHTML = `
              <div>
                <h3 class="font-serif-editorial text-xl font-bold text-[#222538] leading-tight group-hover:underline underline-offset-4">${art.artist}</h3>
                <p class="font-serif-editorial italic text-lg text-[#665F56] leading-snug">${art.title}</p>
                <p class="mt-1 font-mono-label text-[10px] tracking-[0.12em] uppercase text-[#8E867A]">${art.year} · ${art.type}</p>
              </div>
              <span class="text-xs font-semibold text-[#2A2E47] mt-1">${formatPrice(art.basePrice, 'small')}</span>
            `;

            card.appendChild(frameWrap);
            card.appendChild(meta);
            grid.appendChild(card);
          });
        }

        function applyFrameStyle(frameKey: string) {
          state.selectedFrame = frameKey;
          const shell = document.getElementById('art-frame-shell');
          if (shell) {
            shell.classList.remove(
              'art-frame-black',
              'art-frame-oak',
              'art-frame-walnut',
              'art-frame-white',
              'art-frame-none'
            );
            shell.classList.add(`art-frame-${frameKey}`);
          }

          document.querySelectorAll('.frame-choice-btn').forEach((btn) => {
            const el = btn as HTMLElement;
            const active = el.dataset.frame === frameKey;
            el.className = `frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
              active ? 'bg-[#2A2E47] text-[#FBF7EE]' : 'bg-[#EFE7D8] text-[#4E4840] hover:bg-[#E5DAC6]'
            }`;
          });
        }

        function applySizeStyle(sizeKey: string) {
          state.selectedSize = sizeKey;
          const art = ARTWORKS.find((a) => a.id === state.activeArtId);
          const priceEl = document.getElementById('art-price');
          if (art && priceEl) {
            priceEl.textContent = formatPrice(art.basePrice, sizeKey);
          }

          document.querySelectorAll('.size-choice-btn').forEach((btn) => {
            const el = btn as HTMLElement;
            const active = el.dataset.size === sizeKey;
            el.className = `size-choice-btn p-3 rounded-xl border text-left transition-all cursor-pointer ${
              active
                ? 'border-[#2A2E47] bg-[#2A2E47] text-[#FBF7EE]'
                : 'border-[#2A2E47]/15 bg-white/70 text-[#222538] hover:border-[#2A2E47]/40'
            }`;
          });
        }

        function syncSaveButtonUI(artId: string) {
          const saved = state.favorites.has(artId);
          const icon = document.getElementById('art-save-icon');
          const txt = document.getElementById('art-save-text');
          if (icon) {
            icon.setAttribute('fill', saved ? '#D95D39' : 'none');
            icon.setAttribute('stroke', saved ? '#D95D39' : 'currentColor');
          }
          if (txt) txt.textContent = saved ? 'Saved' : 'Save';
        }

        function openArtPage(artId: string) {
          const idx = ARTWORKS.findIndex((a) => a.id === artId);
          if (idx === -1) return;
          const art = ARTWORKS[idx];
          clearImageFocus();
          state.activeArtId = artId;
          state.isZoomed = false;

          const page = document.getElementById('art-page');
          if (page) page.classList.remove('hidden');

          const detailCanvas = document.getElementById('art-detail-canvas') as HTMLCanvasElement | null;
          if (detailCanvas) {
            detailCanvas.width = Math.round(1040 * art.aspect);
            detailCanvas.height = 1040;
            detailCanvas.style.transform = 'scale(1)';
            const dctx = detailCanvas.getContext('2d')!;
            dctx.clearRect(0, 0, detailCanvas.width, detailCanvas.height);
            dctx.drawImage(artworkCanvases.get(art.id)!, 0, 0, detailCanvas.width, detailCanvas.height);
          }

          const setText = (id: string, text: string) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
          };

          setText('art-breadcrumb', `CITRUS SEASON / PLATE ${String(idx + 1).padStart(2, '0')} OF ${ARTWORKS.length}`);
          setText('art-edition-badge', `${art.year} · SIGNED EDITION OF 50`);
          setText('art-artist-name', art.artist);
          setText('art-title', art.title);
          setText('art-description', art.description);
          setText('art-remaining', `${art.remaining} / 50 REMAINING`);
          setText('art-medium', art.medium);
          setText(
            'art-wall-pos',
            `${art.wall === 'inner' ? 'Inner Curved Wall' : 'Outer Curved Wall'} · Alcove ${String(idx + 1).padStart(2, '0')}`
          );
          setText('art-origin', art.origin);

          applyFrameStyle(state.selectedFrame);
          applySizeStyle(state.selectedSize);
          syncSaveButtonUI(art.id);

          const relatedEl = document.getElementById('art-related-row');
          if (relatedEl) {
            relatedEl.innerHTML = '';
            const others = ARTWORKS.filter((a) => a.id !== art.id).slice(0, 4);
            others.forEach((other) => {
              const item = document.createElement('button');
              item.type = 'button';
              item.className = 'group text-left cursor-pointer';
              item.addEventListener('click', () => openArtPage(other.id));

              const box = document.createElement('div');
              box.className =
                'rounded-xl bg-[#F2E9D9] p-4 flex items-center justify-center border border-[#2A2E47]/[0.06] group-hover:-translate-y-1 transition-transform';
              const c = document.createElement('canvas');
              c.width = 220;
              c.height = 286;
              c.className = 'block w-full max-w-[125px] h-auto shadow-md';
              c.getContext('2d')!.drawImage(artworkCanvases.get(other.id)!, 0, 0, 220, 286);
              box.appendChild(c);

              const caption = document.createElement('div');
              caption.className = 'mt-2.5';
              caption.innerHTML = `
                <div class="font-serif-editorial text-base font-bold text-[#222538] leading-tight">${other.artist}</div>
                <div class="font-serif-editorial italic text-sm text-[#6E665C]">${other.title}</div>
              `;
              item.appendChild(box);
              item.appendChild(caption);
              relatedEl.appendChild(item);
            });
          }
        }

        function closeArtPage() {
          state.activeArtId = null;
          const page = document.getElementById('art-page');
          if (page) page.classList.add('hidden');
        }

        function openDrawer(type: 'bag' | 'favorites' | 'info') {
          const backdrop = document.getElementById('drawer-backdrop');
          const title = document.getElementById('drawer-title');
          const body = document.getElementById('drawer-body');
          const footer = document.getElementById('drawer-footer');
          if (!backdrop || !title || !body || !footer) return;
          backdrop.classList.remove('hidden');

          if (type === 'bag') {
            title.textContent = "Collector's Bag";
            if (state.bag.length === 0) {
              body.innerHTML = `
                <div class="py-12 text-center text-[#7C756A]">
                  <p class="font-serif-editorial text-2xl text-[#222538]">Your bag is currently empty.</p>
                  <p class="mt-2 text-xs leading-relaxed">Click any painting in the curved gallery to inspect editions and framing options.</p>
                </div>
              `;
              footer.innerHTML = '';
              return;
            }

            let subtotal = 0;
            body.innerHTML = '';
            state.bag.forEach((entry, i) => {
              const art = ARTWORKS.find((a) => a.id === entry.artId);
              if (!art) return;
              const unitUsd = art.basePrice * SIZE_MULTIPLIERS[entry.size].mult;
              subtotal += unitUsd * entry.qty;

              const row = document.createElement('div');
              row.className = 'flex items-center gap-4 py-4 border-b border-[#2A2E47]/10';

              const thumb = document.createElement('canvas');
              thumb.width = 90;
              thumb.height = 117;
              thumb.className = 'w-14 h-auto rounded-[2px] shadow-sm border-2 border-[#C8A171] shrink-0';
              thumb.getContext('2d')!.drawImage(artworkCanvases.get(art.id)!, 0, 0, 90, 117);

              const info = document.createElement('div');
              info.className = 'flex-1 min-w-0';
              info.innerHTML = `
                <div class="font-serif-editorial text-lg font-bold text-[#222538] truncate">${art.artist}</div>
                <div class="font-serif-editorial italic text-sm text-[#6E665C] truncate">${art.title}</div>
                <div class="mt-1 font-mono-label text-[10px] uppercase text-[#8A8277]">
                  ${SIZE_MULTIPLIERS[entry.size].label} · ${entry.frame} · Qty ${entry.qty}
                </div>
              `;

              const right = document.createElement('div');
              right.className = 'text-right shrink-0';
              right.innerHTML = `
                <div class="text-xs font-semibold text-[#222538]">${formatPrice(art.basePrice * entry.qty, entry.size)}</div>
                <button type="button" data-remove-idx="${i}" class="mt-1 text-[10px] font-mono-label uppercase text-[#A9563B] hover:underline cursor-pointer">
                  Remove
                </button>
              `;

              row.appendChild(thumb);
              row.appendChild(info);
              row.appendChild(right);
              body.appendChild(row);
            });

            body.querySelectorAll('[data-remove-idx]').forEach((btn) => {
              btn.addEventListener('click', () => {
                state.bag.splice(Number((btn as HTMLElement).dataset.removeIdx), 1);
                updateHeaderBadges();
                openDrawer('bag');
              });
            });

            const curr = CURRENCIES[state.currency];
            const formattedTotal = `${curr.symbol}${Math.round(subtotal * curr.rate).toLocaleString()}`;
            footer.innerHTML = `
              <div class="flex items-center justify-between text-sm font-semibold text-[#222538] mb-4">
                <span>Estimated Total</span>
                <span>${formattedTotal}</span>
              </div>
              <button id="checkout-btn" type="button" class="w-full py-3.5 rounded-full bg-[#2A2E47] text-[#FBF7EE] text-xs font-mono-label tracking-[0.12em] uppercase hover:bg-[#3A4063] transition-colors cursor-pointer">
                Request Private Acquisition
              </button>
            `;
            document.getElementById('checkout-btn')?.addEventListener('click', () => {
              state.bag = [];
              updateHeaderBadges();
              backdrop.classList.add('hidden');
              showToast('Acquisition reservation sent — gallery advisor notified');
            });
          } else if (type === 'favorites') {
            title.textContent = 'Saved Artworks';
            footer.innerHTML = '';
            if (state.favorites.size === 0) {
              body.innerHTML = `
                <div class="py-12 text-center text-[#7C756A]">
                  <p class="font-serif-editorial text-2xl text-[#222538]">No saved works yet.</p>
                  <p class="mt-2 text-xs leading-relaxed">Tap the heart on any artwork page to curate your personal shortlist.</p>
                </div>
              `;
              return;
            }
            body.innerHTML = '';
            state.favorites.forEach((artId) => {
              const art = ARTWORKS.find((a) => a.id === artId);
              if (!art) return;
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className =
                'w-full flex items-center gap-4 py-3.5 border-b border-[#2A2E47]/10 text-left hover:bg-[#2A2E47]/[0.03] transition-colors cursor-pointer';
              btn.addEventListener('click', () => {
                backdrop.classList.add('hidden');
                openArtPage(art.id);
              });

              const thumb = document.createElement('canvas');
              thumb.width = 80;
              thumb.height = 104;
              thumb.className = 'w-12 h-auto rounded-[2px] border-2 border-[#C8A171] shrink-0';
              thumb.getContext('2d')!.drawImage(artworkCanvases.get(art.id)!, 0, 0, 80, 104);

              const meta = document.createElement('div');
              meta.innerHTML = `
                <div class="font-serif-editorial text-lg font-bold text-[#222538]">${art.artist}</div>
                <div class="font-serif-editorial italic text-sm text-[#6E665C]">${art.title}</div>
              `;
              btn.appendChild(thumb);
              btn.appendChild(meta);
              body.appendChild(btn);
            });
          } else {
            title.textContent = 'About Citrus Season';
            body.innerHTML = `
              <p class="font-serif-editorial italic text-xl text-[#222538] leading-snug">
                Twelve sunlit still lifes celebrating winter citrus, hand-painted ceramics, and Mediterranean table rituals.
              </p>
              <p class="mt-4 text-sm text-[#5C554C] leading-relaxed">
                Zestwell curates architectural online exhibitions designed to feel unhurried. Scroll or drag to move along the curved plaster corridor, pause in front of any frame, and click to examine print editions and bespoke framing.
              </p>
              <div class="mt-6 p-4 rounded-xl bg-[#F2E9D9] text-xs space-y-2 text-[#4E473F]">
                <div><strong>Scroll / Drag:</strong> Walk smoothly around the curved gallery</div>
                <div><strong>Arrows (← / →):</strong> Step directly from painting to painting</div>
                <div><strong>Click Artwork:</strong> Open the full high-resolution art page</div>
              </div>
            `;
            footer.innerHTML = '';
          }
        }

        // =======================================================================
        // 6. EVENT WIRING & CLEANUP
        // =======================================================================
        const canvas = document.getElementById('gallery-canvas') as HTMLCanvasElement;
        const canvasWrap = document.getElementById('gallery-canvas-wrap') as HTMLElement;

        const syncRendererSize = () => {
          if (!renderer || !camera || !canvasWrap) return;
          const rect = canvasWrap.getBoundingClientRect();
          const rw = Math.max(1, rect.width);
          const rh = Math.max(1, rect.height);
          camera.fov = getResponsiveFov();
          camera.aspect = rw / rh;
          camera.updateProjectionMatrix();
          renderer.setSize(rw, rh, false);
        };

        const onPointerDown = (e: PointerEvent) => {
          if (state.mode !== 'gallery' || state.activeArtId) return;
          isPointerDown = true;
          pointerMoved = false;
          dragStartX = e.clientX;
          dragStartScrollY = window.scrollY;
          canvas.classList.add('is-dragging');
        };

        const onScroll = () => {
          if (state.mode !== 'gallery' || state.activeArtId) return;
          const now = performance.now();
          lastScrollTime = now;
          scrollCooldownUntil = now + 450;
        };

        const onWheel = () => {
          if (state.mode !== 'gallery' || state.activeArtId) return;
          const now = performance.now();
          lastScrollTime = now;
          scrollCooldownUntil = now + 480;
          if (focusedGroup) clearImageFocus();
        };

        const onTouchMove = () => {
          if (state.mode !== 'gallery' || state.activeArtId) return;
          const now = performance.now();
          lastScrollTime = now;
          scrollCooldownUntil = now + 480;
          if (focusedGroup) clearImageFocus();
        };

        const onPointerMove = (e: PointerEvent) => {
          const now = performance.now();
          const elapsedMs = Math.max(4, now - lastPointerMoveTime);
          const stepDist = Math.hypot(e.clientX - lastPointerClient.x, e.clientY - lastPointerClient.y);
          pointerSpeed = pointerSpeed * 0.65 + (stepDist / elapsedMs) * 0.35;

          lastPointerMoveTime = now;
          lastPointerClient.x = e.clientX;
          lastPointerClient.y = e.clientY;
          const rect = canvasWrap.getBoundingClientRect();
          pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

          if (!isPointerDown || state.mode !== 'gallery' || state.activeArtId) return;
          const dx = e.clientX - dragStartX;
          if (Math.abs(dx) > 6) {
            pointerMoved = true;
            clearImageFocus();
            lastScrollTime = now;
            scrollCooldownUntil = now + 450;
          }
          const nextScroll = dragStartScrollY - dx * 2.4;
          window.scrollTo(0, Math.max(0, Math.min(getMaxScroll(), nextScroll)));
        };

        const onMouseLeave = () => {
          pendingHoverGroup = null;
          pendingHoverSince = 0;
          pointerNdc.set(-99, -99);
        };

        const onPointerUp = (e: PointerEvent) => {
          if (!isPointerDown) return;
          isPointerDown = false;
          canvas.classList.remove('is-dragging');

          if (!pointerMoved && state.mode === 'gallery' && !state.activeArtId) {
            const rect = canvasWrap.getBoundingClientRect();
            pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
            pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObjects(clickableMeshes, false);
            if (hits.length > 0 && hits[0].distance < 46) {
              openArtPage(hits[0].object.userData.artId);
            } else if (focusedGroup && performance.now() - focusEngagedAt < 800) {
              openArtPage(focusedGroup.userData.art.id);
            }
          }
        };

        const onKeyDown = (e: KeyboardEvent) => {
          const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput?.focus();
            return;
          }
          if (e.key === 'Escape') {
            document.getElementById('drawer-backdrop')?.classList.add('hidden');
            if (state.activeArtId) {
              closeArtPage();
            } else if (focusedGroup) {
              clearImageFocus();
            }
            return;
          }
          if (state.activeArtId) {
            if (e.key === 'ArrowRight') document.getElementById('art-next-work')?.click();
            if (e.key === 'ArrowLeft') document.getElementById('art-prev-work')?.click();
          } else if (state.mode === 'gallery') {
            if (e.key === 'ArrowRight') scrollToTheta(targetTheta + 0.22);
            if (e.key === 'ArrowLeft') scrollToTheta(targetTheta - 0.22);
            if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(e.key) && focusedGroup) {
              clearImageFocus();
              lastScrollTime = performance.now();
              scrollCooldownUntil = lastScrollTime + 480;
            }
          }
        };

        const onDragOver = (e: DragEvent) => e.preventDefault();
        const onDrop = (e: DragEvent) => {
          e.preventDefault();
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleUploadedFiles(e.dataTransfer.files);
          }
        };

        initThreeGallery();
        syncRendererSize();

        window.addEventListener('resize', syncRendererSize);
        canvas.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('wheel', onWheel, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });
        window.addEventListener('pointermove', onPointerMove);
        document.documentElement.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('dragover', onDragOver);
        window.addEventListener('drop', onDrop);

        document.getElementById('btn-step-prev')?.addEventListener('click', () => scrollToTheta(targetTheta - 0.22));
        document.getElementById('btn-step-next')?.addEventListener('click', () => scrollToTheta(targetTheta + 0.22));
        document.getElementById('toggle-gallery-btn')?.addEventListener('click', () => setGalleryMode('gallery'));
        document.getElementById('toggle-list-btn')?.addEventListener('click', () => setGalleryMode('list'));
        document.getElementById('enter-collection-btn')?.addEventListener('click', () => setGalleryMode('list'));
        document.getElementById('return-to-3d-btn')?.addEventListener('click', () => setGalleryMode('gallery'));
        document.getElementById('brand-home-btn')?.addEventListener('click', () => {
          closeArtPage();
          setGalleryMode('gallery');
          scrollToTheta(0);
        });

        document.querySelectorAll('[data-nav-action]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const act = (btn as HTMLElement).dataset.navAction;
            if (act === 'info') {
              openDrawer('info');
            } else if (act === 'gallery' || act === 'list') {
              closeArtPage();
              setGalleryMode(act);
            }
          });
        });

        document.getElementById('search-input')?.addEventListener('input', (e) => {
          state.searchQuery = (e.target as HTMLInputElement).value;
          if (state.searchQuery.trim().length > 0) {
            closeArtPage();
            setGalleryMode('list');
          } else if (state.mode === 'list') {
            renderListView();
          }
        });

        document.getElementById('currency-select')?.addEventListener('change', (e) => {
          state.currency = (e.target as HTMLSelectElement).value;
          if (state.mode === 'list') renderListView();
          if (state.activeArtId) applySizeStyle(state.selectedSize);
        });

        document.getElementById('bag-btn')?.addEventListener('click', () => openDrawer('bag'));
        document.getElementById('favorites-btn')?.addEventListener('click', () => openDrawer('favorites'));
        document.getElementById('drawer-close-btn')?.addEventListener('click', () => {
          document.getElementById('drawer-backdrop')?.classList.add('hidden');
        });
        document.getElementById('drawer-backdrop')?.addEventListener('click', (e) => {
          if ((e.target as HTMLElement).id === 'drawer-backdrop') {
            document.getElementById('drawer-backdrop')?.classList.add('hidden');
          }
        });

        document.getElementById('art-back-btn')?.addEventListener('click', closeArtPage);
        document.getElementById('art-see-all-btn')?.addEventListener('click', () => {
          closeArtPage();
          setGalleryMode('list');
        });
        document.getElementById('art-prev-work')?.addEventListener('click', () => {
          const i = ARTWORKS.findIndex((a) => a.id === state.activeArtId);
          const prev = (i - 1 + ARTWORKS.length) % ARTWORKS.length;
          openArtPage(ARTWORKS[prev].id);
        });
        document.getElementById('art-next-work')?.addEventListener('click', () => {
          const i = ARTWORKS.findIndex((a) => a.id === state.activeArtId);
          const next = (i + 1) % ARTWORKS.length;
          openArtPage(ARTWORKS[next].id);
        });

        document.getElementById('art-frame-shell')?.addEventListener('click', () => {
          state.isZoomed = !state.isZoomed;
          const dc = document.getElementById('art-detail-canvas');
          const shell = document.getElementById('art-frame-shell');
          if (dc) dc.style.transform = state.isZoomed ? 'scale(1.42)' : 'scale(1)';
          if (shell) shell.style.cursor = state.isZoomed ? 'zoom-out' : 'zoom-in';
        });

        document.querySelectorAll('.frame-choice-btn').forEach((btn) => {
          btn.addEventListener('click', () => applyFrameStyle((btn as HTMLElement).dataset.frame || 'black'));
        });
        document.querySelectorAll('.size-choice-btn').forEach((btn) => {
          btn.addEventListener('click', () => applySizeStyle((btn as HTMLElement).dataset.size || 'small'));
        });

        document.getElementById('art-save-btn')?.addEventListener('click', () => {
          if (!state.activeArtId) return;
          if (state.favorites.has(state.activeArtId)) {
            state.favorites.delete(state.activeArtId);
            showToast('Removed from Saved Artworks');
          } else {
            state.favorites.add(state.activeArtId);
            showToast('Saved to your exhibition shortlist');
          }
          syncSaveButtonUI(state.activeArtId);
          updateHeaderBadges();
        });

        document.getElementById('art-add-bag-btn')?.addEventListener('click', () => {
          if (!state.activeArtId) return;
          const existing = state.bag.find(
            (item) =>
              item.artId === state.activeArtId &&
              item.size === state.selectedSize &&
              item.frame === state.selectedFrame
          );
          if (existing) {
            existing.qty += 1;
          } else {
            state.bag.push({
              artId: state.activeArtId,
              size: state.selectedSize,
              frame: state.selectedFrame,
              qty: 1,
            });
          }
          updateHeaderBadges();
          const art = ARTWORKS.find((a) => a.id === state.activeArtId);
          showToast(`Added "${art?.title}" to Collector's Bag`);
        });

        document.getElementById('art-walk-to-btn')?.addEventListener('click', () => {
          const art = ARTWORKS.find((a) => a.id === state.activeArtId);
          closeArtPage();
          setGalleryMode('gallery');
          if (art) {
            scrollToTheta(Math.max(0, art.angle - 0.24));
          }
        });

        const uploadBtn = document.getElementById('upload-photos-btn');
        const uploadInput = document.getElementById('photo-upload-input') as HTMLInputElement | null;
        uploadBtn?.addEventListener('click', () => uploadInput?.click());
        uploadInput?.addEventListener('change', (e) => {
          const input = e.target as HTMLInputElement;
          handleUploadedFiles(input.files);
          input.value = '';
        });

        tryAutoLoadLocalImages();
        animateLoop();

        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener('resize', syncRendererSize);
          canvas?.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('wheel', onWheel);
          window.removeEventListener('touchmove', onTouchMove);
          window.removeEventListener('pointermove', onPointerMove);
          document.documentElement.removeEventListener('mouseleave', onMouseLeave);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('dragover', onDragOver);
          window.removeEventListener('drop', onDrop);
          renderer?.dispose();
        };
      })
      .catch((err) => {
        console.error('Gallery initialization error:', err);
      });

    return () => {
      disposed = true;
      if (cleanupFn) cleanupFn();
    };
  }, [galleryConfig]);

  return (
    <div ref={rootRef} className="zestwell-gallery-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .zestwell-gallery-root {
          --cream-bg: #F6F3EC;
          --cream-soft: #FAF7F1;
          --ink-navy: #26294A;
          --ink-dark: #1E2029;
          --ink-muted: #767066;
          --oak-frame: #C8A171;
        }

        .font-serif-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .font-display-condensed {
          font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
        }

        .font-mono-label {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
        }

        #gallery-canvas-wrap {
          position: fixed;
          top: 56px;
          left: 10px;
          right: 10px;
          bottom: 10px;
          border-radius: 18px;
          overflow: hidden;
          z-index: 1;
          touch-action: pan-y;
          box-shadow:
            0 18px 48px -20px rgba(32, 28, 22, 0.22),
            inset 0 0 0 1px rgba(42, 38, 32, 0.08);
        }

        @media (min-width: 640px) {
          #gallery-canvas-wrap {
            top: 58px;
            left: 16px;
            right: 16px;
            bottom: 16px;
            border-radius: 22px;
          }
        }

        #gallery-canvas {
          display: block;
          width: 100%;
          height: 100%;
          cursor: grab;
        }

        #gallery-canvas.is-dragging {
          cursor: grabbing;
        }

        #gallery-canvas.is-hovering-art {
          cursor: pointer;
        }

        .gallery-cinematic-vignette {
          pointer-events: none;
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(ellipse at 50% 46%, rgba(255, 255, 255, 0) 62%, rgba(36, 30, 22, 0.14) 100%),
            linear-gradient(180deg, rgba(255, 255, 255, 0) 76%, rgba(44, 34, 22, 0.12) 100%);
        }

        #scroll-track {
          position: relative;
          width: 100%;
          height: 760vh;
          z-index: 0;
          pointer-events: none;
        }

        .glass-cream {
          background: rgba(246, 243, 236, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .fade-slide-in {
          animation: fadeSlideIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .art-frame-black {
          background: linear-gradient(135deg, #2A2B30 0%, #16171A 55%, #232429 100%);
          padding: 14px;
          box-shadow: 0 28px 64px -16px rgba(22, 22, 26, 0.36), 0 8px 18px -6px rgba(22, 22, 26, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.14);
        }

        .art-frame-oak {
          background: linear-gradient(135deg, #D5B285 0%, #B99060 55%, #CFA878 100%);
          padding: 16px;
          box-shadow: 0 28px 64px -16px rgba(42, 34, 24, 0.32), 0 8px 18px -6px rgba(42, 34, 24, 0.18), inset 0 1px 2px rgba(255, 250, 240, 0.55), inset 0 -2px 4px rgba(85, 58, 28, 0.35);
        }

        .art-frame-walnut {
          background: linear-gradient(135deg, #6B4D38 0%, #4A3323 55%, #5C402C 100%);
          padding: 16px;
          box-shadow: 0 28px 64px -16px rgba(32, 22, 14, 0.38), 0 8px 18px -6px rgba(32, 22, 14, 0.22), inset 0 1px 1px rgba(255, 235, 215, 0.25);
        }

        .art-frame-white {
          background: linear-gradient(135deg, #FFFFFF 0%, #F1EDE5 100%);
          padding: 16px;
          border: 1px solid rgba(42, 38, 34, 0.08);
          box-shadow: 0 26px 56px -16px rgba(42, 34, 24, 0.24), 0 6px 14px -4px rgba(42, 34, 24, 0.12);
        }

        .art-frame-none {
          background: transparent;
          padding: 0;
          box-shadow: 0 24px 52px -16px rgba(42, 34, 24, 0.26);
        }
      `}</style>

      {/* TOP EDITORIAL NAVIGATION BAR */}
      <header
        id="main-header"
        className="fixed top-0 inset-x-0 z-40 h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors duration-300 glass-cream"
      >
        <div className="flex items-center gap-5 lg:gap-7">
          <button
            id="brand-home-btn"
            type="button"
            className="font-serif-editorial text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#222538] hover:opacity-80 transition-opacity cursor-pointer"
          >
            Zestwell
          </button>

          <nav className="hidden md:flex items-center gap-5 text-[13px] font-medium text-[#6B655D]">
            <button type="button" data-nav-action="list" className="hover:text-[#222538] transition-colors cursor-pointer">
              Index
            </button>
            <button type="button" data-nav-action="gallery" className="hover:text-[#222538] transition-colors cursor-pointer">
              Shop
            </button>
            <button type="button" data-nav-action="info" className="hover:text-[#222538] transition-colors cursor-pointer">
              Info
            </button>
            <button type="button" data-nav-action="list" className="hover:text-[#222538] transition-colors cursor-pointer">
              Auctions
            </button>
            <button type="button" data-nav-action="info" className="hover:text-[#222538] transition-colors cursor-pointer">
              Help
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="relative hidden sm:flex items-center">
            <svg
              className="w-3.5 h-3.5 text-[#8A8277] absolute left-3 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              id="search-input"
              type="text"
              placeholder="Search..."
              aria-label="Search artworks or artists"
              className="w-36 lg:w-48 pl-8 pr-11 py-1.5 rounded-full bg-[#FAF8F3] border border-[#2A2E47]/15 text-xs text-[#222538] placeholder:text-[#8E867B] focus:outline-none focus:border-[#2A2E47]/45 transition-all"
            />
            <span className="pointer-events-none absolute right-2.5 px-1.5 py-0.5 rounded text-[10px] font-mono-label text-[#8E867B] bg-[#EFECE5] border border-[#2A2E47]/10">
              ⌘K
            </span>
          </div>

          <div className="relative">
            <select
              id="currency-select"
              aria-label="Select currency"
              className="appearance-none pl-3 pr-7 py-1.5 rounded-full bg-[#FAF8F3] border border-[#2A2E47]/15 text-[11px] font-medium tracking-[0.04em] text-[#2A2E47] cursor-pointer focus:outline-none focus:border-[#2A2E47]/45"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
            <svg
              className="w-3 h-3 text-[#6E675E] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>

          <button
            id="upload-photos-btn"
            type="button"
            title="Load custom photos directly onto the 3D gallery frames"
            aria-label="Load custom photos"
            className="p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
          <input id="photo-upload-input" type="file" accept="image/*" multiple className="hidden" />

          <button
            id="favorites-btn"
            type="button"
            title="Saved Artworks"
            aria-label="Saved Artworks"
            className="relative p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span
              id="fav-badge"
              className="hidden absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#D95D39] text-white text-[9px] font-semibold flex items-center justify-center"
            >
              0
            </span>
          </button>

          <button
            id="bag-btn"
            type="button"
            title="Collector's Bag"
            aria-label="Collector's Bag"
            className="relative p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span
              id="bag-badge"
              className="hidden absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#2A2E47] text-[#FBF7EE] text-[9px] font-semibold flex items-center justify-center"
            >
              0
            </span>
          </button>
        </div>
      </header>

      {/* 3D CURVED GALLERY VIEWPORT (FIXED HERO) */}
      <div id="gallery-canvas-wrap">
        <canvas id="gallery-canvas" aria-label="Interactive 3D Curved Art Gallery"></canvas>
        <div className="gallery-cinematic-vignette" aria-hidden="true"></div>
      </div>

      {/* TALL VERTICAL SCROLL TRACK DRIVING THE CURVED CORRIDOR WALK */}
      <div id="scroll-track" aria-hidden="true"></div>

      {/* GALLERY HUD OVERLAYS */}
      <div id="gallery-hud" className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-300">
        <div className="pointer-events-auto fixed left-6 sm:left-9 top-[36%] -translate-y-1/2 flex flex-col gap-2.5">
          <button
            id="btn-step-prev"
            type="button"
            aria-label="Walk backward in gallery"
            title="Walk backward"
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/70 text-white flex items-center justify-center hover:bg-[#26294A] hover:text-[#FBF7EE] hover:border-[#26294A] transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <button
            id="btn-step-next"
            type="button"
            aria-label="Walk forward in gallery"
            title="Walk forward"
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/70 text-white flex items-center justify-center hover:bg-[#26294A] hover:text-[#FBF7EE] hover:border-[#26294A] transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        <div
          id="hover-art-pill"
          className="opacity-0 scale-95 transition-all duration-200 fixed top-[74px] left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#26294A]/92 text-[#FBF7EE] text-xs font-medium tracking-[0.02em] shadow-lg flex items-center gap-2.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4A261]"></span>
          <span id="hover-art-label">Juno Basset — Grapefruit Halves</span>
          <span className="text-[#FBF7EE]/55 text-[10px] font-mono-label uppercase">Click to open</span>
        </div>

        <div className="fixed bottom-7 sm:bottom-9 left-6 sm:left-10 lg:left-12 right-6 sm:right-auto flex flex-col items-start">
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="font-mono-label text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#FAF7F0] drop-shadow-[0_1px_4px_rgba(32,26,20,0.45)]">
              YOU ARE WALKING PAST
            </span>
            <span
              id="nearest-art-tag"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-sm text-[#FAF7F0] text-[10px] font-medium tracking-[0.02em] drop-shadow-[0_1px_3px_rgba(32,26,20,0.3)]"
            >
              01 / 16 · Grapefruit Halves
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <h1 className="font-display-condensed text-[52px] sm:text-[78px] lg:text-[98px] leading-[0.86] tracking-[0.015em] uppercase text-[#26294A] select-none">
              CITRUS SEASON
            </h1>

            <button
              id="enter-collection-btn"
              type="button"
              className="pointer-events-auto group inline-flex items-center gap-1.5 pb-1 border-b border-[#26294A]/75 font-mono-label text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#26294A] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>ENTER THE COLLECTION</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>

        <div className="pointer-events-auto fixed bottom-10 sm:bottom-16 right-6 sm:right-10 lg:right-12 flex flex-col items-end gap-3">
          <div className="hidden sm:block text-right font-mono-label text-[10px] sm:text-[11px] leading-[1.6] tracking-[0.12em] uppercase text-[#FAF7F0] drop-shadow-[0_1px_5px_rgba(32,26,20,0.48)] select-none">
            <div>SCROLL OR DRAG TO WALK ROUND</div>
            <div>CLICK A PAINTING TO LOOK CLOSER</div>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-full bg-[#F6F2EA]/85 backdrop-blur-md border border-white/45 shadow-sm"
            role="group"
            aria-label="Gallery display mode"
          >
            <button
              id="toggle-gallery-btn"
              type="button"
              className="px-4 py-1.5 rounded-full font-mono-label text-[11px] tracking-[0.12em] uppercase transition-all cursor-pointer bg-[#26294A] text-[#FBF7EE]"
            >
              GALLERY
            </button>
            <button
              id="toggle-list-btn"
              type="button"
              className="px-4 py-1.5 rounded-full font-mono-label text-[11px] tracking-[0.12em] uppercase transition-all cursor-pointer text-[#4E4A44] hover:text-[#26294A]"
            >
              LIST
            </button>
          </div>
        </div>
      </div>

      {/* CURATED LIST / COLLECTION CATALOGUE OVERLAY */}
      <section
        id="list-view"
        aria-label="Exhibition Collection Index"
        className="hidden fixed inset-0 z-30 bg-[#F7F1E5] overflow-y-auto pt-24 pb-28 px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto fade-slide-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#2A2E47]/12">
            <div>
              <span className="font-mono-label text-[11px] tracking-[0.16em] uppercase text-[#7C756A]">
                EXHIBITION INDEX · AUTUMN / WINTER
              </span>
              <h2 className="mt-2 font-display-condensed text-5xl sm:text-6xl uppercase text-[#2A2E47]">
                CITRUS SEASON COLLECTION
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span id="list-count-label" className="font-mono-label text-xs text-[#7C756A] tracking-[0.08em]">
                16 WORKS
              </span>
              <button
                id="return-to-3d-btn"
                type="button"
                className="px-4 py-2 rounded-full bg-[#2A2E47] text-[#FBF7EE] text-xs font-mono-label tracking-[0.1em] uppercase hover:bg-[#3A4061] transition-colors cursor-pointer"
              >
                ← Walk 3D Gallery
              </button>
            </div>
          </div>

          <div id="list-grid" className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-11"></div>
        </div>
      </section>

      {/* DEDICATED ART PAGE */}
      <section id="art-page" aria-label="Artwork Detail Page" className="hidden fixed inset-0 z-50 bg-[#FBF7EE] overflow-y-auto">
        <div className="sticky top-0 z-20 glass-cream border-b border-[#2A2E47]/10 px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between">
          <button
            id="art-back-btn"
            type="button"
            className="inline-flex items-center gap-2 text-xs font-mono-label tracking-[0.12em] uppercase text-[#2A2E47] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Back to Gallery</span>
          </button>

          <div id="art-breadcrumb" className="hidden sm:block font-mono-label text-[11px] tracking-[0.14em] uppercase text-[#7C756A]">
            CITRUS SEASON / PLATE 01 OF 16
          </div>

          <div className="flex items-center gap-2">
            <button
              id="art-prev-work"
              type="button"
              className="px-3 py-1.5 rounded-full border border-[#2A2E47]/15 text-[11px] font-mono-label uppercase tracking-[0.08em] text-[#2A2E47] hover:bg-[#2A2E47] hover:text-[#FBF7EE] transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <button
              id="art-next-work"
              type="button"
              className="px-3 py-1.5 rounded-full border border-[#2A2E47]/15 text-[11px] font-mono-label uppercase tracking-[0.08em] text-[#2A2E47] hover:bg-[#2A2E47] hover:text-[#FBF7EE] transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 fade-slide-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="w-full rounded-2xl bg-[#F2E9D9] border border-[#2A2E47]/[0.07] p-6 sm:p-12 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-white/50 blur-3xl"></div>
                <div
                  id="art-frame-shell"
                  className="relative z-10 art-frame-black rounded-[2px] transition-all duration-300 cursor-zoom-in"
                  title="Click to toggle close-up detail inspection"
                >
                  <div className="overflow-hidden bg-[#FDF9F1]">
                    <canvas
                      id="art-detail-canvas"
                      width={800}
                      height={1040}
                      className="block w-[240px] sm:w-[340px] md:w-[380px] h-auto transition-transform duration-500 ease-out"
                    ></canvas>
                  </div>
                </div>
                <div className="relative z-10 mt-6 text-center">
                  <p id="art-placard-meta" className="font-mono-label text-[10px] tracking-[0.14em] uppercase text-[#7C756A]">
                    ARCHIVAL GICLÉE ON 310GSM HAHNEMÜHLE COTTON RAG · CLICK WORK TO ZOOM
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="font-mono-label text-[10px] tracking-[0.14em] uppercase text-[#7C756A] mr-2">FRAME:</span>
                <button type="button" data-frame="black" className="frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#2A2E47] text-[#FBF7EE] cursor-pointer transition-all">
                  Matte Black
                </button>
                <button type="button" data-frame="oak" className="frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFE7D8] text-[#4E4840] hover:bg-[#E5DAC6] cursor-pointer transition-all">
                  Natural Oak
                </button>
                <button type="button" data-frame="walnut" className="frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFE7D8] text-[#4E4840] hover:bg-[#E5DAC6] cursor-pointer transition-all">
                  Warm Walnut
                </button>
                <button type="button" data-frame="white" className="frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFE7D8] text-[#4E4840] hover:bg-[#E5DAC6] cursor-pointer transition-all">
                  Gallery White
                </button>
                <button type="button" data-frame="none" className="frame-choice-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFE7D8] text-[#4E4840] hover:bg-[#E5DAC6] cursor-pointer transition-all">
                  Unframed
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <span id="art-edition-badge" className="px-3 py-1 rounded-full bg-[#EFE7D8] text-[#5C5347] font-mono-label text-[10px] tracking-[0.12em] uppercase">
                  2024 · SIGNED EDITION OF 50
                </span>

                <button
                  id="art-save-btn"
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2A2E47]/15 text-xs font-medium text-[#2A2E47] hover:bg-[#2A2E47]/5 transition-colors cursor-pointer"
                >
                  <svg id="art-save-icon" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  <span id="art-save-text">Save</span>
                </button>
              </div>

              <h2 id="art-artist-name" className="mt-5 font-serif-editorial text-3xl sm:text-4xl font-bold text-[#222538] leading-tight">
                Juno Basset
              </h2>
              <h3 id="art-title" className="font-serif-editorial italic text-2xl sm:text-3xl text-[#5E574E] leading-snug">
                Grapefruit Halves
              </h3>

              <div className="mt-5 flex items-baseline gap-3">
                <span id="art-price" className="text-2xl font-semibold tracking-[-0.02em] text-[#222538]">
                  $320
                </span>
                <span className="text-xs text-[#7C756A]">Includes certificate of authenticity & insured tube/crate shipping</span>
              </div>

              <p id="art-description" className="mt-6 text-sm sm:text-[15px] leading-[1.7] text-[#4C4740]"></p>

              <div className="mt-7">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono-label text-[10px] tracking-[0.14em] uppercase text-[#7C756A]">SELECT PRINT DIMENSIONS</span>
                  <span id="art-remaining" className="font-mono-label text-[10px] text-[#B85A34]">
                    9 / 50 REMAINING
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <button type="button" data-size="small" className="size-choice-btn p-3 rounded-xl border text-left transition-all cursor-pointer border-[#2A2E47] bg-[#2A2E47] text-[#FBF7EE]">
                    <div className="text-xs font-semibold">16 × 20 in</div>
                    <div className="text-[10px] opacity-75 mt-0.5">40 × 50 cm</div>
                  </button>
                  <button type="button" data-size="medium" className="size-choice-btn p-3 rounded-xl border text-left transition-all cursor-pointer border-[#2A2E47]/15 bg-white/70 text-[#222538] hover:border-[#2A2E47]/40">
                    <div className="text-xs font-semibold">24 × 32 in</div>
                    <div className="text-[10px] opacity-75 mt-0.5">60 × 80 cm</div>
                  </button>
                  <button type="button" data-size="large" className="size-choice-btn p-3 rounded-xl border text-left transition-all cursor-pointer border-[#2A2E47]/15 bg-white/70 text-[#222538] hover:border-[#2A2E47]/40">
                    <div className="text-xs font-semibold">30 × 40 in</div>
                    <div className="text-[10px] opacity-75 mt-0.5">76 × 102 cm</div>
                  </button>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  id="art-add-bag-btn"
                  type="button"
                  className="flex-1 py-3.5 px-6 rounded-full bg-[#2A2E47] text-[#FBF7EE] text-xs font-mono-label tracking-[0.12em] uppercase hover:bg-[#3A4063] active:scale-[0.99] transition-all cursor-pointer shadow-md"
                >
                  Acquire Print — Add to Bag
                </button>
                <button
                  id="art-walk-to-btn"
                  type="button"
                  className="py-3.5 px-5 rounded-full border border-[#2A2E47]/20 text-[#2A2E47] text-xs font-mono-label tracking-[0.1em] uppercase hover:bg-[#2A2E47]/5 transition-colors cursor-pointer"
                >
                  View on Wall
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#2A2E47]/10 grid grid-cols-2 gap-y-4 gap-x-6 text-xs">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#8A8277]">MEDIUM</div>
                  <div id="art-medium" className="mt-1 font-medium text-[#222538]">
                    Gouache & Oil Pastel Study
                  </div>
                </div>
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#8A8277]">CORRIDOR POSITION</div>
                  <div id="art-wall-pos" className="mt-1 font-medium text-[#222538]">
                    Inner West Curve · Alcove 01
                  </div>
                </div>
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#8A8277]">PAPER STOCK</div>
                  <div className="mt-1 font-medium text-[#222538]">310gsm Hahnemühle Rag</div>
                </div>
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#8A8277]">STUDIO ORIGIN</div>
                  <div id="art-origin" className="mt-1 font-medium text-[#222538]">
                    Marseille, France
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-[#2A2E47]/10">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-mono-label text-xs tracking-[0.14em] uppercase text-[#6E665C]">ALSO HANGING IN CITRUS SEASON</h4>
              <button
                id="art-see-all-btn"
                type="button"
                className="text-xs font-mono-label uppercase tracking-[0.1em] text-[#2A2E47] underline underline-offset-4 hover:opacity-70 cursor-pointer"
              >
                View All Works
              </button>
            </div>
            <div id="art-related-row" className="grid grid-cols-2 sm:grid-cols-4 gap-5"></div>
          </div>
        </div>
      </section>

      {/* COLLECTOR'S BAG & INFO SLIDE-OVER DRAWER */}
      <div id="drawer-backdrop" className="hidden fixed inset-0 z-50 bg-[#1B1D29]/45 backdrop-blur-xs flex justify-end">
        <div id="drawer-panel" className="w-full max-w-md bg-[#FBF7EE] h-full shadow-2xl border-l border-[#2A2E47]/10 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#2A2E47]/10">
              <h3 id="drawer-title" className="font-serif-editorial text-2xl font-bold text-[#222538]">
                Collector&apos;s Bag
              </h3>
              <button
                id="drawer-close-btn"
                type="button"
                aria-label="Close panel"
                className="p-2 rounded-full text-[#5C554C] hover:bg-[#2A2E47]/8 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div id="drawer-body" className="mt-6"></div>
          </div>
          <div id="drawer-footer" className="pt-5 border-t border-[#2A2E47]/10"></div>
        </div>
      </div>

      {/* SUBTLE NOTIFICATION TOAST */}
      <div
        id="toast-banner"
        className="pointer-events-none opacity-0 translate-y-3 transition-all duration-300 fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-[#2A2E47] text-[#FBF7EE] text-xs font-medium shadow-xl flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-[#F4A261]"></span>
        <span id="toast-message">Added to Collector&apos;s Bag</span>
      </div>
    </div>
  );
};

export default CitrusSeasonGallery3D;
