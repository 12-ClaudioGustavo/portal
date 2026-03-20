import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

/* ─── TOKENS ────────────────────────────────────────────── */
const C = {
  blue:     '#1847F0',
  blueDark: '#1033B8',
  blueXLight:'#EEF3FF',
  blueGlow: 'rgba(24,71,240,0.15)',
  dark:     '#0B1120',
  darkMid:  '#162044',
  white:    '#FFFFFF',
  bg:       '#F5F7FF',
  card:     '#FFFFFF',
  muted:    '#6374A0',
  border:   '#E2E8F8',
  green:    '#05C98A',
};

/* ─── CATEGORY PILL ─────────────────────────────────────── */
const CatBadge = ({ label }) => (
  <span style={{ display: 'inline-block', fontSize: 9.5, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', padding: '4px 9px', borderRadius: 4, background: `${C.blue}18`, color: C.blue }}>
    {label}
  </span>
);

/* ─── NEWS CARD ─────────────────────────────────────────── */
const NewsArticleCard = ({ item, delay = 0 }) => (
  <div className={`card-h fu-${delay}`} style={{ background: C.card, borderRadius: 14, overflow: 'hidden', border: `1px solid ${C.border}`, transition: 'transform 0.22s ease, box-shadow 0.22s ease', cursor: 'pointer' }}>
    <Link to={`/noticia/${item.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="img-z" style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
        <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.55s ease' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,17,32,0.35) 0%, transparent 55%)' }} />
        <div style={{ position: 'absolute', top: 12, left: 12 }}><CatBadge label={item.cat} /></div>
      </div>
      <div style={{ padding: '16px 18px 18px' }}>
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15.5, fontWeight: 700, lineHeight: 1.38, color: C.dark, marginBottom: 8, letterSpacing: '-0.2px' }}>{item.title}</h4>
        <p style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.65, marginBottom: 14 }}>{item.desc}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <span style={{ fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {item.time}
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: C.blue, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans', sans-serif" }}>
            Ler mais
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </div>
      </div>
    </Link>
  </div>
);

/* ─── SECTION HEADER ────────────────────────────────────── */
const SecHeader = ({ title, count }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 4, height: 30, background: C.blue, borderRadius: 2 }} />
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 800, color: C.dark, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
          {title}
          {count && <span style={{ fontSize: 14, color: C.muted, fontWeight: 400, marginLeft: 8 }}>({count} artigos)</span>}
        </h3>
      </div>
    </div>
  </div>
);

/* ─── PAGINATION ─────────────────────────────────────── */
const Pagination = ({ current, total, pages, onPageChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleSearch = (e) => {
    e.preventDefault();
    // Implementar busca
    window.location.href = `/noticias?search=${encodeURIComponent(searchTerm)}`;
  };

  if (pages <= 1) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 48, paddingTop: 32, borderTop: `1px solid ${C.border}`, flexWrap: 'wrap', gap: 20 }}>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, flex: 1, maxWidth: 400 }}>
        <input
          type="text"
          placeholder="Buscar notícias..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: '10px 14px',
            border: `1.5px solid ${C.border}`,
            borderRadius: 8,
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            outline: 'none',
            transition: 'border-color 0.18s'
          }}
          onFocus={(e) => e.target.style.borderColor = C.blue}
          onBlur={(e) => e.target.style.borderColor = C.border}
        />
        <button
          type="submit"
          style={{
            background: C.blue,
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: '10px 20px',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.18s'
          }}
          onMouseOver={(e) => {
            e.target.style.background = C.blueDark;
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseOut={(e) => {
            e.target.style.background = C.blue;
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Buscar
        </button>
      </form>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          onClick={() => onPageChange(current - 1)}
          disabled={current === 1}
          style={{
            background: current === 1 ? C.bg : C.white,
            color: current === 1 ? C.muted : C.dark,
            border: `1px solid ${C.border}`,
            borderRadius: 8,
            padding: '8px 12px',
            fontSize: 14,
            cursor: current === 1 ? 'not-allowed' : 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: 4
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Anterior
        </button>

        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: Math.min(pages, 5) }, (_, i) => {
            let pageNum;
            if (pages <= 5) {
              pageNum = i + 1;
            } else if (current <= 3) {
              pageNum = i + 1;
            } else if (current >= pages - 2) {
              pageNum = pages - 4 + i;
            } else {
              pageNum = current - 2 + i;
            }

            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                style={{
                  background: pageNum === current ? C.blue : C.white,
                  color: pageNum === current ? 'white' : C.dark,
                  border: `1px solid ${pageNum === current ? C.blue : C.border}`,
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 14,
                  fontWeight: pageNum === current ? 600 : 400,
                  cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                  minWidth: '36px'
                }}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(current + 1)}
          disabled={current === pages}
          style={{
            background: current === pages ? C.bg : C.white,
            color: current === pages ? C.muted : C.dark,
            border: `1px solid ${C.border}`,
            borderRadius: 8,
            padding: '8px 12px',
            fontSize: 14,
            cursor: current === pages ? 'not-allowed' : 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: 4
          }}
        >
          Próximo
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   NOTÍCIAS PAGE
══════════════════════════════════════════════════════════ */
const Noticias = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    current: 1,
    limit: 12,
    total: 0,
    pages: 0
  });
  const [activeCat, setActiveCat] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const cats = ['Todos', 'Economia', 'Política', 'Esportes', 'Saúde', 'Tecnologia', 'Cultura'];

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: pagination.current,
          limit: pagination.limit
        });

        if (activeCat !== 'Todos') {
          params.append('category', activeCat);
        }

        if (searchQuery) {
          params.append('search', searchQuery);
        }

        const response = await fetch(`http://localhost:5000/api/home/articles?${params}`);
        if (response.ok) {
          const data = await response.json();
          setArticles(data.articles || []);
          // Para compatibilidade com a paginação, simulamos dados de paginação
          setPagination(prev => ({
            ...prev,
            total: data.articles?.length || 0,
            pages: Math.ceil((data.articles?.length || 0) / prev.limit)
          }));
        } else {
          console.error('Erro ao buscar artigos:', response.status);
        }
      } catch (error) {
        console.error('Erro na requisição de artigos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [pagination.current, activeCat, searchQuery]);

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, current: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, color: C.dark, minHeight: '100vh' }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${C.bg}; font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: ${C.blue}; border-radius: 3px; }

        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(18px) scale(0.98) } to { opacity: 1; transform: translateY(0) scale(1) } }

        .fu-0 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-1 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.08s both; }
        .fu-2 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.16s both; }
        .fu-3 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.24s both; }
        .fu-4 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.32s both; }
        .fu-5 { animation: slideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.40s both; }

        .card-h { transition: transform 0.22s ease, box-shadow 0.22s ease; cursor: pointer; }
        .card-h:hover { transform: translateY(-4px); box-shadow: 0 20px 48px ${C.blueGlow}; }

        .img-z img { transition: transform 0.55s ease; }
        .img-z:hover img { transform: scale(1.06); }

        @media (max-width: 960px) {
          .news-grid  { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .news-grid  { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Header />
      
      <main style={{ padding: '32px 0' }}>
        <div style={wrap}>
          <SecHeader title="Todas as Notícias" count={pagination.total} />

          {/* Category filters */}
          <div style={{ display: 'flex', gap: 7, marginBottom: 32, flexWrap: 'wrap', paddingBottom: 20, borderBottom: `1px solid ${C.border}` }}>
            {cats.map(c => (
              <button 
                key={c} 
                className={`cat-pill ${activeCat === c ? 'active' : ''}`} 
                onClick={() => {
                  setActiveCat(c);
                  setPagination(prev => ({ ...prev, current: 1 }));
                }}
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

          {/* Loading state */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ display: 'inline-block', width: 40, height: 40, border: '3px solid #f3f3f3', borderTop: `3px solid ${C.blue}`, borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
              <p style={{ marginTop: 16, color: C.muted }}>Carregando notícias...</p>
            </div>
          ) : (
            <>
              {/* Articles grid */}
              <div className="news-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 32 }}>
                {articles.map((article, i) => (
                  <NewsArticleCard key={article.id} item={article} delay={Math.min(i, 5)} />
                ))}
              </div>

              {/* Empty state */}
              {articles.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: C.dark, marginBottom: 8 }}>Nenhuma notícia encontrada</h3>
                  <p style={{ color: C.muted }}>Tente ajustar os filtros ou buscar por outros termos.</p>
                </div>
              )}

              {/* Pagination */}
              <Pagination 
                current={pagination.current}
                total={pagination.total}
                pages={pagination.pages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Noticias;
