import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const PodcastManager = () => {
  const { user, token } = useAuth();
  const { theme: t } = useTheme();
  
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPodcast, setEditingPodcast] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'ECONOMIA',
    duration: 30,
    thumbnail: '',
    audioUrl: '',
    status: 'draft',
    tags: []
  });

  const categories = ['ECONOMIA', 'POLÍTICA', 'TECNOLOGIA', 'CULTURA', 'SAÚDE', 'ESPORTES', 'NEGÓCIOS', 'MEIO AMBIENTE'];

  useEffect(() => {
    fetchPodcasts();
  }, []);

  const fetchPodcasts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/podcasts?limit=100', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPodcasts(data.podcasts || []);
      } else {
        console.error('Erro ao buscar podcasts:', response.status);
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingPodcast 
        ? `http://localhost:5000/api/podcasts/${editingPodcast.id}`
        : 'http://localhost:5000/api/podcasts';
      
      const method = editingPodcast ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          author: user.id
        })
      });

      if (response.ok) {
        await fetchPodcasts();
        setShowModal(false);
        setEditingPodcast(null);
        resetForm();
        alert(editingPodcast ? 'Podcast atualizado com sucesso!' : 'Podcast criado com sucesso!');
      } else {
        alert('Erro ao salvar podcast');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao salvar podcast');
    }
  };

  const handleEdit = (podcast) => {
    setEditingPodcast(podcast);
    setFormData({
      title: podcast.title,
      description: podcast.description,
      content: podcast.content || podcast.description,
      category: podcast.category,
      duration: podcast.duration,
      thumbnail: podcast.thumbnail,
      audioUrl: podcast.audioUrl,
      status: podcast.status,
      tags: podcast.tags || []
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este podcast?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/podcasts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchPodcasts();
        alert('Podcast excluído com sucesso!');
      } else {
        alert('Erro ao excluir podcast');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao excluir podcast');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      content: '',
      category: 'ECONOMIA',
      duration: 30,
      thumbnail: '',
      audioUrl: '',
      status: 'draft',
      tags: []
    });
  };

  const openModal = () => {
    setEditingPodcast(null);
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingPodcast(null);
    resetForm();
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: t.background,
        color: t.text
      }}>
        <div>Carregando podcasts...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: t.background, 
      color: t.text,
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: `1px solid ${t.border}`
        }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>
              Gerenciar Podcasts
            </h1>
            <p style={{ color: t.muted, fontSize: '16px' }}>
              Crie, edite e gerencie todos os seus episódios de podcast
            </p>
          </div>
          <button
            onClick={openModal}
            style={{
              background: '#8B5CF6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            + Novo Podcast
          </button>
        </div>

        {/* Podcasts Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '20px' 
        }}>
          {podcasts.map((podcast) => (
            <div key={podcast.id} style={{
              background: t.card,
              border: `1px solid ${t.border}`,
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'all 0.2s'
            }}>
              {/* Thumbnail */}
              <div style={{ 
                position: 'relative',
                height: '200px',
                background: `url(${podcast.thumbnail}) center/cover`,
                backgroundColor: t.border
              }}>
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: podcast.status === 'published' ? '#10B981' : '#F59E0B',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {podcast.status === 'published' ? 'Publicado' : 'Rascunho'}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '20px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  marginBottom: '12px'
                }}>
                  <span style={{
                    background: '#8B5CF620',
                    color: '#8B5CF6',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {podcast.category}
                  </span>
                  <span style={{ color: t.muted, fontSize: '14px' }}>
                    {podcast.duration} min
                  </span>
                </div>

                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  lineHeight: '1.3'
                }}>
                  {podcast.title}
                </h3>

                <p style={{ 
                  color: t.muted, 
                  fontSize: '14px', 
                  lineHeight: '1.5',
                  marginBottom: '16px',
                  display: '-webkit-box',
                  WebkitLineClamp: '3',
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {podcast.description}
                </p>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  fontSize: '14px',
                  color: t.muted,
                  marginBottom: '16px'
                }}>
                  <span>🎧 {podcast.plays?.toLocaleString() || '0'} plays</span>
                  <span>{new Date(podcast.publishedAt).toLocaleDateString('pt-AO')}</span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleEdit(podcast)}
                    style={{
                      flex: 1,
                      background: t.blue,
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '8px 16px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(podcast.id)}
                    style={{
                      flex: 1,
                      background: t.negative,
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '8px 16px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}>
            <div style={{
              background: t.card,
              borderRadius: '12px',
              padding: '30px',
              width: '90%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>
                  {editingPodcast ? 'Editar Podcast' : 'Novo Podcast'}
                </h2>
                <button
                  onClick={closeModal}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '24px',
                    cursor: 'pointer',
                    color: t.muted
                  }}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Título *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Descrição *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Conteúdo *
                  </label>
                  <textarea
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                      Categoria
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: `1px solid ${t.border}`,
                        borderRadius: '6px',
                        background: t.background,
                        color: t.text,
                        fontSize: '16px'
                      }}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                      Duração (minutos)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="180"
                      value={formData.duration}
                      onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: `1px solid ${t.border}`,
                        borderRadius: '6px',
                        background: t.background,
                        color: t.text,
                        fontSize: '16px'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    URL da Imagem
                  </label>
                  <input
                    type="url"
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({...formData, thumbnail: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    URL do Áudio *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.audioUrl}
                    onChange={(e) => setFormData({...formData, audioUrl: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      background: t.background,
                      color: t.text,
                      fontSize: '16px'
                    }}
                  >
                    <option value="draft">Rascunho</option>
                    <option value="published">Publicado</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={closeModal}
                    style={{
                      background: t.subtle,
                      color: t.text,
                      border: `1px solid ${t.border}`,
                      borderRadius: '6px',
                      padding: '12px 24px',
                      fontSize: '16px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    style={{
                      background: '#8B5CF6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '12px 24px',
                      fontSize: '16px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    {editingPodcast ? 'Atualizar' : 'Criar'} Podcast
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PodcastManager;
