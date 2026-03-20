import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import NewsCard from '../components/NewsCard';
import PodcastCard from '../components/PodcastCard';

/* ─── TOKENS ────────────────────────────────────────────── */
const C = {
  blue: '#1847F0',
  blueDark: '#1033B8',
  blueXLight: '#EEF3FF',
  blueGlow: 'rgba(24,71,240,0.15)',
  dark: '#0B1120',
  darkMid: '#162044',
  white: '#FFFFFF',
  bg: '#F5F7FF',
  card: '#FFFFFF',
  muted: '#6374A0',
  border: '#E2E8F8',
  green: '#05C98A',
};

/* ─── FONT INJECTOR ─────────────────────────────────────── */
const FontInjector = () => {
  useEffect(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=DM+Sans:wght@400;500;600;700&display=swap';
    document.head.appendChild(l);
  }, []);
  return null;
};

/* ─── GLOBAL CSS ────────────────────────────────────────── */
const GlobalStyle = ({ blue, border, muted, dark, blueXLight, blueGlow }) => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${C.bg}; font-family: 'DM Sans', sans-serif; }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-thumb { background: ${blue}; border-radius: 3px; }

    @keyframes tick   { from { transform: translateX(0) } to { transform: translateX(-50%) } }
    @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(18px) scale(0.98) } to { opacity: 1; transform: translateY(0) scale(1) } }
    @keyframes fadeUp  { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: translateY(0) } }
    @keyframes pulse   { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }
    @keyframes spin    { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }

    .tick-run  { animation: tick 40s linear infinite; }
    .tick-run:hover { animation-play-state: paused; }
    .s-box     { animation: slideUp 0.3s cubic-bezier(0.34,1.4,0.64,1); }

    .fu-0 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both; }
    .fu-1 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.08s both; }
    .fu-2 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.16s both; }
    .fu-3 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.24s both; }
    .fu-4 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.32s both; }
    .fu-5 { animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.40s both; }

    .card-h { transition: transform 0.22s ease, box-shadow 0.22s ease; cursor: pointer; }
    .card-h:hover { transform: translateY(-4px); box-shadow: 0 20px 48px ${blueGlow}; }

    .img-z img { transition: transform 0.55s ease; }
    .img-z:hover img { transform: scale(1.06); }

    .btn-h { transition: all 0.18s; }
    .btn-h:hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 8px 24px ${blueGlow}; }

    .btn-outline-h { transition: all 0.18s; }
    .btn-outline-h:hover { background: ${blue} !important; color: white !important; }

    .cat-pill { transition: all 0.15s; cursor: pointer; border: 1.5px solid ${border}; border-radius: 99px; padding: 6px 16px; font-size: 12px; font-weight: 500; font-family: 'DM Sans', sans-serif; background: transparent; color: ${muted}; }
    .cat-pill:hover { border-color: ${blue}; color: ${blue}; }
    .cat-pill.active { background: ${blue}; color: white; border-color: ${blue}; font-weight: 700; }

    .chip-h { transition: all 0.15s; }
    .chip-h:hover { background: ${blue} !important; color: white !important; border-color: ${blue} !important; }

    .stat-c { transition: transform 0.2s, box-shadow 0.2s; }
    .stat-c:hover { transform: translateY(-3px); box-shadow: 0 12px 32px ${blueGlow}; }

    .play-h { transition: transform 0.18s, box-shadow 0.18s; }
    .play-h:hover { transform: scale(1.1); box-shadow: 0 8px 28px ${blueGlow}; }

    .link-h { transition: color 0.15s; }
    .link-h:hover { color: ${blue} !important; }

    @media (max-width: 960px) {
      .hero-grid  { grid-template-columns: 1fr !important; }
      .news-grid  { grid-template-columns: 1fr 1fr !important; }
      .pod-grid   { grid-template-columns: 1fr 1fr !important; }
      .stats-row  { grid-template-columns: 1fr 1fr !important; }
      .feat-pod   { flex-direction: column !important; }
      .feat-pod .pod-img { width: 100% !important; height: 220px !important; }
    }
    @media (max-width: 580px) {
      .news-grid  { grid-template-columns: 1fr !important; }
      .pod-grid   { grid-template-columns: 1fr !important; }
      .sub-form   { flex-direction: column !important; }
      .hero-headline { font-size: 32px !important; }
    }
  `}</style>
);

/* ─── BREAKING TICKER ───────────────────────────────────── */
const Ticker = ({ breakingArticles }) => {
  if (!breakingArticles || breakingArticles.length === 0) return null;

  // Pegar o primeiro artigo como breaking news
  const breakingArticle = breakingArticles[0];

  return (
    <Link
      to={`/noticia/${breakingArticle.slug}`}
      style={{
        background: C.blue,
        display: 'flex',
        alignItems: 'center',
        height: 38,
        overflow: 'hidden',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'background 0.2s ease'
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = C.blueDark}
      onMouseLeave={(e) => e.currentTarget.style.background = C.blue}
    >
      <div style={{ background: 'rgba(0,0,0,0.22)', color: 'white', fontSize: 10, fontWeight: 800, letterSpacing: 2, padding: '0 18px', height: '100%', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.12)' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7fffb8', boxShadow: `0 0 6px #7fffb8`, animation: 'pulse 1.5s infinite' }} />
        Breaking
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div className="tick-run" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
          {[0, 1].map(k => (
            <span key={k} style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12.5, padding: '0 60px', whiteSpace: 'nowrap' }}>
              {breakingArticle.title} · {breakingArticle.category?.toUpperCase() || 'NOTÍCIA'}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

/* ─── SEARCH OVERLAY ────────────────────────────────────── */
const Search = ({ open, onClose }) => {
  const [q, setQ] = useState('');
  const [foc, setFoc] = useState(false);
  const ref = useRef(null);
  const suggestions = ['Economia angola', 'Sonangol 2025', 'Eleições', 'Futebol nacional', 'Saúde pública'];

  useEffect(() => { if (open) { setTimeout(() => ref.current?.focus(), 60); setQ(''); } }, [open]);
  useEffect(() => {
    const h = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  if (!open) return null;
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position: 'fixed', inset: 0, background: 'rgba(11,17,32,0.75)', backdropFilter: 'blur(12px)', zIndex: 9999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '10vh', padding: '10vh 16px 0', animation: 'fadeIn 0.2s ease' }}>
      <div className="s-box" style={{ background: C.white, borderRadius: 20, width: '100%', maxWidth: 580, overflow: 'hidden', boxShadow: `0 40px 80px rgba(11,17,32,0.28), 0 0 0 1px ${C.border}` }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: C.blue, color: 'white', fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Z</div>
          <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: C.dark }}>Pesquisar no Portal Zaire</span>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 7, border: 'none', background: C.bg, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.muted }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '16px 22px 12px', border: `1.5px solid ${foc ? C.blue : C.border}`, borderRadius: 11, padding: '0 13px', boxShadow: foc ? `0 0 0 3px ${C.blueGlow}` : 'none', transition: 'all 0.18s' }}>
          <svg style={{ width: 18, height: 18, color: C.muted, flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input ref={ref} value={q} onChange={e => setQ(e.target.value)} onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
            placeholder="Que notícia procura hoje?"
            style={{ flex: 1, border: 'none', fontSize: 15, color: C.dark, padding: '13px 0', background: 'transparent', fontFamily: "'DM Sans', sans-serif", outline: 'none' }} />
          {q && <button onClick={() => setQ('')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: C.muted, display: 'flex', padding: 3 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>}
        </div>

        {/* Suggestions */}
        <div style={{ padding: '0 22px 16px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: C.muted, textTransform: 'uppercase', marginBottom: 10 }}>Em destaque</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {suggestions.map(s => (
              <button key={s} className="chip-h" onClick={() => setQ(s)} style={{ border: `1.5px solid ${C.border}`, borderRadius: 99, padding: '6px 13px', fontSize: 12, color: C.dark, cursor: 'pointer', background: 'transparent', fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{s}</button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: '0 22px 22px' }}>
          <button className="btn-h" onClick={() => { if (q.trim()) { alert(`Pesquisando: ${q}`); onClose(); } }}
            style={{ width: '100%', background: C.blue, color: 'white', border: 'none', borderRadius: 11, height: 46, fontSize: 13.5, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.35-4.35" /></svg>
            Pesquisar
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── CATEGORY PILL ─────────────────────────────────────── */
const CatBadge = ({ label }) => (
  <span style={{ display: 'inline-block', fontSize: 9.5, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 9px', borderRadius: 4, background: `${C.blue}18`, color: C.blue }}>
    {label}
  </span>
);

/* ─── STAT CARD ─────────────────────────────────────────── */
const Stat = ({ value, label, icon }) => {
  const [show, setShow] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); o.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className="stat-c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '28px 20px', background: C.white, borderRadius: 14, border: `1px solid ${C.border}` }}>
      <div style={{ width: 46, height: 46, borderRadius: 13, background: C.blueXLight, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blue }}>{icon}</div>
      <div style={{ fontSize: 38, fontWeight: 800, color: C.blue, letterSpacing: '-2px', lineHeight: 1, fontFamily: "'Playfair Display', serif", opacity: show ? 1 : 0, transition: 'opacity 0.6s' }}>{show ? value : '0'}</div>
      <div style={{ fontSize: 12, color: C.muted, fontWeight: 500, textAlign: 'center' }}>{label}</div>
    </div>
  );
};

/* ─── SECTION HEADER ────────────────────────────────────── */
const SecHeader = ({ eyebrow, title, link, linkLabel = 'Ver todos' }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
    <div>
      {eyebrow && <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, fontWeight: 700, letterSpacing: 1.8, color: C.blue, textTransform: 'uppercase', marginBottom: 6 }}>{eyebrow}</div>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 4, height: 30, background: C.blue, borderRadius: 2 }} />
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: C.dark, letterSpacing: '-0.5px', lineHeight: 1.1 }}>{title}</h3>
      </div>
    </div>
    {link && (
      <Link to={link} className="link-h" style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600, color: C.blue, textDecoration: 'none', paddingBottom: 2 }}>
        {linkLabel}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </Link>
    )}
  </div>
);

/* ─── BREAKING NEWS HERO ────────────────────────────────── */
const BreakingNewsHero = ({ news }) => {
  if (!news) return null;

  return (
    <div className="fu-0" style={{
      margin: '24px auto',
      maxWidth: 1200,
      padding: '0 24px',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
        borderRadius: 24,
        padding: '40px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: `0 32px 64px ${C.blueGlow}, 0 0 0 1px rgba(255,255,255,0.1)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        minHeight: '340px',
        justifyContent: 'center'
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute', top: -100, right: -100, width: 300, height: 300,
          borderRadius: '50%', background: 'rgba(255,255,255,0.05)', filter: 'blur(60px)'
        }} />
        <div style={{
          position: 'absolute', bottom: -50, left: -50, width: 200, height: 200,
          borderRadius: '50%', background: 'rgba(255,255,255,0.03)', filter: 'blur(40px)'
        }} />

        {/* Image Background (Subtle) */}
        {news.featuredImage && (
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.25, zIndex: 0
          }}>
            <img src={news.featuredImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${C.blueDark} 40%, transparent)` }} />
          </div>
        )}

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{
              background: '#FF3B30', color: 'white', fontSize: 10, fontWeight: 800,
              letterSpacing: 2, padding: '6px 14px', borderRadius: 6, display: 'flex',
              alignItems: 'center', gap: 8, textTransform: 'uppercase',
              boxShadow: '0 4px 12px rgba(255, 59, 48, 0.4)'
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%', background: 'white',
                animation: 'pulse 1s infinite'
              }} />
              Breaking News
            </div>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600 }}>
              {news.category || 'URGENTE'} • Publicado agora
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 20,
            letterSpacing: '-0.02em', maxWidth: '800px'
          }}>
            {news.title}
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 19px)', color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.6, marginBottom: 32, maxWidth: '650px'
          }}>
            {news.description}
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to={`/breaking/${news.slug}`} className="btn-h" style={{
              background: 'white', color: C.blue, border: 'none', borderRadius: 12,
              padding: '16px 32px', fontSize: 15, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none',
              fontFamily: "'DM Sans', sans-serif"
            }}>
              Ler Cobertura Completa
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <button className="btn-outline-h" style={{
              background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 12, padding: '16px 32px', fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", backdropFilter: 'blur(10px)'
            }}>
              Compartilhar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── NEWS CARD ─────────────────────────────────────────── */
const NewsArticleCard = ({ item, delay = 0 }) => (
  <div className={`card-h fu-${delay}`} style={{ background: C.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${C.border}` }}>
    <Link to={`/noticia/${item.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="img-z" style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
        <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,17,32,0.35) 0%, transparent 55%)' }} />
        <div style={{ position: 'absolute', top: 12, left: 12 }}><CatBadge label={item.cat} /></div>
      </div>
      <div style={{ padding: '16px 18px 18px' }}>
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15.5, fontWeight: 700, lineHeight: 1.38, color: C.dark, marginBottom: 8, letterSpacing: '-0.2px' }}>{item.title}</h4>
        <p style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.65, marginBottom: 14 }}>{item.desc}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <span style={{ fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            {item.time}
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: C.blue, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans', sans-serif" }}>
            Ler mais
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </span>
        </div>
      </div>
    </Link>
  </div>
);

/* ─── PODCAST EPISODE CARD ──────────────────────────────── */
const EpisodeCard = ({ ep, delay = 0 }) => (
  <div className={`card-h fu-${delay}`} style={{ background: C.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${C.border}` }}>
    <div className="img-z" style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
      <img src={ep.img} alt={ep.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,17,32,0.42)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <button className="play-h" onClick={() => alert(`Ouvindo: ${ep.title}`)}
          style={{ width: 44, height: 44, borderRadius: '50%', background: C.blue, border: '2.5px solid rgba(255,255,255,0.55)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 2 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
        </button>
      </div>
      <div style={{ position: 'absolute', top: 12, left: 12 }}><CatBadge label={ep.cat} /></div>
    </div>
    <div style={{ padding: '14px 16px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <span style={{ fontSize: 10.5, color: C.muted, display: 'flex', alignItems: 'center', gap: 3 }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          {ep.dur}
        </span>
      </div>
      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 14.5, fontWeight: 700, lineHeight: 1.38, color: C.dark, marginBottom: 6 }}>{ep.title}</h4>
      <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, marginBottom: 12 }}>{ep.desc}</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${C.border}`, paddingTop: 11 }}>
        <span style={{ fontSize: 11, color: '#94a3b8' }}>{ep.time}</span>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: C.blue, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans', sans-serif" }}>
          Ouvir
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </span>
      </div>
    </div>
  </div>
);

/* ══════════════════════════════════════════════════════════
   HOME
════════════════════════════════════════════════════════ */
const Home = () => {
  const [email, setEmail] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCat, setActiveCat] = useState('Todos');
  const [podcastsFromDB, setPodcastsFromDB] = useState([]);
  const [loadingPodcasts, setLoadingPodcasts] = useState(false);
  const [newsFromDB, setNewsFromDB] = useState([]);
  const [loadingNews, setLoadingNews] = useState(false);
  const [activeBreakingNews, setActiveBreakingNews] = useState(null);
  const [loadingBreaking, setLoadingBreaking] = useState(false);
  const [featuredArticle, setFeaturedArticle] = useState(null);
  const [loadingFeatured, setLoadingFeatured] = useState(false);
  const [homeStats, setHomeStats] = useState({
    provinces: 18,
    monthlyReaders: '5M+',
    journalists: 200,
    coverage: '24/7'
  });
  const [loadingStats, setLoadingStats] = useState(false);
  const [featuredPodcast, setFeaturedPodcast] = useState(null);
  const [loadingFeaturedPodcast, setLoadingFeaturedPodcast] = useState(false);

  const cats = ['Todos', 'Economia', 'Política', 'Esportes', 'Saúde', 'Tecnologia'];

  // Buscar breaking news ativa
  useEffect(() => {
    const fetchActiveBreaking = async () => {
      setLoadingBreaking(true);
      try {
        const response = await fetch('http://localhost:5000/api/breaking-news/active');
        if (response.ok) {
          const data = await response.json();
          setActiveBreakingNews(data.breakingNews);
        }
      } catch (error) {
        console.error('Erro ao buscar breaking news ativa:', error);
      } finally {
        setLoadingBreaking(false);
      }
    };
    fetchActiveBreaking();
  }, []);

  // Buscar estatísticas da home
  useEffect(() => {
    const fetchStats = async () => {
      setLoadingStats(true);
      try {
        const response = await fetch('http://localhost:5000/api/home/stats');
        if (response.ok) {
          const data = await response.json();
          setHomeStats(data.stats);
        } else {
          console.error('Erro ao buscar estatísticas:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de estatísticas:', error);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  // Buscar artigo em destaque
  useEffect(() => {
    const fetchFeatured = async () => {
      setLoadingFeatured(true);
      try {
        const response = await fetch('http://localhost:5000/api/home/featured');
        if (response.ok) {
          const data = await response.json();
          setFeaturedArticle(data.featured);
        } else {
          console.error('Erro ao buscar artigo em destaque:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de artigo em destaque:', error);
      } finally {
        setLoadingFeatured(false);
      }
    };
    fetchFeatured();
  }, []);

  // Buscar podcast em destaque
  useEffect(() => {
    const fetchFeaturedPodcast = async () => {
      setLoadingFeaturedPodcast(true);
      try {
        const response = await fetch('http://localhost:5000/api/home/featured-podcast');
        if (response.ok) {
          const data = await response.json();
          setFeaturedPodcast(data.featuredPodcast);
        } else {
          console.error('Erro ao buscar podcast em destaque:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de podcast em destaque:', error);
      } finally {
        setLoadingFeaturedPodcast(false);
      }
    };
    fetchFeaturedPodcast();
  }, []);

  // Buscar notícias do banco
  useEffect(() => {
    const fetchNews = async () => {
      setLoadingNews(true);
      try {
        const categoryParam = activeCat === 'Todos' ? '' : `&category=${encodeURIComponent(activeCat)}`;
        const response = await fetch(`http://localhost:5000/api/home/articles?limit=6${categoryParam}`);
        if (response.ok) {
          const data = await response.json();
          console.log('Dados recebidos:', data); // Debug
          setNewsFromDB(data.articles || []);
        } else {
          console.error('Erro ao buscar notícias:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de notícias:', error);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, [activeCat]);

  // Buscar podcasts
  useEffect(() => {
    const fetchPodcasts = async () => {
      setLoadingPodcasts(true);
      try {
        const response = await fetch('http://localhost:5000/api/podcasts?status=published&limit=10');
        if (response.ok) {
          const data = await response.json();
          setPodcastsFromDB(data.podcasts || []);
        } else {
          console.error('Erro ao buscar podcasts:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de podcasts:', error);
      } finally {
        setLoadingPodcasts(false);
      }
    };
    fetchPodcasts();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (email.includes('@')) { alert('✅ Inscrito com sucesso!'); setEmail(''); }
    else alert('⚠️ Email inválido.');
  };

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <>
      <FontInjector />
      <GlobalStyle {...C} />
      <Search open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, color: C.dark, overflowX: 'hidden' }}>

        <Header onSearchClick={() => setSearchOpen(true)} />

        <Carousel />

        {/* ══════════════════════════════════════
            STATS
        ══════════════════════════════════════ */}
        <section style={{ padding: '48px 0', background: C.bg }}>
          <div style={wrap}>
            <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
              <Stat value={homeStats.provinces} label="Províncias Cobertas" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>} />
              <Stat value={homeStats.monthlyReaders} label="Leitores Mensais" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>} />
              <Stat value={homeStats.journalists + '+'} label="Jornalistas" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>} />
              <Stat value={homeStats.coverage} label="Cobertura Contínua" icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>} />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            HERO STORY
        ══════════════════════════════════════ */}
        <section style={{ padding: '64px 0', background: C.white, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
          <div style={wrap}>
            <div className="hero-grid fu-0" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>

              {/* Image */}
              <div className="img-z" style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '4/3', position: 'relative', boxShadow: activeBreakingNews ? `0 24px 64px rgba(255, 59, 48, 0.25)` : `0 24px 64px ${C.blueGlow}` }}>
                <img src={activeBreakingNews?.featuredImage || featuredArticle?.img || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900&h=700&fit=crop"} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: activeBreakingNews ? `linear-gradient(135deg, #FF3B30 25%, transparent 55%)` : `linear-gradient(135deg, ${C.blue}25 0%, transparent 55%)` }} />
                <div style={{ position: 'absolute', top: 18, left: 18, background: activeBreakingNews ? '#FF3B30' : 'rgba(11,17,32,0.75)', backdropFilter: 'blur(8px)', color: 'white', fontSize: 10.5, fontWeight: 700, letterSpacing: 1.2, padding: '7px 14px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 7, border: activeBreakingNews ? 'none' : '1px solid rgba(255,255,255,0.12)', boxShadow: activeBreakingNews ? '0 4px 12px rgba(255, 59, 48, 0.4)' : 'none' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'white', animation: activeBreakingNews ? 'pulse 1s infinite' : 'none', boxShadow: `0 0 6px white` }} />
                  {activeBreakingNews ? 'BREAKING NEWS' : 'Destaque do Dia'}
                </div>
              </div>

              {/* Content */}
              <div>
                <div style={{ width: 40, height: 3, background: activeBreakingNews ? '#FF3B30' : C.blue, borderRadius: 2, marginBottom: 20 }} />
                {activeBreakingNews ? (
                  <>
                    <CatBadge label={activeBreakingNews.category || 'URGENTE'} />
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 900, lineHeight: 1.15, color: C.dark, marginTop: 14, marginBottom: 18, letterSpacing: '-1px' }}>
                      {activeBreakingNews.title}
                    </h2>
                    <p style={{ fontSize: 15, lineHeight: 1.75, color: C.muted, marginBottom: 28 }}>
                      {activeBreakingNews.description}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, paddingBottom: 28, borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ width: 42, height: 42, borderRadius: '50%', background: C.blue, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                        {activeBreakingNews.authorName?.charAt(0) || 'Z'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5, color: C.dark }}>{activeBreakingNews.authorName || 'Equipe Portal Zaire'}</div>
                        <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Publicado agora</div>
                      </div>
                    </div>
                    <Link to={`/breaking/${activeBreakingNews.slug}`} className="btn-h" style={{ background: '#FF3B30', color: 'white', border: 'none', borderRadius: 10, padding: '12px 22px', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", textDecoration: 'none' }}>
                      Ler Cobertura Completa
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                  </>
                ) : featuredArticle ? (
                  <>
                    <CatBadge label={featuredArticle.cat} />
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 900, lineHeight: 1.15, color: C.dark, marginTop: 14, marginBottom: 18, letterSpacing: '-1px' }}>
                      {featuredArticle.title}
                    </h2>
                    <p style={{ fontSize: 15, lineHeight: 1.75, color: C.muted, marginBottom: 28 }}>
                      {featuredArticle.desc}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, paddingBottom: 28, borderBottom: `1px solid ${C.border}` }}>
                      <img src="https://i.pravatar.cc/100?img=1" alt="" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${C.border}` }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5, color: C.dark }}>{featuredArticle.authorName || 'Equipe Portal Zaire'}</div>
                        <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{featuredArticle.time}</div>
                      </div>
                    </div>
                    <button className="btn-h" style={{ background: C.blue, color: 'white', border: 'none', borderRadius: 10, padding: '12px 22px', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif" }}>
                      Ler Matéria Completa
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </button>
                  </>
                ) : (
                  <>
                    <CatBadge label="ECONOMIA" />
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 900, lineHeight: 1.15, color: C.dark, marginTop: 14, marginBottom: 18, letterSpacing: '-1px' }}>
                      Angola: Crescimento Econômico Acelera com Novos Projetos
                    </h2>
                    <p style={{ fontSize: 15, lineHeight: 1.75, color: C.muted, marginBottom: 28 }}>
                      Governo anuncia investimento recorde de US$ 50 bilhões em infraestrutura para 2026. Projetos incluem expansão do Porto de Luanda, novas rodovias e modernização de hospitais.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, paddingBottom: 28, borderBottom: `1px solid ${C.border}` }}>
                      <img src="https://i.pravatar.cc/100?img=1" alt="" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${C.border}` }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5, color: C.dark }}>João Santos</div>
                        <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Correspondente Político · 2 horas atrás</div>
                      </div>
                    </div>
                    <button className="btn-h" style={{ background: C.blue, color: 'white', border: 'none', borderRadius: 10, padding: '12px 22px', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif" }}>
                      Ler Matéria Completa
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            LATEST NEWS
        ══════════════════════════════════════ */}
        <section style={{ padding: '72px 0', background: C.bg }}>
          <div style={wrap}>
            <SecHeader title="Últimas Notícias" link="/noticias" />

            {/* Loading state */}
            {loadingNews ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{ display: 'inline-block', width: 40, height: 40, border: '3px solid #f3f3f3', borderTop: `3px solid ${C.blue}`, borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <p style={{ marginTop: 16, color: C.muted }}>Carregando notícias...</p>
              </div>
            ) : (
              <>
                {/* Category filters */}
                <div style={{ display: 'flex', gap: 7, marginBottom: 32, flexWrap: 'wrap', paddingBottom: 20, borderBottom: `1px solid ${C.border}` }}>
                  {cats.map(c => (
                    <button
                      key={c}
                      className={`cat-pill ${activeCat === c ? 'active' : ''}`}
                      onClick={() => setActiveCat(c)}
                      style={{
                        transition: 'all 0.15s',
                        cursor: 'pointer',
                        border: '1.5px solid',
                        borderRadius: '99px',
                        padding: '6px 16px',
                        fontSize: 12,
                        fontWeight: 500,
                        fontFamily: "'DM Sans', sans-serif",
                        background: activeCat === c ? C.blue : 'transparent',
                        color: activeCat === c ? 'white' : C.muted,
                        borderColor: activeCat === c ? C.blue : C.border
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* Debug info */}
                <div style={{ background: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: 8, padding: 12, marginBottom: 20, fontSize: 12 }}>
                  <strong>Debug:</strong> Encontrados {newsFromDB.length} artigos | Categoria: {activeCat}
                </div>

                {/* Cards */}
                {newsFromDB.length > 0 ? (
                  <div className="news-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
                    {newsFromDB.map((n, i) => <NewsArticleCard key={n.id} item={n} delay={Math.min(i, 5)} />)}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '60px 0' }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
                    <h3 style={{ fontSize: 20, fontWeight: 600, color: C.dark, marginBottom: 8 }}>Nenhuma notícia encontrada</h3>
                    <p style={{ color: C.muted }}>Tente selecionar outra categoria.</p>
                  </div>
                )}

                <div style={{ textAlign: 'center', marginTop: 48 }}>
                  <Link to="/noticias" className="btn-outline-h" style={{ background: 'transparent', color: C.blue, border: `2px solid ${C.blue}`, borderRadius: 10, padding: '11px 28px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    Carregar Mais Notícias
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>

        {/* ══════════════════════════════════════
            DIVIDER STRIP
        ══════════════════════════════════════ */}
        <div style={{ background: C.dark, padding: '13px 0', borderTop: `1px solid rgba(255,255,255,0.05)` }}>
          <div style={wrap}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.blue }} />
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2.8, color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}>
                Informação com responsabilidade · Angola em primeiro · 24/7
              </span>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.blue }} />
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            CELEPOD
        ══════════════════════════════════════ */}
        {!loadingPodcasts && podcastsFromDB.length > 0 && (
          <section style={{ padding: '72px 0', background: C.white, borderTop: `1px solid ${C.border}` }}>
            <div style={wrap}>
              <SecHeader
                eyebrow={<><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg> Podcast</>}
                title="CelePod"
                link="/celepod"
              />

              {/* Featured episode */}
              <div className="feat-pod card-h" style={{ display: 'flex', background: C.dark, borderRadius: 18, overflow: 'hidden', marginBottom: 52, boxShadow: `0 24px 60px rgba(11,17,32,0.18)` }}>
                <div className="pod-img img-z" style={{ width: '38%', flexShrink: 0, position: 'relative' }}>
                  <img src={featuredPodcast?.thumbnail || 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=700&h=700&fit=crop'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,17,32,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <button className="play-h" onClick={() => alert(`Reproduzindo: ${featuredPodcast?.title || 'O Futuro da Democracia em Angola'}`)}
                      style={{ width: 68, height: 68, borderRadius: '50%', background: C.blue, border: '3px solid rgba(255,255,255,0.5)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 4 }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                    </button>
                  </div>
                </div>
                <div style={{ padding: '36px 40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <span style={{ background: `${C.blue}28`, color: C.blue, fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 11px', borderRadius: 4 }}>Destaque</span>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: 5 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                      {featuredPodcast?.duration || 45} min
                    </span>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: 'white', lineHeight: 1.25, marginBottom: 12, letterSpacing: '-0.5px' }}>
                    {featuredPodcast?.title || 'O Futuro da Democracia em Angola'}
                  </h4>
                  <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, marginBottom: 24 }}>
                    {featuredPodcast?.description || 'Conversa aprofundada com especialistas políticos sobre os desafios e oportunidades do sistema democrático nacional.'}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                    <img src="https://i.pravatar.cc/100?img=8" alt="" style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.15)' }} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: 'white' }}>{featuredPodcast?.authorName || 'Dr. Pedro Costa'}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{featuredPodcast?.time || '2 dias atrás'}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button className="btn-h" onClick={() => alert('Reproduzindo')} style={{ background: C.blue, color: 'white', border: 'none', borderRadius: 10, padding: '11px 20px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: "'DM Sans', sans-serif" }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      Ouvir Agora
                    </button>
                    <button className="btn-outline-h" style={{ background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 10, padding: '11px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Ver Detalhes</button>
                  </div>
                </div>
              </div>

              {/* Episode grid */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                  <div style={{ width: 3, height: 20, background: C.blue, borderRadius: 2 }} />
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 800, color: C.dark }}>Episódios Recentes</h4>
                </div>
              </div>
              <div className="pod-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 52 }}>
                {podcastsFromDB.map((ep, i) => <EpisodeCard key={ep.id} ep={ep} delay={Math.min(i, 5)} />)}
              </div>

              {/* Subscribe */}
              <div style={{ background: `linear-gradient(135deg, ${C.dark} 0%, ${C.darkMid} 100%)`, borderRadius: 18, padding: '32px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap', border: `1px solid rgba(24,71,240,0.2)`, boxShadow: `0 0 48px rgba(24,71,240,0.1)` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 50, height: 50, borderRadius: 14, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: 17, fontWeight: 700, color: 'white', marginBottom: 4 }}>Assine o CelePod</h4>
                    <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.4)' }}>Receba novos episódios toda semana no seu email.</p>
                  </div>
                </div>
                <form onSubmit={submit} className="sub-form" style={{ display: 'flex', gap: 10, flex: 1, minWidth: 260, maxWidth: 420 }}>
                  <input type="email" placeholder="O seu email" value={email} onChange={e => setEmail(e.target.value)}
                    style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(24,71,240,0.35)', borderRadius: 9, padding: '10px 14px', fontSize: 13, color: 'white', fontFamily: "'DM Sans', sans-serif", outline: 'none' }} />
                  <button type="submit" className="btn-h" style={{ background: C.blue, color: 'white', border: 'none', borderRadius: 9, padding: '10px 20px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' }}>
                    Assinar
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        <Footer />
      </div>
    </>
  );
};

export default Home;
