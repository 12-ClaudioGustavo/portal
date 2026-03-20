import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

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

/* ─── FONT INJECTOR ─────────────────────────────────────── */
const FontInjector = () => {
  useEffect(() => {
    const l = document.createElement('link');
    l.rel  = 'stylesheet';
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

    @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: translateY(0) } }

    .btn-h { transition: all 0.18s; }
    .btn-h:hover { filter: brightness(1.1); transform: translateY(-1px); box-shadow: 0 8px 24px ${blueGlow}; }

    .btn-outline-h { transition: all 0.18s; }
    .btn-outline-h:hover { background: ${blue} !important; color: white !important; }

    .cat-pill { transition: all 0.15s; cursor: pointer; border: 1.5px solid ${border}; border-radius: 99px; padding: 6px 16px; font-size: 12px; font-weight: 500; font-family: 'DM Sans', sans-serif; background: transparent; color: ${muted}; }
    .cat-pill:hover { border-color: ${blue}; color: ${blue}; }

    .link-h { transition: color 0.15s; }
    .link-h:hover { color: ${blue} !important; }

    @media (max-width: 768px) {
      .article-content { font-size: 16px !important; }
      .article-meta { flex-direction: column !important; align-items: flex-start !important; gap: 8px !important; }
    }
  `}</style>
);

/* ─── CATEGORY PILL ─────────────────────────────────────── */
const CatBadge = ({ label }) => (
  <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', padding: '5px 10px', borderRadius: 4, background: `${C.blue}18`, color: C.blue }}>
    {label}
  </span>
);

/* ─── ARTICLE METADATA ─────────────────────────────────── */
const ArticleMeta = ({ article }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, padding: '16px 0', borderBottom: `1px solid ${C.border}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <img 
        src={`https://i.pravatar.cc/100?u=${article.authorName}`} 
        alt={article.authorName} 
        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${C.border}` }} 
      />
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginBottom: 2 }}>{article.authorName}</div>
        <div style={{ fontSize: 12, color: C.muted }}>Jornalista</div>
      </div>
    </div>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        <span style={{ fontSize: 12, color: C.muted }}>{article.readTime || 5} min de leitura</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 12s4-8 4-8 4 8"/>
          <path d="M21 12s-4-8-4-8-4 8"/>
        </svg>
        <span style={{ fontSize: 12, color: C.muted }}>{article.views?.toLocaleString('pt-BR') || 0} visualizações</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span style={{ fontSize: 12, color: C.muted }}>
          {new Date(article.publishedAt || article.createdAt).toLocaleDateString('pt-PT', { 
            day: '2-digit', 
            month: 'long', 
            year: 'numeric' 
          })}
        </span>
      </div>
    </div>
  </div>
);

/* ─── RELATED ARTICLES ─────────────────────────────────── */
const RelatedArticles = ({ articles, currentArticleId }) => {
  if (!articles || articles.length === 0) return null;

  return (
    <section style={{ padding: '48px 0', background: C.white, borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ 
          fontSize: 24, 
          fontWeight: 800, 
          color: C.dark, 
          marginBottom: 24,
          fontFamily: "'Playfair Display', serif",
          letterSpacing: '-0.5px'
        }}>
          Matérias Relacionadas
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 20 
        }}>
          {articles
            .filter(article => article.id !== currentArticleId)
            .slice(0, 3)
            .map((article, index) => (
              <Link 
                key={article.id} 
                to={`/noticia/${article.slug}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="card-h" style={{ 
                  background: C.card, 
                  borderRadius: 12, 
                  overflow: 'hidden', 
                  border: `1px solid ${C.border}`,
                  transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
                    <img 
                      src={article.featuredImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop'} 
                      alt={article.title} 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover', 
                        display: 'block',
                        transition: 'transform 0.55s ease'
                      }} 
                    />
                    <div style={{ 
                      position: 'absolute', 
                      inset: 0, 
                      background: 'linear-gradient(to top, rgba(11,17,32,0.35) 0%, transparent 55%)' 
                    }} />
                    <div style={{ position: 'absolute', top: 12, left: 12 }}>
                      <CatBadge label={article.category?.toUpperCase() || 'NOTÍCIA'} />
                    </div>
                  </div>
                  <div style={{ padding: '16px 18px' }}>
                    <h4 style={{ 
                      fontSize: 14, 
                      fontWeight: 700, 
                      lineHeight: 1.38, 
                      color: C.dark, 
                      marginBottom: 8,
                      fontFamily: "'Playfair Display', serif"
                    }}>
                      {article.title}
                    </h4>
                    <p style={{ 
                      fontSize: 12, 
                      color: C.muted, 
                      lineHeight: 1.6, 
                      marginBottom: 12,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {article.excerpt || article.content?.substring(0, 120) + '...'}
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between', 
                      borderTop: `1px solid ${C.border}`, 
                      paddingTop: 12 
                    }}>
                      <span style={{ fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {new Date(article.publishedAt || article.createdAt).toLocaleDateString('pt-PT', { 
                          day: '2-digit', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: C.blue, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans', sans-serif" }}>
                        Ler mais
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════════════════
   NOTÍCIA VIEW
════════════════════════════════════════════════════════ */
const NoticiaView = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Buscar artigo por slug
        const response = await fetch(`http://localhost:5000/api/articles/slug/${slug}`);
        
        if (response.ok) {
          const data = await response.json();
          setArticle(data.article);
          
          // Buscar artigos relacionados
          if (data.article && data.article.category) {
            const relatedResponse = await fetch(`http://localhost:5000/api/home/articles?limit=6&category=${data.article.category}`);
            if (relatedResponse.ok) {
              const relatedData = await relatedResponse.json();
              setRelatedArticles(relatedData.articles || []);
            }
          }
        } else if (response.status === 404) {
          setError('Artigo não encontrado');
        } else {
          setError('Erro ao carregar artigo');
        }
      } catch (err) {
        console.error('Erro ao buscar artigo:', err);
        setError('Erro ao carregar artigo');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  const wrap = { maxWidth: 800, margin: '0 auto', padding: '0 24px' };

  if (loading) {
    return (
      <>
        <FontInjector />
        <GlobalStyle {...C} />
        <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, minHeight: '100vh' }}>
          <Header />
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '60px 0' 
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                display: 'inline-block', 
                width: 40, 
                height: 40, 
                border: '3px solid #f3f3f3', 
                borderTop: `3px solid ${C.blue}`, 
                borderRadius: '50%', 
                animation: 'spin 1s linear infinite' 
              }}></div>
              <p style={{ marginTop: 16, color: C.muted, fontSize: 16 }}>Carregando matéria...</p>
            </div>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <FontInjector />
        <GlobalStyle {...C} />
        <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, minHeight: '100vh' }}>
          <Header />
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '60px 0' 
          }}>
            <div style={{ textAlign: 'center', background: C.white, borderRadius: 12, padding: '40px', maxWidth: 400 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>😞</div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 8 }}>{error}</h2>
              <p style={{ color: C.muted, marginBottom: 24 }}>
                {error === 'Artigo não encontrado' 
                  ? 'O artigo que você procura não foi encontrado ou foi removido.'
                  : 'Ocorreu um erro ao carregar o artigo. Tente novamente mais tarde.'
                }
              </p>
              <Link 
                to="/noticias" 
                className="btn-outline-h"
                style={{ 
                  background: 'transparent', 
                  color: C.blue, 
                  border: `2px solid ${C.blue}`, 
                  borderRadius: 8, 
                  padding: '10px 20px', 
                  fontSize: 14, 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  fontFamily: "'DM Sans', sans-serif",
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                Ver todas as notícias
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <>
      <FontInjector />
      <GlobalStyle {...C} />
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, color: C.dark }}>
        <Header />
        
        {/* Breadcrumb */}
        <div style={{ background: C.white, padding: '12px 0', borderBottom: `1px solid ${C.border}` }}>
          <div style={wrap}>
            <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <Link to="/" style={{ color: C.muted, textDecoration: 'none' }}>Home</Link>
              <span style={{ color: C.muted }}> / </span>
              <Link to="/noticias" style={{ color: C.muted, textDecoration: 'none' }}>Notícias</Link>
              <span style={{ color: C.muted }}> / </span>
              <span style={{ color: C.dark, fontWeight: 500 }}>{article.title}</span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <div style={{ background: C.white, padding: '40px 0' }}>
          <div style={wrap}>
            <div style={{ marginBottom: 24 }}>
              <CatBadge label={article.category?.toUpperCase() || 'NOTÍCIA'} />
            </div>
            
            <h1 style={{ 
              fontSize: 32, 
              fontWeight: 900, 
              lineHeight: 1.2, 
              color: C.dark, 
              marginBottom: 16,
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '-0.5px'
            }}>
              {article.title}
            </h1>
            
            <ArticleMeta article={article} />
          </div>
        </div>

        {/* Featured Image */}
        {article.featuredImage && (
          <div style={{ background: C.dark, padding: '20px 0' }}>
            <div style={wrap}>
              <div style={{ 
                borderRadius: 12, 
                overflow: 'hidden', 
                boxShadow: '0 20px 60px rgba(11,17,32,0.3)'
              }}>
                <img 
                  src={article.featuredImage} 
                  alt={article.title} 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    maxHeight: '400px', 
                    objectFit: 'cover', 
                    display: 'block'
                  }} 
                />
              </div>
            </div>
          </div>
        )}

        {/* Article Content */}
        <div style={{ background: C.white, padding: '40px 0' }}>
          <div style={wrap}>
            <div 
              className="article-content"
              style={{ 
                fontSize: 18, 
                lineHeight: 1.7, 
                color: C.dark, 
                marginBottom: 32,
                fontFamily: "'DM Sans', sans-serif"
              }}
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
            
            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px' }}>Tags</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {article.tags.map((tag, index) => (
                    <span 
                      key={index}
                      style={{ 
                        background: `${C.blue}15`, 
                        color: C.blue, 
                        padding: '6px 12px', 
                        borderRadius: 20, 
                        fontSize: 12, 
                        fontWeight: 500,
                        border: `1px solid ${C.blue}30`
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Share Section */}
        <div style={{ background: C.bg, padding: '32px 0' }}>
          <div style={wrap}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '24px 0', 
              borderTop: `1px solid ${C.border}`,
              borderBottom: `1px solid ${C.border}`
            }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: C.dark, marginBottom: 8 }}>Compartilhar esta matéria</h3>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button 
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: article.title,
                          text: article.excerpt || article.content?.substring(0, 200),
                          url: window.location.href
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link copiado para a área de transferência!');
                      }
                    }}
                    className="btn-h"
                    style={{ 
                      background: C.blue, 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: 8, 
                      padding: '10px 16px', 
                      fontSize: 14, 
                      fontWeight: 600, 
                      cursor: 'pointer', 
                      fontFamily: "'DM Sans', sans-serif",
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="18" cy="5" r="3"/>
                      <circle cx="6" cy="12" r="3"/>
                      <circle cx="18" cy="19" r="3"/>
                      <line x1="8.7" y1="8.7" x2="15.3" y2="15.3"/>
                    </svg>
                    Compartilhar
                  </button>
                </div>
              </div>
              
              <div>
                <Link 
                  to="/noticias"
                  className="btn-outline-h"
                  style={{ 
                    background: 'transparent', 
                    color: C.blue, 
                    border: `2px solid ${C.blue}`, 
                    borderRadius: 8, 
                    padding: '10px 20px', 
                    fontSize: 14, 
                    fontWeight: 600, 
                    cursor: 'pointer', 
                    fontFamily: "'DM Sans', sans-serif",
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                  Ver mais notícias
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <RelatedArticles articles={relatedArticles} currentArticleId={article.id} />
        
        <Footer />
      </div>
    </>
  );
};

export default NoticiaView;
