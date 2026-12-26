import React from 'react';
import { asset } from '../lib/asset';
import { TECH_ICONS } from './techIcons';
import { TECH_STACK } from '../data/portfolioData';

/**
 * "My Tech Stack": glossy 3D glass keys.
 * Each key is an image in /public/assets/tech/tech-<name>.png (name = label in lower case, letters and digits only,
 * e.g. "Node.js" -> tech-nodejs.png, "Zoho CRM" -> tech-zohocrm.png). A tool without an image falls back to its
 * logo from techIcons.ts on a plain key. Keys tilt toward the mouse, show a moving glare and float gently.
 * Edit TECH_STACK in src/data/portfolioData.ts.
 */

const KEY_IMAGES = new Set([
  'react', 'javascript', 'nodejs', 'express', 'python', 'mysql', 'mongodb',
  'firebase', 'powerbi', 'tableau', 'zohocrm', 'postman', 'appsscript', 'github',
]);

const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]/g, '');

const TOOLS = TECH_STACK.map((label) => {
  const icon = TECH_ICONS.find((i) => i.label.toLowerCase() === label.toLowerCase());
  const s = slug(label);
  return {
    label,
    image: KEY_IMAGES.has(s) ? asset(`/assets/tech/tech-${s}.png`) : null,
    color: icon?.color ?? '#ff2a3b',
    path: icon?.path ?? '',
  };
});

const STYLES = `
.tk-grid { perspective: 1100px; }
.tk { list-style: none; animation: tk-float 6s ease-in-out infinite; }
.tk:nth-child(3n+2) { animation-delay: -2s; }
.tk:nth-child(3n+3) { animation-delay: -4s; }
@keyframes tk-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }

.tk-body {
  --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 0%;
  position: relative; width: 100%; height: 100%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry)) scale(var(--s, 1));
  transition: transform 0.18s ease-out, filter 0.3s ease;
}
.tk:hover .tk-body { --s: 1.06; filter: brightness(1.12) drop-shadow(0 0 18px rgba(255, 30, 56, 0.55)); }
.tk-body:active { --s: 0.97; }
.tk-eyebrow::before, .tk-eyebrow::after {
  content: ""; display: inline-block; width: clamp(28px, 6vw, 90px); height: 2px;
  background: linear-gradient(90deg, transparent, #d0142c); vertical-align: middle; margin: 0 14px;
}
.tk-eyebrow::after { background: linear-gradient(90deg, #d0142c, transparent); }

/* the key image: edges fade into the page so no square box shows */
.tk-img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: contain; user-select: none; pointer-events: none;
  -webkit-mask-image:
    linear-gradient(to right, transparent 0, #000 10%, #000 90%, transparent 100%),
    linear-gradient(to bottom, transparent 0, #000 10%, #000 90%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, transparent 0, #000 10%, #000 90%, transparent 100%),
    linear-gradient(to bottom, transparent 0, #000 10%, #000 90%, transparent 100%);
  mask-composite: intersect;
}

/* glare that follows the mouse, kept inside the key face */
.tk-glare {
  position: absolute; inset: 12%; border-radius: 22%; pointer-events: none;
  background: radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,0.22), transparent 55%);
  opacity: 0; transition: opacity 0.25s ease;
  transform: translateZ(20px);
}
.tk:hover .tk-glare { opacity: 1; }

/* fallback key for tools without an image */
.tk-plain {
  position: absolute; inset: 10%; border-radius: 22%;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
  background: linear-gradient(180deg, #2c2224 0%, #171012 100%);
  box-shadow: inset 0 0 0 1.5px rgba(255, 70, 90, 0.6), 0 6px 0 #4a0b12, 0 0 22px rgba(255, 30, 56, 0.4);
}

/* chrome heading */
.tk-chrome {
  background: linear-gradient(180deg, #ffffff 0%, #e6e6ea 38%, #8d8d96 52%, #cfcfd6 70%, #ffffff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 3px 0 #2c2c31) drop-shadow(0 10px 18px rgba(0, 0, 0, 0.7));
}

@media (prefers-reduced-motion: reduce) {
  .tk { animation: none; }
  .tk-body { transition: none; }
}
`;

const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== 'mouse') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--rx', `${((0.5 - y) * 24).toFixed(1)}deg`);
  el.style.setProperty('--ry', `${((x - 0.5) * 24).toFixed(1)}deg`);
  el.style.setProperty('--gx', `${(x * 100).toFixed(0)}%`);
  el.style.setProperty('--gy', `${(y * 100).toFixed(0)}%`);
};

const onTiltEnd = (e: React.PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
};

export const SoftwareStrip: React.FC = () => (
  <div className="relative w-full max-w-7xl z-10 flex flex-col items-center">
    <style>{STYLES}</style>
    <div className="red-halo" aria-hidden="true" />

    <span className="tk-eyebrow relative text-[#ff2a3b] font-bold uppercase text-xs md:text-base tracking-[0.2em] mb-3 whitespace-nowrap [text-shadow:0_0_12px_rgba(255,42,59,0.55)]">
      Languages &amp; Tools
    </span>
    <h3 className="relative text-4xl md:text-6xl font-black tracking-tight uppercase mb-10 md:mb-12">
      <span className="tk-chrome">MY TECH STACK</span>
      <span className="text-[#ff2a3b] [text-shadow:0_0_16px_rgba(255,42,59,0.7)]">.</span>
    </h3>

    <ul className="tk-grid relative flex flex-wrap justify-center gap-x-2 gap-y-3 md:gap-x-3 md:gap-y-4 p-0 m-0">
      {TOOLS.map((tool) => (
        <li key={tool.label} className="tk w-[128px] h-[128px] md:w-[150px] md:h-[150px] xl:w-[158px] xl:h-[158px]">
          <div className="tk-body" role="button" tabIndex={0} aria-label={tool.label} onPointerMove={onTilt} onPointerLeave={onTiltEnd}>
            {tool.image ? (
              <img src={tool.image} alt="" draggable={false} loading="lazy" className="tk-img" />
            ) : (
              <div className="tk-plain">
                <svg viewBox="0 0 24 24" role="img" aria-label={tool.label} className="w-11 h-11 md:w-12 md:h-12" style={{ fill: tool.color }}>
                  {tool.path ? (
                    <path d={tool.path} />
                  ) : (
                    <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">
                      {tool.label.charAt(0).toUpperCase()}
                    </text>
                  )}
                </svg>
                <span className="text-[11px] md:text-sm font-semibold text-gray-100">{tool.label}</span>
              </div>
            )}
            <span className="tk-glare" aria-hidden="true" />
          </div>
        </li>
      ))}
    </ul>
  </div>
);
