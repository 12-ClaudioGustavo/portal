import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const API_URL = 'http://localhost:5000/api';

/* ─── ICONS ──────────────────────────────────────────────── */
const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none", strokeWidth = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const PlusIcon = () => <Icon d="M12 5v14M5 12h14" />;
const SearchIcon = () => <Icon d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
const EditIcon = () => <Icon d={["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"]} />;
const TrashIcon = () => <Icon d={["M3 6h18", "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"]} />;
const SunIcon = () => <Icon d={["M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7z", "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"]} />;
const MoonIcon = () => <Icon d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />;
const XIcon = () => <Icon d="M18 6L6 18M6 6l12 12" />;
const TagIcon = () => <Icon d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01" />;
const ImageIcon = () => <Icon d={["M21 19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14z", "M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "M21 15l-5-5L5 21"]} />;
const FileIcon = () => <Icon d={["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8M16 17H8M10 9H8"]} />;

/* ─── STATUS CONFIG ──────────────────────────────────────── */
const STATUS_CONFIG = {
  publicado: { label: "Publicado", dotColor: "#10B981" },
  rascunho:  { label: "Rascunho",  dotColor: "#3B82F6" },
  revisao:   { label: "Revisão",   dotColor: "#F59E0B" },
  arquivado: { label: "Arquivado", dotColor: "#6B7394" },
};

const CATEGORIES = ["politica","economia","cultura","desporto","tecnologia","sociedade","internacional"];

/* ─── FIELD COMPONENT ────────────────────────────────────── */
const Field = ({ label, children, hint }) => (
  <div>
    <label style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
      {hint && <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.5 }}>{hint}</span>}
    </label>
    {children}
  </div>
);

/* ─── MAIN COMPONENT ─────────────────────────────────────── */
export default function ArticlesPage() {
  const { user, token } = useAuth();
  const { theme: t, toggleTheme, mode } = useTheme();
  const [articles, setArticles]             = useState([]);
  const [loading, setLoading]               = useState(true);
  const [searchTerm, setSearchTerm]         = useState('');
  const [filterStatus, setFilterStatus]     = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal]   = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [deleteConfirm, setDeleteConfirm]   = useState(null); // article id awaiting confirm
  const [saving, setSaving]                 = useState(false);

  const [formData, setFormData] = useState({
    title: '', content: '', excerpt: '',
    category: 'politica', tags: [],
    status: 'rascunho', featuredImage: ''
  });
  const [tagInput, setTagInput] = useState('');

  /* ── API ── */
  useEffect(() => { fetchArticles(); }, [token, filterStatus, filterCategory]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filterStatus !== 'all') params.append('status', filterStatus);
      if (filterCategory !== 'all') params.append('category', filterCategory);
      if (searchTerm) params.append('search', searchTerm);
      const res = await fetch(`${API_URL}/articles?${params}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) { const data = await res.json(); setArticles(data.articles); }
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleCreateArticle = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${API_URL}/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...formData, authorName: user.name })
      });
      if (res.ok) { setShowCreateModal(false); resetForm(); fetchArticles(); }
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const handleUpdateArticle = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${API_URL}/articles/${selectedArticle._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (res.ok) { setShowEditModal(false); resetForm(); fetchArticles(); }
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  const handleDeleteArticle = async (articleId) => {
    try {
      const res = await fetch(`${API_URL}/articles/${articleId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) { setDeleteConfirm(null); fetchArticles(); }
    } catch (e) { console.error(e); }
  };

  const handleEditArticle = (article) => {
    setSelectedArticle(article);
    setFormData({
      title: article.title, content: article.content || '',
      excerpt: article.excerpt || '', category: article.category,
      tags: article.tags || [], status: article.status,
      featuredImage: article.featuredImage || ''
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', excerpt: '', category: 'politica', tags: [], status: 'rascunho', featuredImage: '' });
    setTagInput(''); setSelectedArticle(null);
  };

  const addTag = () => {
    const v = tagInput.trim();
    if (v && !formData.tags.includes(v)) {
      setFormData({ ...formData, tags: [...formData.tags, v] });
      setTagInput('');
    }
  };

  const removeTag = (tag) => setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });

  const field = (key, val) => setFormData(f => ({ ...f, [key]: val }));

  const filteredArticles = articles.filter(a => {
    const q = searchTerm.toLowerCase();
    return (
      (a.title.toLowerCase().includes(q) || a.authorName.toLowerCase().includes(q)) &&
      (filterStatus === 'all' || a.status === filterStatus) &&
      (filterCategory === 'all' || a.category === filterCategory)
    );
  });

  /* ── STYLES ── */
  const inputStyle = {
    width: '100%', background: t.inputBg, border: `1px solid ${t.border}`,
    borderRadius: 9, padding: '10px 13px', fontSize: 13.5, color: t.text,
    outline: 'none', fontFamily: "'DM Sans', sans-serif",
    transition: 'border-color 0.15s',
  };

  const modalOpen = showCreateModal || showEditModal;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 99px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px) scale(0.98); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-20px) scale(0.98); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .row-tr { transition: background 0.1s; cursor: default; }
        .row-tr:hover td { background: ${t.subtle}; }
        .icon-action { transition: background 0.15s, transform 0.1s; }
        .icon-action:hover { transform: scale(1.08); }
        .filter-input:focus { border-color: ${t.blue} !important; }
        .pill-filter { transition: all 0.15s; cursor: pointer; }
        .pill-filter:hover { border-color: ${t.blue} !important; color: ${t.blue} !important; }
      `}</style>

      <div style={{ background: t.bg, minHeight: '100vh', fontFamily: "'DM Sans', sans-serif", color: t.text }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '32px 24px', animation: 'fadeUp 0.3s ease forwards' }}>

          {/* ── PAGE HEADER ── */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 4 }}>Artigos</h1>
              <p style={{ fontSize: 13.5, color: t.muted }}>
                {loading ? '…' : `${filteredArticles.length} artigo${filteredArticles.length !== 1 ? 's' : ''}`}
                {filterStatus !== 'all' && ` · ${STATUS_CONFIG[filterStatus]?.label}`}
                {filterCategory !== 'all' && ` · ${filterCategory}`}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {/* Theme toggle */}
              <button onClick={toggleTheme} style={{
                background: 'none', border: `1px solid ${t.border}`, borderRadius: 8,
                width: 38, height: 38, cursor: 'pointer', color: t.muted,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
              <button onClick={() => { resetForm(); setShowCreateModal(true); }} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                background: t.blue, color: '#fff', border: 'none',
                borderRadius: 9, padding: '0 18px', height: 38,
                fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: `0 2px 12px ${t.blueDim}`,
              }}>
                <PlusIcon /> Novo Artigo
              </button>
            </div>
          </div>


          {/* ── FILTERS AND SEARCH ── */}
          <div style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: 12, padding: '16px 18px', marginBottom: 18,
            display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap',
          }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
              <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: t.muted, pointerEvents: 'none' }}>
                <SearchIcon />
              </span>
              <input
                className="filter-input"
                type="text"
                placeholder="Pesquisar artigos..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && fetchArticles()}
                style={{ ...inputStyle, paddingLeft: 36 }}
              />
            </div>

            {/* Status pills */}
            <div style={{ display: 'flex', gap: 6 }}>
              {[['all', 'Todos'], ['publicado', 'Publicado'], ['rascunho', 'Rascunho'], ['revisao', 'Revisão'], ['arquivado', 'Arquivado']].map(([val, lbl]) => {
                const active = filterStatus === val;
                const cfg = STATUS_CONFIG[val];
                return (
                  <button key={val} className="pill-filter" onClick={() => setFilterStatus(val)} style={{
                    border: `1px solid ${active ? t.blue : t.border}`,
                    background: active ? t.blueDim : 'transparent',
                    color: active ? t.blue : t.muted,
                    borderRadius: 99, padding: '5px 12px',
                    fontSize: 12.5, fontWeight: active ? 600 : 400,
                    cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                    display: 'flex', alignItems: 'center', gap: 5,
                  }}>
                    {cfg && <span style={{ width: 5, height: 5, borderRadius: '50%', background: active ? t.blue : cfg.dotColor, display: 'inline-block' }} />}
                    {lbl}
                  </button>
                );
              })}
            </div>

            {/* Category select */}
            <select
              className="filter-input"
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              style={{ ...inputStyle, width: 'auto', paddingRight: 28, cursor: 'pointer' }}
            >
              <option value="all">Todas categorias</option>
              {CATEGORIES.map(c => <option key={c} value={c} style={{ textTransform: 'capitalize' }}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>

          {/* ── TABLE ── */}
          <div style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: 14, overflow: 'hidden',
            boxShadow: mode === 'dark' ? '0 1px 4px rgba(0,0,0,0.3)' : '0 1px 4px rgba(0,0,0,0.06)',
          }}>
            {loading ? (
              <div style={{ padding: '80px 0', textAlign: 'center', color: t.muted, fontSize: 14 }}>
                <div style={{ marginBottom: 12, opacity: 0.4 }}><FileIcon /></div>
                A carregar artigos…
              </div>
            ) : filteredArticles.length === 0 ? (
              <div style={{ padding: '72px 0', textAlign: 'center', color: t.muted }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: t.subtle, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: t.muted }}>
                  <FileIcon />
                </div>
                <p style={{ fontSize: 15, fontWeight: 600, color: t.text, marginBottom: 6 }}>Nenhum artigo encontrado</p>
                <p style={{ fontSize: 13, marginBottom: 20 }}>
                  {searchTerm ? `Sem resultados para "${searchTerm}"` : 'Comece por criar o primeiro artigo'}
                </p>
                <button onClick={() => { resetForm(); setShowCreateModal(true); }} style={{
                  background: t.blueDim, color: t.blue, border: 'none',
                  borderRadius: 8, padding: '8px 18px', fontSize: 13, fontWeight: 600,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>+ Novo Artigo</button>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                      {['Artigo', 'Autor', 'Categoria', 'Estado', 'Visualizações', 'Data', ''].map((h, i) => (
                        <th key={i} style={{
                          padding: '11px 18px', textAlign: 'left',
                          fontSize: 11, fontWeight: 600, color: t.muted,
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                          whiteSpace: 'nowrap',
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredArticles.map((article, idx) => {
                      const cfg = STATUS_CONFIG[article.status] || STATUS_CONFIG['rascunho'];
                      const isLast = idx === filteredArticles.length - 1;
                      return (
                        <tr key={article._id} className="row-tr">
                          {/* Artigo */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}`, maxWidth: 300 }}>
                            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {article.title}
                            </div>
                            {article.excerpt && (
                              <div style={{ fontSize: 12, color: t.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {article.excerpt}
                              </div>
                            )}
                          </td>

                          {/* Autor */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <img src={`https://i.pravatar.cc/28?u=${article.authorName}`} alt="" style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0 }} />
                              <span style={{ fontSize: 13, color: t.text }}>{article.authorName}</span>
                            </div>
                          </td>

                          {/* Categoria */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}` }}>
                            <span style={{ fontSize: 12.5, color: t.muted, textTransform: 'capitalize' }}>{article.category}</span>
                          </td>

                          {/* Estado */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}` }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                              <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.dotColor, flexShrink: 0 }} />
                              <span style={{ fontSize: 12.5, color: cfg.dotColor, fontWeight: 500 }}>{cfg.label}</span>
                            </div>
                          </td>

                          {/* Views */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}` }}>
                            <span style={{ fontSize: 13.5, fontWeight: 600 }}>
                              {article.views ? article.formatViews?.() ?? article.views.toLocaleString('pt-BR') : '—'}
                            </span>
                          </td>

                          {/* Data */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>
                            <span style={{ fontSize: 12.5, color: t.muted }}>
                              {new Date(article.createdAt || article.publishedAt).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          </td>

                          {/* Ações */}
                          <td style={{ padding: '14px 18px', borderBottom: isLast ? 'none' : `1px solid ${t.border}` }}>
                            <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                              <button className="icon-action" onClick={() => handleEditArticle(article)} title="Editar" style={{
                                width: 32, height: 32, borderRadius: 7, border: 'none', cursor: 'pointer',
                                background: t.blueDim, color: t.blue,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}><EditIcon /></button>
                              <button className="icon-action" onClick={() => setDeleteConfirm(article._id)} title="Eliminar" style={{
                                width: 32, height: 32, borderRadius: 7, border: 'none', cursor: 'pointer',
                                background: t.negativeDim, color: t.negative,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}><TrashIcon /></button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* ── DELETE CONFIRM ── */}
        {deleteConfirm && (
          <div onClick={() => setDeleteConfirm(null)} style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            animation: 'fadeIn 0.2s ease',
          }}>
            <div onClick={e => e.stopPropagation()} style={{
              background: t.card, border: `1px solid ${t.border}`,
              borderRadius: 14, padding: '28px 28px 24px', width: 360,
              animation: 'slideUp 0.2s ease',
              boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, background: t.negativeDim, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: t.negative }}>
                <TrashIcon />
              </div>
              <p style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Eliminar artigo?</p>
              <p style={{ fontSize: 13.5, color: t.muted, marginBottom: 22 }}>Esta ação é irreversível. O artigo será removido permanentemente.</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setDeleteConfirm(null)} style={{
                  flex: 1, background: t.subtle, border: `1px solid ${t.border}`,
                  borderRadius: 8, padding: '9px', fontSize: 13.5, fontWeight: 600,
                  cursor: 'pointer', color: t.text, fontFamily: "'DM Sans', sans-serif",
                }}>Cancelar</button>
                <button onClick={() => handleDeleteArticle(deleteConfirm)} style={{
                  flex: 1, background: t.negative, border: 'none', borderRadius: 8,
                  padding: '9px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
                  color: '#fff', fontFamily: "'DM Sans', sans-serif",
                }}>Eliminar</button>
              </div>
            </div>
          </div>
        )}

        {/* ── CREATE / EDIT MODAL ── */}
        {modalOpen && (
          <div onClick={() => { setShowCreateModal(false); setShowEditModal(false); resetForm(); }} style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: 20, animation: 'fadeIn 0.2s ease',
          }}>
            <div onClick={e => e.stopPropagation()} style={{
              background: t.card, border: `1px solid ${t.border}`,
              borderRadius: 16, width: '100%', maxWidth: 720,
              maxHeight: '92vh', display: 'flex', flexDirection: 'column',
              animation: 'slideUp 0.25s ease',
              boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
            }}>
              {/* Modal Header */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '18px 24px', borderBottom: `1px solid ${t.border}`, flexShrink: 0,
              }}>
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>{showCreateModal ? 'Novo Artigo' : 'Editar Artigo'}</h2>
                  {showEditModal && selectedArticle && (
                    <p style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>{selectedArticle.title}</p>
                  )}
                </div>
                <button onClick={() => { setShowCreateModal(false); setShowEditModal(false); resetForm(); }} style={{
                  background: t.subtle, border: 'none', borderRadius: 7, width: 32, height: 32,
                  cursor: 'pointer', color: t.muted, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}><XIcon /></button>
              </div>

              {/* Modal Body */}
              <div style={{ overflowY: 'auto', padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>

                <Field label="Título" hint="Obrigatório">
                  <input className="filter-input" type="text" value={formData.title}
                    onChange={e => field('title', e.target.value)}
                    style={{ ...inputStyle, fontSize: 15, fontWeight: 500 }}
                    placeholder="Escreva o título do artigo" />
                </Field>

                <Field label="Resumo" hint="Opcional · máx. 160 car.">
                  <textarea value={formData.excerpt} onChange={e => field('excerpt', e.target.value)}
                    style={{ ...inputStyle, minHeight: 70, resize: 'vertical', lineHeight: 1.5 }}
                    placeholder="Breve descrição que aparece nas listagens e SEO" />
                </Field>

                <Field label="Conteúdo">
                  <textarea value={formData.content} onChange={e => field('content', e.target.value)}
                    style={{ ...inputStyle, minHeight: 180, resize: 'vertical', lineHeight: 1.6 }}
                    placeholder="Escreva o conteúdo completo do artigo…" />
                </Field>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <Field label="Categoria">
                    <select className="filter-input" value={formData.category} onChange={e => field('category', e.target.value)}
                      style={{ ...inputStyle, cursor: 'pointer' }}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                    </select>
                  </Field>
                  <Field label="Estado">
                    <select className="filter-input" value={formData.status} onChange={e => field('status', e.target.value)}
                      style={{ ...inputStyle, cursor: 'pointer' }}>
                      <option value="rascunho">Rascunho</option>
                      <option value="revisao">Em Revisão</option>
                      <option value="publicado">Publicado</option>
                      <option value="arquivado">Arquivado</option>
                    </select>
                  </Field>
                </div>

                <Field label="Tags" hint="Enter ou botão para adicionar">
                  <div style={{ display: 'flex', gap: 8, marginBottom: formData.tags.length ? 10 : 0 }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                      <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: t.muted, pointerEvents: 'none' }}>
                        <TagIcon />
                      </span>
                      <input className="filter-input" type="text" value={tagInput}
                        onChange={e => setTagInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                        style={{ ...inputStyle, paddingLeft: 36 }}
                        placeholder="Nova tag…" />
                    </div>
                    <button onClick={addTag} style={{
                      background: t.blueDim, color: t.blue, border: 'none',
                      borderRadius: 9, padding: '0 14px', fontSize: 13, fontWeight: 600,
                      cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
                    }}>Adicionar</button>
                  </div>
                  {formData.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {formData.tags.map((tag, i) => (
                        <span key={i} style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          background: t.blueDim, color: t.blue,
                          borderRadius: 99, padding: '4px 10px', fontSize: 12, fontWeight: 500,
                        }}>
                          {tag}
                          <button onClick={() => removeTag(tag)} style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: t.blue, display: 'flex', padding: 0, opacity: 0.7,
                            lineHeight: 1,
                          }}><XIcon /></button>
                        </span>
                      ))}
                    </div>
                  )}
                </Field>

                <Field label="Imagem de Destaque" hint="URL público da imagem">
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: t.muted, pointerEvents: 'none' }}>
                      <ImageIcon />
                    </span>
                    <input className="filter-input" type="text" value={formData.featuredImage}
                      onChange={e => field('featuredImage', e.target.value)}
                      style={{ ...inputStyle, paddingLeft: 36 }}
                      placeholder="https://…" />
                  </div>
                  {formData.featuredImage && (
                    <div style={{ marginTop: 10, borderRadius: 8, overflow: 'hidden', height: 100, background: t.subtle }}>
                      <img src={formData.featuredImage} alt="preview" onError={e => e.target.style.display = 'none'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </Field>
              </div>

              {/* Modal Footer */}
              <div style={{
                display: 'flex', gap: 10, justifyContent: 'flex-end',
                padding: '16px 24px', borderTop: `1px solid ${t.border}`, flexShrink: 0,
              }}>
                <button onClick={() => { setShowCreateModal(false); setShowEditModal(false); resetForm(); }} style={{
                  background: 'none', border: `1px solid ${t.border}`, borderRadius: 9,
                  padding: '0 18px', height: 38, fontSize: 13.5, fontWeight: 600,
                  cursor: 'pointer', color: t.text, fontFamily: "'DM Sans', sans-serif",
                }}>Cancelar</button>
                <button
                  onClick={showCreateModal ? handleCreateArticle : handleUpdateArticle}
                  disabled={!formData.title.trim() || saving}
                  style={{
                    background: !formData.title.trim() ? t.subtle : t.blue,
                    color: !formData.title.trim() ? t.muted : '#fff',
                    border: 'none', borderRadius: 9, padding: '0 22px', height: 38,
                    fontSize: 13.5, fontWeight: 600, cursor: formData.title.trim() ? 'pointer' : 'not-allowed',
                    fontFamily: "'DM Sans', sans-serif",
                    transition: 'background 0.15s',
                    boxShadow: formData.title.trim() ? `0 2px 12px ${t.blueDim}` : 'none',
                    opacity: saving ? 0.7 : 1,
                  }}
                >
                  {saving ? 'A guardar…' : showCreateModal ? 'Criar Artigo' : 'Guardar Alterações'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}