import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useBroadcast } from "../context/BroadcastContext";
import ArticlesPage from "./ArticlesPage.jsx";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from "recharts";

/* ─── BREAKING NEWS FORM ───────────────────────────────── */
const BreakingNewsForm = ({ onSubmit, onCancel, theme }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    featuredImage: '',
    category: 'politica',
    priority: 'high',
    authorName: '',
    readTime: 5,
    durationHours: 24
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: formData.title,
      content: formData.content,
      excerpt: formData.description || formData.content.substring(0, 200) + '...',
      category: formData.category,
      tags: ['breaking-news'],
      status: 'publicado',
      featuredImage: formData.featuredImage,
      authorName: formData.authorName,
      priority: formData.priority,
      readTime: formData.readTime,
      durationHours: formData.durationHours
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
          Título Principal *
        </label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            color: theme.text,
            background: theme.subtle,
            outline: 'none',
            fontFamily: "'DM Sans', sans-serif"
          }}
          placeholder="Digite o título principal da breaking news..."
        />
      </div>

      <div>
        <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
          Descrição Curta
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          rows={2}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            color: theme.text,
            background: theme.subtle,
            outline: 'none',
            fontFamily: "'DM Sans', sans-serif",
            resize: 'vertical'
          }}
          placeholder="Descrição que aparecerá no banner..."
        />
      </div>

      <div>
        <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
          Imagem Destaque *
        </label>
        <input
          type="url"
          required
          value={formData.featuredImage}
          onChange={(e) => setFormData(prev => ({ ...prev, featuredImage: e.target.value }))}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            color: theme.text,
            background: theme.subtle,
            outline: 'none',
            fontFamily: "'DM Sans', sans-serif"
          }}
          placeholder="https://exemplo.com/imagem.jpg"
        />
        {formData.featuredImage && (
          <div style={{ marginTop: 8 }}>
            <img
              src={formData.featuredImage}
              alt="Preview"
              style={{
                width: '100%',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: 8,
                border: `1px solid ${theme.border}`
              }}
            />
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
            Categoria
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: `1px solid ${theme.border}`,
              borderRadius: 8,
              fontSize: 14,
              color: theme.text,
              background: theme.subtle,
              outline: 'none',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            <option value="noticia">Notícia</option>
            <option value="politica">Política</option>
            <option value="economia">Economia</option>
            <option value="esportes">Esportes</option>
            <option value="saude">Saúde</option>
            <option value="tecnologia">Tecnologia</option>
            <option value="cultura">Cultura</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
            Prioridade
          </label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: `1px solid ${theme.border}`,
              borderRadius: 8,
              fontSize: 14,
              color: theme.text,
              background: theme.subtle,
              outline: 'none',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            <option value="high">Alta</option>
            <option value="medium">Média</option>
            <option value="low">Baixa</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
            Autor
          </label>
          <input
            type="text"
            value={formData.authorName}
            onChange={(e) => setFormData(prev => ({ ...prev, authorName: e.target.value }))}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: `1px solid ${theme.border}`,
              borderRadius: 8,
              fontSize: 14,
              color: theme.text,
              background: theme.subtle,
              outline: 'none',
              fontFamily: "'DM Sans', sans-serif"
            }}
            placeholder="Nome do autor"
          />
        </div>

        <div>
          <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
            Duração Exibição (horas) *
          </label>
          <input
            type="number"
            min="1"
            required
            value={formData.durationHours}
            onChange={(e) => setFormData(prev => ({ ...prev, durationHours: parseInt(e.target.value) || 1 }))}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: `1px solid ${theme.border}`,
              borderRadius: 8,
              fontSize: 14,
              color: theme.text,
              background: theme.subtle,
              outline: 'none',
              fontFamily: "'DM Sans', sans-serif"
            }}
          />
        </div>
      </div>

      <div>
        <label style={{ fontSize: 14, fontWeight: 500, color: theme.text, display: 'block', marginBottom: 8 }}>
          Conteúdo Completo
        </label>
        <textarea
          value={formData.content}
          onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
          rows={6}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            color: theme.text,
            background: theme.subtle,
            outline: 'none',
            fontFamily: "'DM Sans', sans-serif",
            resize: 'vertical'
          }}
          placeholder="Digite o conteúdo completo da matéria..."
        />
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: '12px 24px',
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            color: theme.text,
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.2s'
          }}
        >
          Cancelar
        </button>
        <button
          type="submit"
          style={{
            padding: '12px 24px',
            border: 'none',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            color: 'white',
            background: theme.negative,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: `0 2px 8px ${theme.negativeDim}`,
            transition: 'all 0.2s'
          }}
        >
          Publicar Breaking News
        </button>
      </div>
    </form>
  );
};

/* ─── ICONS ─────────────────────────────────────────────── */
const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none", strokeWidth = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const IconGrid = ({ size = 16 }) => <Icon size={size} d={["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"]} />;
const IconDoc = ({ size = 16 }) => <Icon size={size} d={["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8M16 17H8M10 9H8"]} />;
const IconMic = ({ size = 16 }) => <Icon size={size} d={["M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v4", "M8 23h8"]} />;
const IconChart = ({ size = 16 }) => <Icon size={size} d={["M3 3v18h18", "M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"]} />;
const IconGear = ({ size = 16 }) => <Icon size={size} d={["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"]} />;
const IconMoon = ({ size = 16 }) => <Icon size={size} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />;
const IconSun = ({ size = 16 }) => <Icon size={size} d={["M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7z", "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"]} />;
const IconBell = ({ size = 16 }) => <Icon size={size} d={["M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9", "M13.73 21a2 2 0 01-3.46 0"]} />;
const IconLogout = ({ size = 16 }) => <Icon size={size} d={["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"]} />;

/* ─── COUNTER HOOK ──────────────────────────────────────── */
const useCount = (target, duration = 1400) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf, start = null;
    const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setV(Math.floor(ease(p) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
};

/* ─── CUSTOM TOOLTIP ────────────────────────────────────── */
const ChartTooltip = ({ active, payload, label, t }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: t.card, border: `1px solid ${t.border}`,
      borderRadius: 10, padding: "10px 14px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <p style={{ fontSize: 11, color: t.muted, marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ fontSize: 13, fontWeight: 600, color: t.text, margin: "2px 0" }}>
          {p.dataKey === "views" ? "Views" : p.dataKey === "users" ? "Utilizadores" : "Acessos"}:&nbsp;
          <span style={{ color: p.stroke || p.fill }}>{Number(p.value).toLocaleString("pt-PT")}</span>
        </p>
      ))}
    </div>
  );
};

/* ─── STATUS CONFIG ─────────────────────────────────────── */
const STATUS = {
  "Publicado": "#10B981", "publicado": "#10B981",
  "Rascunho": "#3B82F6", "rascunho": "#3B82F6",
  "Revisão": "#F59E0B", "revisao": "#F59E0B",
  "Arquivado": "#6B7394", "arquivado": "#6B7394",
};

/* ─── MAIN ───────────────────────────────────────────────── */
export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const { theme: t, toggleTheme, mode } = useTheme();
  const {
    breakingNews,
    liveStreams,
    activeBreaking,
    activeLive,
    addBreakingNews,
    deactivateBreakingNews,
    reactivateBreakingNews,
    startLiveStream,
    endLiveStream
  } = useBroadcast();

  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [articles, setArticles] = useState([]);
  const [trafficData, setTrafficData] = useState([]);
  const [weekData, setWeekData] = useState([]);
  const [showBreakingModal, setShowBreakingModal] = useState(false);
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [showPodcastModal, setShowPodcastModal] = useState(false);
  const [podcasts, setPodcasts] = useState([]);

  const API_URL = "http://localhost:5000/api";

  const views_c = useCount(stats?.views || 284700);
  const users_c = useCount(stats?.users || 12400);
  const articles_c = useCount(stats?.articles || 847);
  const revenue_c = useCount(stats?.revenue || 48300);

  const fmt = n => n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);

  /* ── FETCH (lógica original preservada) ── */
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        setLoading(true);
        const h = { "Authorization": `Bearer ${token}` };
        const [sRes, aRes, tRes] = await Promise.all([
          fetch(`${API_URL}/dashboard/stats`, { headers: h }),
          fetch(`${API_URL}/dashboard/articles`, { headers: h }),
          fetch(`${API_URL}/dashboard/traffic`, { headers: h }),
        ]);
        if (sRes.ok) { const d = await sRes.json(); console.log("✅ Stats:", d.stats); setStats(d.stats); }
        else console.error("❌ Stats:", sRes.status);
        if (aRes.ok) { const d = await aRes.json(); console.log("✅ Articles:", d.articles); setArticles(d.articles); }
        else console.error("❌ Articles:", aRes.status);
        if (tRes.ok) { const d = await tRes.json(); console.log("✅ Traffic:", d); setTrafficData(d.trafficData); setWeekData(d.weekData); }
        else console.error("❌ Traffic:", tRes.status);
      } catch (e) {
        console.error("❌ Dashboard fetch:", e);
      } finally {
        setLoading(false);

        // Dados mockados para podcasts
        const mockPodcasts = [
          {
            id: 1,
            title: "Economia Angolana - Perspectivas 2026",
            description: "Entrevista com especialistas sobre as perspectivas da economia angolana para 2026, incluindo projeções de crescimento e desafios do setor.",
            duration: 45,
            publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // Há 2 dias
            plays: 15234,
            category: "Economia",
            status: "published",
            thumbnail: "https://via.placeholder.com/300x300?text=Economia+2026",
            audioUrl: "https://example.com/audio1.mp3"
          },
          {
            id: 2,
            title: "Tecnologia e Inovação em Angola",
            description: "Discussão sobre o cenário tecnológico e startups em Angola, com foco em inovação e empreendedorismo local.",
            duration: 35,
            publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // Há 5 dias
            plays: 8900,
            category: "Tecnologia",
            status: "published",
            thumbnail: "https://via.placeholder.com/300x300?text=Tecnologia",
            audioUrl: "https://example.com/audio2.mp3"
          },
          {
            id: 3,
            title: "Política Nacional: Reformas e Impactos",
            description: "Análise das recentes reformas políticas e seus impactos na sociedade angolana, com especialistas em política.",
            duration: 50,
            publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Há 7 dias
            plays: 12500,
            category: "Política",
            status: "published",
            thumbnail: "https://via.placeholder.com/300x300?text=Política",
            audioUrl: "https://example.com/audio3.mp3"
          },
          {
            id: 4,
            title: "Cultura Angolana: Tradição e Modernidade",
            description: "Exploração da rica cultura angolana, discutindo como as tradições se mantêm vivas no mundo moderno.",
            duration: 40,
            publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // Há 10 dias
            plays: 6700,
            category: "Cultura",
            status: "draft",
            thumbnail: "https://via.placeholder.com/300x300?text=Cultura",
            audioUrl: "https://example.com/audio4.mp3"
          },
          {
            id: 5,
            title: "Saúde Pública: Desafios e Soluções",
            description: "Discussão sobre os desafios do sistema de saúde em Angola e possíveis soluções para melhorar o atendimento.",
            duration: 55,
            publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // Há 14 dias
            plays: 9800,
            category: "Saúde",
            status: "published",
            thumbnail: "https://via.placeholder.com/300x300?text=Saúde",
            audioUrl: "https://example.com/audio5.mp3"
          }
        ];
        setPodcasts(mockPodcasts);
      }
    })();
  }, [token]);

  const nav = [
    { id: "overview", label: "Visão Geral", icon: <IconGrid /> },
    { id: "articles", label: "Artigos", icon: <IconDoc /> },
    { id: "breaking", label: "Breaking News", icon: <IconBell /> },
    { id: "live", label: "Ao Vivo", icon: <IconChart /> },
    { id: "podcasts", label: "Podcasts", icon: <IconMic /> },
    { id: "analytics", label: "Analytics", icon: <IconChart /> },
    { id: "settings", label: "Definições", icon: <IconGear /> },
  ];

  const card = {
    background: t.card, border: `1px solid ${t.border}`, borderRadius: 14,
    boxShadow: mode === "dark" ? "0 1px 4px rgba(0,0,0,0.3)" : "0 1px 4px rgba(0,0,0,0.06)",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 99px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .nav-item  { transition: background 0.12s, color 0.12s; }
        .nav-item:hover  { background: ${t.subtle} !important; color: ${t.text} !important; }
        .icon-btn  { transition: background 0.12s !important; }
        .icon-btn:hover  { background: ${t.subtle} !important; color: ${t.text} !important; }
        .stat-card { transition: border-color 0.2s, transform 0.15s; }
        .stat-card:hover { border-color: ${t.borderHover} !important; transform: translateY(-1px); }
        .row-tr    { transition: background 0.1s; }
        .row-tr:hover td { background: ${t.subtle}; }
        .logout-btn { transition: all 0.12s; }
        .logout-btn:hover { background: ${t.negativeDim} !important; color: ${t.negative} !important; border-color: ${t.negative} !important; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", background: t.bg, fontFamily: "'DM Sans', sans-serif", color: t.text, overflow: "hidden" }}>

        {/* ── SIDEBAR ── */}
        <aside style={{ width: 220, flexShrink: 0, background: t.surface, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column" }}>

          {/* Logo */}
          <div style={{ padding: "20px 18px 16px", borderBottom: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                background: `linear-gradient(135deg, ${t.blue} 0%, ${t.blueBright} 100%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: `0 3px 10px ${t.blueDim}`,
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.2 }}>Zaire News</div>
                <div style={{ fontSize: 11, color: t.muted, marginTop: 1 }}>Portal de Notícias</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ padding: "14px 10px", flex: 1 }}>
            <p style={{ fontSize: 10, fontWeight: 600, color: t.muted, letterSpacing: "0.07em", textTransform: "uppercase", padding: "0 8px", marginBottom: 6 }}>Menu</p>
            {nav.map(item => {
              const active = tab === item.id;
              return (
                <button key={item.id} className={active ? "" : "nav-item"} onClick={() => setTab(item.id)} style={{
                  display: "flex", alignItems: "center", gap: 9,
                  width: "100%", border: "none", cursor: "pointer",
                  background: active ? t.blueDim : "transparent",
                  color: active ? t.blue : t.muted,
                  padding: "8px 10px", borderRadius: 8,
                  fontSize: 13.5, fontWeight: active ? 600 : 400,
                  marginBottom: 2, fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.12s",
                }}>
                  <span style={{ display: "flex", alignItems: "center", color: active ? t.blue : t.muted, opacity: active ? 1 : 0.7 }}>{item.icon}</span>
                  {item.label}
                  {active && <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: t.blue, flexShrink: 0 }} />}
                </button>
              );
            })}
          </nav>

          {/* User */}
          <div style={{ padding: "14px 14px 16px", borderTop: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
              <img
                src={user?.avatar || "https://i.pravatar.cc/36?u=admin"}
                alt="" style={{ width: 34, height: 34, borderRadius: "50%", border: `2px solid ${t.border}`, flexShrink: 0 }}
              />
              <div style={{ overflow: "hidden", flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user?.name || "Utilizador"}
                </div>
                <div style={{ fontSize: 11, color: t.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user?.email || "—"}
                </div>
              </div>
            </div>
            <button className="logout-btn" onClick={logout} style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              width: "100%", background: t.subtle, border: `1px solid ${t.border}`,
              borderRadius: 8, padding: "7px 0", fontSize: 12.5, fontWeight: 600,
              cursor: "pointer", color: t.muted, fontFamily: "'DM Sans', sans-serif",
            }}>
              <IconLogout size={14} />
              Terminar sessão
            </button>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Topbar */}
          <header style={{
            height: 54, background: t.surface, borderBottom: `1px solid ${t.border}`,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 26px", flexShrink: 0,
          }}>
            <div style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: "-0.01em" }}>
              {nav.find(n => n.id === tab)?.label}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="icon-btn" onClick={toggleTheme} style={{
                background: "none", border: `1px solid ${t.border}`, color: t.muted,
                width: 34, height: 34, borderRadius: 8, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {mode === "dark" ? <IconSun /> : <IconMoon />}
              </button>
              <button className="icon-btn" style={{
                background: "none", border: `1px solid ${t.border}`, color: t.muted,
                width: 34, height: 34, borderRadius: 8, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
              }}>
                <IconBell />
                <div style={{ position: "absolute", top: 7, right: 7, width: 6, height: 6, borderRadius: "50%", background: t.blue, border: `1.5px solid ${t.surface}` }} />
              </button>
            </div>
          </header>

          {/* Content */}
          <main style={{ flex: 1, overflowY: "auto", padding: tab === "articles" ? 0 : "26px 30px" }}>

            {/* ── OVERVIEW ── */}
            {tab === "overview" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", display: "flex", flexDirection: "column", gap: 20 }}>

                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                  {[
                    { label: "Visualizações", value: fmt(views_c), change: "+12.5%", up: true },
                    { label: "Utilizadores", value: fmt(users_c), change: "+8.2%", up: true },
                    { label: "Artigos", value: fmt(articles_c), change: "+15.3%", up: true },
                    { label: "Receita", value: fmt(revenue_c), change: "-2.1%", up: false },
                  ].map((s, i) => (
                    <div key={i} className="stat-card" style={{ ...card, padding: "20px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                        <span style={{ fontSize: 12.5, color: t.muted, fontWeight: 500 }}>{s.label}</span>
                        <span style={{
                          fontSize: 11, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                          color: s.up ? t.positive : t.negative,
                          background: s.up ? t.positiveDim : t.negativeDim,
                        }}>{s.change}</span>
                      </div>
                      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 12 }}>
                        {s.value}
                      </div>
                      {/* Micro bar sparkline */}
                      <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 26 }}>
                        {[40, 55, 45, 70, 60, 80, 75].map((h, j) => (
                          <div key={j} style={{
                            flex: 1, height: `${h}%`, borderRadius: 3,
                            background: j === 6 ? t.blue : t.blueDim,
                          }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Charts */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 14 }}>

                  <div style={{ ...card, padding: "22px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>Tráfego Mensal</div>
                        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Views e utilizadores</div>
                      </div>
                      <div style={{ display: "flex", gap: 14 }}>
                        {[["Views", t.blue], ["Utilizadores", t.blueLight]].map(([l, c]) => (
                          <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: t.muted }}>
                            <div style={{ width: 18, height: 2, borderRadius: 99, background: c }} />{l}
                          </div>
                        ))}
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                      <AreaChart data={trafficData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                        <defs>
                          <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={t.blue} stopOpacity={mode === "dark" ? 0.2 : 0.12} />
                            <stop offset="100%" stopColor={t.blue} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={t.blueLight} stopOpacity={mode === "dark" ? 0.15 : 0.08} />
                            <stop offset="100%" stopColor={t.blueLight} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
                        <XAxis dataKey="month" stroke={t.muted} tick={{ fontSize: 11, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} dy={6} />
                        <YAxis stroke={t.muted} tick={{ fontSize: 11, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? (v / 1000) + "K" : v} />
                        <Tooltip content={<ChartTooltip t={t} />} cursor={{ stroke: t.border, strokeWidth: 1 }} />
                        <Area type="monotone" dataKey="views" stroke={t.blue} strokeWidth={2} fill="url(#gv)" dot={false}
                          activeDot={{ r: 4, fill: t.blue, stroke: t.surface, strokeWidth: 2 }} />
                        <Area type="monotone" dataKey="users" stroke={t.blueLight} strokeWidth={2} fill="url(#gu)" dot={false}
                          activeDot={{ r: 4, fill: t.blueLight, stroke: t.surface, strokeWidth: 2 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={{ ...card, padding: "22px 20px" }}>
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Esta Semana</div>
                      <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Acessos diários</div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={weekData} margin={{ top: 0, right: 4, bottom: 0, left: -20 }} barSize={20}>
                        <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
                        <XAxis dataKey="day" stroke={t.muted} tick={{ fontSize: 11, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} dy={6} />
                        <YAxis stroke={t.muted} tick={{ fontSize: 10, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? (v / 1000) + "K" : v} />
                        <Tooltip content={<ChartTooltip t={t} />} cursor={{ fill: t.subtle }} />
                        <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                          {(weekData || []).map((_, i) => (
                            <Cell key={i} fill={i === (weekData?.length || 7) - 3 ? t.blue : t.blueDim} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent articles */}
                <div style={{ ...card, overflow: "hidden" }}>
                  <div style={{ padding: "16px 22px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Artigos Recentes</div>
                    <button onClick={() => setTab("articles")} style={{
                      background: t.blueDim, color: t.blue, border: "none", cursor: "pointer",
                      padding: "5px 12px", borderRadius: 7, fontSize: 12, fontWeight: 600,
                      fontFamily: "'DM Sans', sans-serif",
                    }}>Ver todos →</button>
                  </div>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                        {["Artigo", "Autor", "Estado", "Views"].map((h, i) => (
                          <th key={i} style={{
                            padding: "10px 20px", textAlign: "left",
                            fontSize: 11, fontWeight: 600, color: t.muted,
                            textTransform: "uppercase", letterSpacing: "0.06em",
                          }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {loading
                        ? Array.from({ length: 4 }).map((_, i) => (
                          <tr key={i}>
                            {[70, 40, 25, 15].map((w, j) => (
                              <td key={j} style={{ padding: "13px 20px" }}>
                                <div style={{ height: 11, borderRadius: 6, background: t.subtle, width: `${w}%` }} />
                              </td>
                            ))}
                          </tr>
                        ))
                        : articles.slice(0, 5).map((article, i) => {
                          const statusKey = article.status || "Rascunho";
                          const dot = STATUS[statusKey] || t.muted;
                          const isLast = i === Math.min(articles.length, 5) - 1;
                          return (
                            <tr key={article.id || i} className="row-tr">
                              <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}`, maxWidth: 260 }}>
                                <div style={{ fontSize: 13.5, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: 3 }}>
                                  {article.title}
                                </div>
                                {article.excerpt && (
                                  <div style={{ fontSize: 11.5, color: t.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                    {article.excerpt}
                                  </div>
                                )}
                              </td>
                              <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}`, whiteSpace: "nowrap" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                                  <img src={`https://i.pravatar.cc/26?u=${article.author}`} alt="" style={{ width: 24, height: 24, borderRadius: "50%" }} />
                                  <span style={{ fontSize: 13, color: t.text }}>{article.author}</span>
                                </div>
                              </td>
                              <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}` }}>
                                <div style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: dot, flexShrink: 0 }} />
                                  <span style={{ fontSize: 12.5, color: dot, fontWeight: 500 }}>{statusKey}</span>
                                </div>
                              </td>
                              <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}` }}>
                                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{article.views ?? "—"}</span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── BREAKING NEWS ── */}
            {tab === "breaking" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", padding: "26px 30px", display: "flex", flexDirection: "column", gap: 14 }}>

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: t.text, marginBottom: 4 }}>Breaking News</h2>
                    <p style={{ fontSize: 13, color: t.muted }}>Gerenciar notícias de última hora</p>
                  </div>
                  <button onClick={() => setShowBreakingModal(true)} style={{
                    background: t.negative, color: "#fff", border: "none",
                    borderRadius: 8, padding: "10px 20px", fontSize: 13.5, fontWeight: 600,
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                    boxShadow: `0 2px 12px ${t.negativeDim}`,
                  }}>
                    <Icon d={["M12 5v14M5 12h14"]} size={16} />
                    Nova Breaking News
                  </button>
                </div>

                {/* Active Breaking News */}
                {activeBreaking && (
                  <div style={{ ...card, padding: 0, overflow: "hidden" }}>
                    <div style={{
                      background: `linear-gradient(135deg, ${t.negativeDim} 0%, ${t.negative} 100%)`,
                      padding: "20px 24px", borderBottom: `1px solid ${t.border}`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                        <div style={{
                          display: "flex", alignItems: "center", gap: 8,
                          background: "rgba(255,255,255,0.15)", borderRadius: 8,
                          padding: "6px 12px",
                        }}>
                          <div style={{
                            width: 8, height: 8, borderRadius: "50%",
                            background: "#fff", animation: "pulse 2s infinite",
                          }} />
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                            ATIVA AGORA
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
                          Publicada há {Math.floor((Date.now() - new Date(activeBreaking.publishedAt).getTime()) / (1000 * 60))} minutos
                        </div>
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
                        {activeBreaking.title}
                      </h3>
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", marginBottom: 16, lineHeight: 1.5 }}>
                        {activeBreaking.content}
                      </p>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <button onClick={() => deactivateBreakingNews(activeBreaking.id)} style={{
                          background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)",
                          borderRadius: 6, padding: "8px 16px", fontSize: 12, fontWeight: 600,
                          color: "#fff", cursor: "pointer", transition: "all 0.15s",
                        }}>
                          Desativar
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Recent Breaking News List */}
                <div style={{ ...card, padding: "24px" }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: t.text, marginBottom: 20 }}>Histórico de Breaking News</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {breakingNews.map((item, i) => {
                      const isExpired = new Date(item.expiresAt) < new Date();
                      const statusLabel = !item.isActive ? 'desativada' : isExpired ? 'expirada' : 'ativa';
                      const statusColor = !item.isActive ? t.muted : isExpired ? t.warning : t.positive;
                      const statusBg = !item.isActive ? t.subtle : isExpired ? t.warningDim : t.positiveDim;

                      return (
                        <div key={item._id} style={{
                          padding: "16px", background: t.subtle, borderRadius: 8,
                          border: `1px solid ${t.border}`, transition: "all 0.15s",
                        }} className="stat-card">
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                            <div style={{ flex: 1 }}>
                              <h4 style={{ fontSize: 14, fontWeight: 600, color: t.text, marginRight: 12 }}>
                                {item.title}
                              </h4>
                              <p style={{ fontSize: 12, color: t.muted, marginTop: 4 }}>
                                Expira em: {new Date(item.expiresAt).toLocaleString('pt-PT')}
                              </p>
                            </div>
                            <span style={{
                              fontSize: 11, padding: "2px 8px", borderRadius: 99,
                              background: statusBg, color: statusColor, fontWeight: 600,
                              textTransform: 'uppercase'
                            }}>
                              {statusLabel}
                            </span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                            <span style={{ fontSize: 12, color: t.muted }}>
                              {item.category} • {item.priority} priority
                            </span>
                            <div style={{ display: "flex", gap: 8 }}>
                              {(!isExpired && item.isActive) ? (
                                <button onClick={() => deactivateBreakingNews(item._id)} style={{
                                  background: t.negative, color: "#fff", border: "none",
                                  borderRadius: 4, padding: "4px 12px", fontSize: 11, fontWeight: 600,
                                  cursor: "pointer", transition: "all 0.15s",
                                }}>
                                  Desativar
                                </button>
                              ) : (!isExpired && !item.isActive) ? (
                                <button onClick={() => reactivateBreakingNews(item._id)} style={{
                                  background: t.positive, color: "#fff", border: "none",
                                  borderRadius: 4, padding: "4px 12px", fontSize: 11, fontWeight: 600,
                                  cursor: "pointer", transition: "all 0.15s",
                                }}>
                                  Ativar
                                </button>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* ── LIVE ── */}
            {tab === "live" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", padding: "26px 30px", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.positive} 0%, ${t.positiveBright} 100%)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 20px", boxShadow: `0 4px 20px ${t.positiveDim}`,
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white" stroke="none">
                      <path d="M23 7l-7 5 7 5V7z" />
                      <path d="M16 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </div>
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: t.text, marginBottom: 12 }}>
                    Transmissões ao Vivo
                  </h2>
                  <p style={{ fontSize: 16, color: t.muted, marginBottom: 24, lineHeight: 1.5 }}>
                    Gerencie todas as suas transmissões ao vivo com controle total
                  </p>
                  <button
                    onClick={() => window.open('/admin/live-streams', '_blank')}
                    style={{
                      background: t.positive, color: "#fff", border: "none",
                      borderRadius: 8, padding: "14px 28px", fontSize: 16, fontWeight: 600,
                      cursor: "pointer", transition: "all 0.2s", boxShadow: `0 4px 20px ${t.positiveDim}`,
                    }}
                  >
                    Abrir Gestão de Transmissões
                  </button>
                </div>
              </div>
            )}

            {/* ── PODCASTS ── */}
            {tab === "podcasts" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", padding: "26px 30px", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.blue} 0%, ${t.blueBright} 100%)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 20px", boxShadow: `0 4px 20px ${t.blueDim}`,
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white" stroke="none">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </div>
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: t.text, marginBottom: 12 }}>
                    Gestão de Podcasts
                  </h2>
                  <p style={{ fontSize: 16, color: t.muted, marginBottom: 24, lineHeight: 1.5 }}>
                    Gerencie todos os seus episódios de podcast em uma interface completa
                  </p>
                  <button
                    onClick={() => window.open('/admin/podcasts', '_blank')}
                    style={{
                      background: "#8B5CF6", color: "#fff", border: "none",
                      borderRadius: 8, padding: "14px 28px", fontSize: 16, fontWeight: 600,
                      cursor: "pointer", transition: "all 0.2s", boxShadow: `0 4px 20px rgba(139, 92, 246, 0.3)`,
                    }}
                  >
                    Abrir Gestão de Podcasts
                  </button>
                </div>
              </div>
            )}

            {/* ── ARTICLES ── */}
            {tab === "articles" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards" }}>
                <ArticlesPage />
              </div>
            )}

            {/* ── ANALYTICS ── */}
            {tab === "analytics" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", padding: "26px 30px", display: "flex", flexDirection: "column", gap: 14 }}>

                {/* KPIs Principais */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                  {[
                    { label: "Taxa de Rejeição", value: "32.4%", change: "-2.1%", up: true, icon: "📉" },
                    { label: "Tempo de Carregamento", value: "1.8s", change: "-0.3s", up: true, icon: "⚡" },
                    { label: "Conversão", value: "3.2%", change: "+0.4%", up: true, icon: "🎯" },
                    { label: "Engajamento", value: "68%", change: "+5.2%", up: true, icon: "📊" },
                  ].map((m, i) => (
                    <div key={i} className="stat-card" style={{ ...card, padding: "18px 20px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                        <span style={{ fontSize: 12.5, color: t.muted, fontWeight: 500 }}>{m.label}</span>
                        <span style={{
                          fontSize: 11, fontWeight: 600, padding: "2px 7px", borderRadius: 99,
                          color: m.up ? t.positive : t.negative,
                          background: m.up ? t.positiveDim : t.negativeDim,
                        }}>{m.change}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>{m.value}</span>
                        <span style={{ fontSize: 18, opacity: 0.6 }}>{m.icon}</span>
                      </div>
                      {/* Mini sparkline */}
                      <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 20 }}>
                        {[30, 45, 35, 60, 50, 70, 65].map((h, j) => (
                          <div key={j} style={{
                            flex: 1, height: `${h}%`, borderRadius: 2,
                            background: j === 5 ? (m.up ? t.positive : t.blue) : t.blueDim,
                          }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Gráficos Principais */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
                  <div style={{ ...card, padding: "22px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>Evolução de Tráfego</div>
                        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Views e utilizadores (últimos 7 meses)</div>
                      </div>
                      <div style={{ display: "flex", gap: 14 }}>
                        {[["Views", t.blue], ["Utilizadores", t.blueLight], ["Taxa de Conversão", t.positive]].map(([l, c]) => (
                          <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: t.muted }}>
                            <div style={{ width: 18, height: 2, borderRadius: 99, background: c }} />{l}
                          </div>
                        ))}
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                      <AreaChart data={trafficData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                        <defs>
                          <linearGradient id="gv3" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={t.blue} stopOpacity={0.2} />
                            <stop offset="100%" stopColor={t.blue} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="gu2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={t.blueLight} stopOpacity={0.15} />
                            <stop offset="100%" stopColor={t.blueLight} stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={t.positive} stopOpacity={0.12} />
                            <stop offset="100%" stopColor={t.positive} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
                        <XAxis dataKey="month" stroke={t.muted} tick={{ fontSize: 11, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} dy={6} />
                        <YAxis stroke={t.muted} tick={{ fontSize: 11, fontFamily: "'DM Sans'" }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? (v / 1000) + "K" : v} />
                        <Tooltip content={<ChartTooltip t={t} />} cursor={{ stroke: t.border, strokeWidth: 1 }} />
                        <Area type="monotone" dataKey="views" stroke={t.blue} strokeWidth={2.5} fill="url(#gv3)" dot={false}
                          activeDot={{ r: 4, fill: t.blue, stroke: t.surface, strokeWidth: 2 }} />
                        <Area type="monotone" dataKey="users" stroke={t.blueLight} strokeWidth={2} fill="url(#gu2)" dot={false}
                          activeDot={{ r: 4, fill: t.blueLight, stroke: t.surface, strokeWidth: 2 }} />
                        <Area type="monotone" dataKey="conversion" stroke={t.positive} strokeWidth={2} fill="url(#gc)" dot={false}
                          activeDot={{ r: 4, fill: t.positive, stroke: t.surface, strokeWidth: 2 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={{ ...card, padding: "22px 20px" }}>
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Dispositivos</div>
                      <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Acessos por tipo</div>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Desktop", value: 65, color: t.blue },
                            { name: "Mobile", value: 28, color: t.blueLight },
                            { name: "Tablet", value: 7, color: t.positive }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {[
                            { name: "Desktop", value: 65, color: t.blue },
                            { name: "Mobile", value: 28, color: t.blueLight },
                            { name: "Tablet", value: 7, color: t.positive }
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<ChartTooltip t={t} />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
                      {[
                        { name: "Desktop", value: "65%", color: t.blue },
                        { name: "Mobile", value: "28%", color: t.blueLight },
                        { name: "Tablet", value: "7%", color: t.positive }
                      ].map((item, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 10, height: 10, borderRadius: "50%", background: item.color }} />
                            <span style={{ fontSize: 12, color: t.text }}>{item.name}</span>
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 600, color: t.text }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tabela de Páginas mais visitadas */}
                <div style={{ ...card, overflow: "hidden" }}>
                  <div style={{ padding: "16px 22px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Páginas Mais Visitadas</div>
                    <select style={{
                      background: t.subtle, border: `1px solid ${t.border}`, borderRadius: 6,
                      padding: "4px 8px", fontSize: 12, color: t.text, cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                    }}>
                      <option>Últimos 7 dias</option>
                      <option>Últimos 30 dias</option>
                      <option>Últimos 3 meses</option>
                    </select>
                  </div>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                        {["Página", "Views", "Tempo Médio", "Taxa de Rejeição"].map((h, i) => (
                          <th key={i} style={{
                            padding: "10px 20px", textAlign: i === 0 ? "left" : "right",
                            fontSize: 11, fontWeight: 600, color: t.muted,
                            textTransform: "uppercase", letterSpacing: "0.06em",
                          }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { page: "/inicio", views: "45.2K", time: "2:34", bounce: "28%" },
                        { page: "/artigos", views: "38.7K", time: "3:12", bounce: "35%" },
                        { page: "/politica", views: "22.1K", time: "4:05", bounce: "42%" },
                        { page: "/economia", views: "18.9K", time: "3:45", bounce: "31%" },
                        { page: "/desporto", views: "15.3K", time: "2:58", bounce: "26%" },
                      ].map((row, i) => {
                        const isLast = i === 4;
                        return (
                          <tr key={i} className="row-tr">
                            <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}` }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{
                                  width: 32, height: 32, borderRadius: 6, background: t.subtle,
                                  display: "flex", alignItems: "center", justifyContent: "center",
                                  fontSize: 14, fontWeight: 600, color: t.blue,
                                }}>
                                  {row.page.split('/')[1]?.charAt(0)?.toUpperCase() || 'H'}
                                </div>
                                <span style={{ fontSize: 13.5, color: t.text, fontWeight: 500 }}>{row.page}</span>
                              </div>
                            </td>
                            <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}`, textAlign: "right" }}>
                              <span style={{ fontSize: 13.5, fontWeight: 600, color: t.text }}>{row.views}</span>
                            </td>
                            <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}`, textAlign: "right" }}>
                              <span style={{ fontSize: 13.5, color: t.text }}>{row.time}</span>
                            </td>
                            <td style={{ padding: "12px 20px", borderBottom: isLast ? "none" : `1px solid ${t.border}`, textAlign: "right" }}>
                              <span style={{
                                fontSize: 12.5, fontWeight: 600,
                                color: parseFloat(row.bounce) <= 30 ? t.positive : parseFloat(row.bounce) <= 40 ? t.warning : t.negative,
                              }}>{row.bounce}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mapa de Calor e Fontes de Tráfego */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={{ ...card, padding: "22px 24px" }}>
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Atividade por Hora</div>
                      <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Últimos 7 dias</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(24, 1fr)", gap: 2, marginBottom: 16 }}>
                      {Array.from({ length: 168 }).map((_, i) => {
                        const hour = i % 24;
                        const day = Math.floor(i / 24);
                        const intensity = Math.random() * 100;
                        return (
                          <div
                            key={i}
                            style={{
                              aspectRatio: "1",
                              borderRadius: 2,
                              background: intensity > 80 ? t.blue : intensity > 50 ? t.blueDim : intensity > 20 ? t.blueDim + "40" : t.subtle,
                              position: "relative",
                              cursor: "pointer",
                            }}
                            title={`Dia ${day + 1}, ${hour}:00`}
                          />
                        );
                      })}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: t.muted }}>
                      <span>00:00</span>
                      <span>06:00</span>
                      <span>12:00</span>
                      <span>18:00</span>
                      <span>23:00</span>
                    </div>
                  </div>

                  <div style={{ ...card, padding: "22px 24px" }}>
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Fontes de Tráfego</div>
                      <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>Origem dos visitantes</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {[
                        { source: "Busca Orgânica", value: 42, color: t.positive },
                        { source: "Direto", value: 28, color: t.blue },
                        { source: "Redes Sociais", value: 18, color: t.blueLight },
                        { source: "Referência", value: 8, color: t.warning },
                        { source: "Email", value: 4, color: t.muted },
                      ].map((item, i) => (
                        <div key={i}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                            <span style={{ fontSize: 12.5, color: t.text }}>{item.source}</span>
                            <span style={{ fontSize: 12.5, fontWeight: 600, color: t.text }}>{item.value}%</span>
                          </div>
                          <div style={{
                            height: 6, borderRadius: 3, background: t.subtle,
                            overflow: "hidden", position: "relative",
                          }}>
                            <div style={{
                              width: `${item.value}%`, height: "100%",
                              background: item.color, borderRadius: 3,
                              transition: "width 0.3s ease",
                            }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ── SETTINGS ── */}
            {tab === "settings" && (
              <div style={{ animation: "fadeUp 0.3s ease forwards", padding: "26px 30px", maxWidth: 560 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

                  <div style={{ ...card, padding: 24 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>Perfil</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
                      <img
                        src={user?.avatar || "https://i.pravatar.cc/52?u=admin"}
                        alt="" style={{ width: 50, height: 50, borderRadius: "50%", border: `2px solid ${t.border}`, flexShrink: 0 }}
                      />
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600 }}>{user?.name || "Utilizador"}</div>
                        <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>{user?.role || "—"}</div>
                        {user?.department && <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>Dep. {user.department}</div>}
                      </div>
                    </div>
                    {[
                      ["Nome completo", user?.name || ""],
                      ["Email", user?.email || ""],
                      ["Cargo", user?.role || ""],
                    ].map(([label, val]) => (
                      <div key={label} style={{ marginBottom: 12 }}>
                        <label style={{ fontSize: 12, color: t.muted, fontWeight: 500, display: "block", marginBottom: 5 }}>{label}</label>
                        <input defaultValue={val} style={{
                          width: "100%", background: t.subtle, border: `1px solid ${t.border}`,
                          borderRadius: 8, padding: "9px 12px", fontSize: 13.5, color: t.text,
                          fontFamily: "'DM Sans', sans-serif", outline: "none",
                        }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ ...card, padding: 24 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>Preferências</div>
                    {[
                      { label: "Notificações por email", on: true },
                      { label: "Alertas de sistema", on: true },
                      { label: "Relatórios semanais", on: false },
                    ].map((p, i, arr) => (
                      <div key={i} style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        padding: "11px 0", borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : "none",
                      }}>
                        <span style={{ fontSize: 13.5 }}>{p.label}</span>
                        <div style={{
                          width: 40, height: 22, borderRadius: 99, cursor: "pointer",
                          background: p.on ? t.blue : t.border, position: "relative", transition: "background 0.2s",
                        }}>
                          <div style={{
                            position: "absolute", top: 3, width: 16, height: 16, borderRadius: "50%",
                            background: "#fff", left: p.on ? 21 : 3, transition: "left 0.2s",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button style={{
                    background: t.blue, color: "#fff", border: "none", cursor: "pointer",
                    padding: 11, borderRadius: 9, fontSize: 13.5, fontWeight: 600,
                    fontFamily: "'DM Sans', sans-serif", boxShadow: `0 3px 14px ${t.blueDim}`,
                  }}>Guardar Alterações</button>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      {/* Breaking News Modal */}
      {showBreakingModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            background: t.card, borderRadius: 16, padding: '32px', maxWidth: 600,
            width: '100%', maxHeight: '90vh', overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: t.text }}>Nova Breaking News</h3>
              <button
                onClick={() => setShowBreakingModal(false)}
                style={{
                  background: 'transparent', border: 'none', fontSize: 24, color: t.muted,
                  cursor: 'pointer', padding: 0, width: 32, height: 32,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                ×
              </button>
            </div>

            <BreakingNewsForm
              onSubmit={async (data) => {
                const result = await addBreakingNews(data);
                if (result.success) {
                  setShowBreakingModal(false);
                  // Opcional: mostrar mensagem de sucesso
                  console.log('Breaking news salva com sucesso!');
                } else {
                  // Opcional: mostrar mensagem de erro
                  console.error('Erro ao salvar breaking news:', result.error);
                  // Mesmo com erro, fecha o modal (fallback local)
                  setShowBreakingModal(false);
                }
              }}
              onCancel={() => setShowBreakingModal(false)}
              theme={t}
            />
          </div>
        </div>
      )}
    </>
  );
}