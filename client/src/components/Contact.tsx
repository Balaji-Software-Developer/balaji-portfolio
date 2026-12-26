import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VenomButton } from './VenomButton';
import { SITE, WHATSAPP_URL } from '../data/portfolioData';
import { Mail, Phone, Star, User, MessageSquareText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);
const MAIL_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxTaMneeOvldfqEYt3w_VbQ3HhyU0jJvN9FSWFD-zBpYh5P0GjwutR6UjhVu39_5KvX/exec';

const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

/* Red neon glass styling for the Contact section */
const CONTACT_STYLES = `
.cn-chrome {
  background: linear-gradient(180deg, #ffffff 0%, #ececf0 38%, #8a8a92 52%, #d4d4da 72%, #ffffff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 2px 0 #3a3a40) drop-shadow(0 4px 0 #26262b) drop-shadow(0 10px 18px rgba(0, 0, 0, 0.75));
}
.cn-eyebrow::before, .cn-eyebrow::after {
  content: ""; display: inline-block; width: clamp(28px, 9vw, 140px); height: 2px;
  background: linear-gradient(90deg, transparent, #d0142c); margin: 0 10px;
}
.cn-eyebrow::after { background: linear-gradient(90deg, #d0142c, transparent); }
.cn-underline {
  width: min(460px, 70vw); height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, transparent, #ff2a3b 30%, #ff6b7a 50%, #ff2a3b 70%, transparent);
  box-shadow: 0 0 12px rgba(255, 42, 59, 0.9);
}

/* glass card with red neon rim */
.cn-neon {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 30%),
    linear-gradient(180deg, rgba(42, 6, 11, 0.82) 0%, rgba(14, 3, 6, 0.9) 100%);
  -webkit-backdrop-filter: blur(18px) saturate(130%);
  backdrop-filter: blur(18px) saturate(130%);
  border: 1.5px solid rgba(255, 60, 80, 0.8);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    inset 0 -2px 0 rgba(255, 40, 60, 0.45),
    inset 0 0 34px rgba(255, 30, 56, 0.12),
    0 0 16px rgba(255, 30, 56, 0.55),
    0 0 46px rgba(255, 30, 56, 0.22);
}
/* red light on the "floor" under the form */
.cn-panel::after {
  content: ""; position: absolute; left: 6%; right: 6%; bottom: -26px; height: 40px; z-index: -1;
  background: radial-gradient(50% 50% at 50% 50%, rgba(255, 30, 56, 0.7), transparent 75%);
  filter: blur(10px); pointer-events: none;
}

.cn-wa-tile {
  color: #25d366;
  background: linear-gradient(180deg, #232326 0%, #0d0d0f 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.18), 0 6px 14px rgba(0,0,0,0.6);
  filter: drop-shadow(0 0 10px rgba(37, 211, 102, 0.35));
}
.cn-mail-tile {
  color: #ff2a3b;
  background: linear-gradient(180deg, #2a0a0e 0%, #12040a 100%);
  border: 1px solid rgba(255, 60, 80, 0.55);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 0 12px rgba(255, 30, 56, 0.35);
}

/* glossy action pills */
.cn-pill {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px 20px; border-radius: 999px; font-weight: 800; font-size: 15px; color: #fff;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
  position: relative; overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.25s ease;
}
.cn-pill::before {
  content: ""; position: absolute; left: 6px; right: 6px; top: 2px; height: 48%; border-radius: 999px;
  background: linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0));
  pointer-events: none;
}
.cn-pill:hover { transform: translateY(-2px); filter: brightness(1.1); }
.cn-pill:active { transform: translateY(1px); }
.cn-pill-green {
  background: linear-gradient(180deg, #3ee07a 0%, #16a34a 55%, #0c7a34 100%);
  border: 1.5px solid rgba(120, 255, 170, 0.7);
  box-shadow: 0 0 14px rgba(37, 211, 102, 0.55), inset 0 -2px 0 rgba(0,0,0,0.25);
}
.cn-pill-red {
  background: linear-gradient(180deg, #ff4d5e 0%, #e3112a 55%, #a30d1f 100%);
  border: 1.5px solid rgba(255, 150, 160, 0.75);
  box-shadow: 0 0 14px rgba(255, 30, 56, 0.6), inset 0 -2px 0 rgba(0,0,0,0.25);
}

.cn-bar {
  background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.25));
  border: 1px solid rgba(255, 60, 80, 0.45);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);
}

/* form fields with an icon on the left */
.cn-input {
  width: 100%; padding: 16px 20px 16px 56px; border-radius: 18px;
  font-size: 16px; color: #f3f4f6;
  background: rgba(0, 0, 0, 0.6);
  border: 1.5px solid rgba(255, 60, 80, 0.55);
  box-shadow: inset 0 2px 8px rgba(0,0,0,0.6);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.cn-input::placeholder { color: #9ca3af; }
.cn-input:focus {
  outline: none;
  border-color: rgba(255, 90, 105, 0.95);
  box-shadow: inset 0 2px 8px rgba(0,0,0,0.6), 0 0 0 3px rgba(255, 30, 56, 0.15), 0 0 16px rgba(255, 30, 56, 0.45);
}
@media (min-width: 768px) { .cn-input { font-size: 18px; padding-top: 18px; padding-bottom: 18px; } }
.cn-field-icon {
  position: absolute; left: 20px; top: 50%; transform: translateY(-50%);
  width: 22px; height: 22px; color: #e5e7eb; pointer-events: none;
}
.cn-field-icon-top { top: 20px; transform: none; }
`;

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
        .fromTo(cardRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.3');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [via, setVia] = useState<'server' | 'email'>('server');
  const [sending, setSending] = useState(false);

  const openMailApp = () => {
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailto;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    let delivered = false;
    // Send to the Node.js server (server/index.js). The standalone HTML file has no server, so it uses email instead.
    try {
      const res = await fetch(MAIL_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      delivered = data.success === true;
    } catch {
      delivered = false;
    }
    if (!delivered) openMailApp();
    setVia(delivered ? 'server' : 'email');
    setSending(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };


  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-12 md:py-16 px-5 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden"
    >
      <style>{CONTACT_STYLES}</style>

      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-10 md:mb-12 z-10">
        <span className="cn-eyebrow text-[#ff2a3b] font-bold uppercase text-xs md:text-base tracking-[0.2em] mb-2 flex items-center gap-2 whitespace-nowrap [text-shadow:0_0_12px_rgba(255,42,59,0.6)]">
          <Star className="w-5 h-5 md:w-6 md:h-6 fill-[#ff2a3b] text-[#ff2a3b] drop-shadow-[0_0_8px_rgba(255,42,59,0.8)]" aria-hidden="true" />
          Get In Touch
        </span>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase">
          <span className="cn-chrome">CONTACT</span>
          <span className="text-[#ff2a3b] [text-shadow:0_0_16px_rgba(255,42,59,0.85)]">.</span>
        </h2>
        <div className="cn-underline mt-3" aria-hidden="true" />
      </div>

      <div className="relative w-full max-w-4xl z-10">
        <div className="red-halo" style={{ inset: '-14% -10%' }} aria-hidden="true" />

        {/* Phone + WhatsApp: one card, two actions */}
        <div className="cn-neon relative z-10 mb-6 md:mb-8 flex flex-wrap items-center gap-4 md:gap-5 rounded-[26px] px-5 py-4 md:px-7 md:py-5">
          <span className="cn-wa-tile grid h-14 w-14 md:h-16 md:w-16 shrink-0 place-items-center rounded-2xl">
            <svg viewBox="0 0 24 24" className="h-8 w-8 md:h-9 md:w-9" fill="currentColor" aria-hidden="true">
              <path d={WA_PATH} />
            </svg>
          </span>
          <span className="hidden sm:block w-px self-stretch my-2 bg-white/20" aria-hidden="true" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-300">Phone and WhatsApp</span>
            <span className="text-lg md:text-2xl font-extrabold text-white">{SITE.phoneDisplay}</span>
          </span>
          <span className="flex w-full sm:w-auto gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with ${SITE.name} on WhatsApp`}
              className="cn-pill cn-pill-green flex-1 sm:flex-none"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d={WA_PATH} />
              </svg>
              WhatsApp
            </a>
            <a href={`tel:+${SITE.phone}`} aria-label={`Call ${SITE.name}`} className="cn-pill cn-pill-red flex-1 sm:flex-none">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call
            </a>
          </span>
        </div>

        {/* Form panel */}
        <div ref={cardRef} className="cn-neon cn-panel w-full p-5 sm:p-8 md:p-12 rounded-[30px] relative z-10">
          {submitted ? (
            <div className="py-12 flex flex-col items-center text-center">
              <div className="glass-red w-16 h-16 text-white rounded-full flex items-center justify-center text-3xl font-black mb-4 animate-bounce">
                ✓
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tight text-white mb-3">Message Dispatched!</h3>
              <p className="text-lg text-gray-300 font-medium max-w-md">
                {via === 'server'
                  ? 'Thanks for reaching out! Your message reached me and I will reply by email soon.'
                  : 'Thanks for reaching out! Your email app has opened with your message filled in. Press send there.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-7">
              {/* Email bar */}
              <div className="cn-bar flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 md:p-4 rounded-2xl">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="cn-mail-tile w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-xs md:text-sm uppercase font-semibold tracking-wider text-gray-300">Email :</span>
                    <a href={`mailto:${SITE.email}`} className="text-sm md:text-base font-bold text-white hover:text-red-400 transition-colors break-all">
                      {SITE.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:pr-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Open To New Roles</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="cn-name" className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                    Name
                  </label>
                  <div className="relative">
                    <User className="cn-field-icon" aria-hidden="true" />
                    <input
                      id="cn-name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Your Name"
                      className="cn-input"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <label htmlFor="cn-email" className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                     Email
                  </label>
                  <div className="relative">
                    <Mail className="cn-field-icon" aria-hidden="true" />
                    <input
                      id="cn-email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="your.email@example.com"
                      className="cn-input"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <label htmlFor="cn-message" className="text-sm md:text-base font-bold uppercase tracking-wider text-white">
                   Message
                </label>
                <div className="relative">
                  <MessageSquareText className="cn-field-icon cn-field-icon-top" aria-hidden="true" />
                  <textarea
                    id="cn-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell me about the role or project you have in mind..."
                    className="cn-input resize-none"
                  />
                </div>
              </div>

              <VenomButton type="submit" variant="primary" className="self-center mt-2">
                {sending ? 'Sending…' : 'Send Message'}
              </VenomButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};