import { asset } from '../lib/asset';
import React, { useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_PRICING } from '../data/portfolioData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const artLeftRef = useRef<HTMLDivElement>(null);
  const artRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo(
          '.service-item',
          { y: 25, opacity: 0, x: -10 },
          { y: 0, opacity: 1, x: 0, duration: 0.45, stagger: 0.07, ease: 'back.out(1.4)' },
          '-=0.2'
        );


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* side artwork drifts a little with the mouse so it reads as 3D */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      if (artLeftRef.current) artLeftRef.current.style.transform = `translate3d(${cur.x * -14}px, ${cur.y * -10}px, 0)`;
      if (artRightRef.current) artRightRef.current.style.transform = `translate3d(${cur.x * 14}px, ${cur.y * 10}px, 0)`;
      if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-12 md:py-16 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Side artwork (desktop only): laptop on the left, chart + database on the right.
          Each image fades into the page at its inner edge and at the top and bottom. */}
      <style>{`
        @keyframes svc-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -10px; } }
        .svc-art img { animation: svc-float 7s ease-in-out infinite; }
        .svc-art-r img { animation-delay: -3.5s; }
        @media (prefers-reduced-motion: reduce) { .svc-art img { animation: none; } }
      `}</style>
      <div
        ref={artLeftRef}
        aria-hidden="true"
        className="svc-art pointer-events-none absolute inset-y-0 left-0 z-0 hidden lg:block w-[calc((100%-56rem)/2+4rem)] max-w-[480px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, #000 60%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(to right, #000 60%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent)',
          maskComposite: 'intersect',
        }}
      >
        <img
          src={asset('/assets/services-left.jpg')}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-right select-none"
        />
      </div>
      <div
        ref={artRightRef}
        aria-hidden="true"
        className="svc-art svc-art-r pointer-events-none absolute inset-y-0 right-0 z-0 hidden lg:block w-[calc((100%-56rem)/2+4rem)] max-w-[480px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to left, #000 60%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(to left, #000 60%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent)',
          maskComposite: 'intersect',
        }}
      >
        <img
          src={asset('/assets/services-right.jpg')}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-left select-none"
        />
      </div>

      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-10 md:mb-12 z-10">
        <span className="text-[#ff2a3b] [text-shadow:0_0_12px_rgba(255,42,59,0.55)] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src={asset('/assets/icon.svg')} alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
          How I Can Help
        </span>
        <h2
          className="text-3xl md:text-5xl font-black tracking-tight uppercase text-white"
        >
          WHAT I DO.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      {/* Service cards: glass rows, service on the left, price chip + action on the right */}
      <ul ref={listRef} className="grid-blur relative list-none p-0 m-0 w-full max-w-4xl grid grid-cols-2 gap-3 md:flex md:flex-col md:gap-4 z-10">
        {SERVICES_PRICING.map((service, i) => {
          const featured = 'featured' in service && service.featured;
          return (
            <li key={service.id} className="service-item">
              <a
                href="#contact"
                className="glass glass-grid-card group relative flex h-full flex-col items-start gap-3 p-4 md:flex-row md:items-center md:gap-6 md:p-5 rounded-3xl outline-none"
              >
                {/* Index */}
                <span className="glass-chip shrink-0 w-7 h-7 md:w-11 md:h-11 rounded-full flex items-center justify-center text-[10px] md:text-sm font-black tabular-nums text-gray-200 group-hover:text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Name + price */}
                <div className="flex-1 min-w-0 flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm md:text-xl text-gray-100 group-hover:text-[#ff334b] transition-colors">
                      {service.title}
                    </h3>
                    {featured && (
                      <span className="glass-chip-red inline-block mt-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white">
                        Specialty
                      </span>
                    )}
                  </div>

                  <div className="md:text-right shrink-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      {service.priceLabel}
                    </span>
                    <span className="glass-chip inline-block text-xs md:text-base font-black tabular-nums px-3 py-1 md:px-3.5 rounded-full text-gray-100 group-hover:text-white">
                      {service.price}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <span
                  aria-hidden="true"
                  className="glass-chip shrink-0 absolute right-3 top-3 w-8 h-8 md:static md:w-11 md:h-11 rounded-full flex items-center justify-center text-gray-300
                    group-hover:[background-image:linear-gradient(145deg,rgba(255,51,75,0.6),rgba(163,21,21,0.45))]
                    group-hover:border-[rgba(255,130,148,0.45)] group-hover:text-white"
                >
                  <ArrowUpRight
                    className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};