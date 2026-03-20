import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const LiveStreamManager = () => {
  const { user, token } = useAuth();
  const { theme: t } = useTheme();
  
  const [liveStreams, setLiveStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStream, setEditingStream] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'POLÍTICA',
    duration: 60,
    thumbnail: '',
    streamUrl: '',
    status: 'scheduled',
    scheduledFor: '',
    tags: []
  });

  const categories = ['POLÍTICA', 'ECONOMIA', 'TECNOLOGIA', 'CULTURA', 'SAÚDE', 'ESPORTES', 'NEGÓCIOS', 'MEIO AMBIENTE'];

  useEffect(() => {
    fetchLiveStreams();
  }, []);

  const fetchLiveStreams = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/live-streams?limit=100', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setLiveStreams(data.liveStreams || []);
      } else {
        console.error('Erro ao buscar transmissões:', response.status);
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
      const url = editingStream 
        ? `http://localhost:5000/api/live-streams/${editingStream.id}`
        : 'http://localhost:5000/api/live-streams';
      
      const method = editingStream ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          author: user.id,
          scheduledFor: formData.scheduledFor ? new Date(formData.scheduledFor) : null
        })
      });

      if (response.ok) {
        await fetchLiveStreams();
        setShowModal(false);
        setEditingStream(null);
        resetForm();
        alert(editingStream ? 'Transmissão atualizada com sucesso!' : 'Transmissão criada com sucesso!');
      } else {
        alert('Erro ao salvar transmissão');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao salvar transmissão');
    }
  };

  const handleEdit = (stream) => {
    setEditingStream(stream);
    setFormData({
      title: stream.title,
      description: stream.description,
      category: stream.category,
      duration: stream.duration,
      thumbnail: stream.thumbnail,
      streamUrl: stream.streamUrl,
      status: stream.status,
      scheduledFor: stream.scheduledFor ? new Date(stream.scheduledFor).toISOString().slice(0, 16) : '',
      tags: stream.tags || []
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir esta transmissão?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/live-streams/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchLiveStreams();
        alert('Transmissão excluída com sucesso!');
      } else {
        alert('Erro ao excluir transmissão');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao excluir transmissão');
    }
  };

  const handleStartStream = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/live-streams/${id}/start`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchLiveStreams();
        alert('Transmissão iniciada com sucesso!');
      } else {
        alert('Erro ao iniciar transmissão');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao iniciar transmissão');
    }
  };

  const handleEndStream = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/live-streams/${id}/end`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchLiveStreams();
        alert('Transmissão encerrada com sucesso!');
      } else {
        alert('Erro ao encerrar transmissão');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao encerrar transmissão');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'POLÍTICA',
      duration: 60,
      thumbnail: '',
      streamUrl: '',
      status: 'scheduled',
      scheduledFor: '',
      tags: []
    });
  };

  const openModal = () => {
    setEditingStream(null);
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingStream(null);
    resetForm();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'scheduled': return '#F59E0B';
      case 'ended': return '#6B7394';
      default: return '#6B7394';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'AO VIVO';
      case 'scheduled': return 'AGENDADA';
      case 'ended': return 'ENCERRADA';
      default: return 'DESCONHECIDO';
    }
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
        <div>Carregando transmissões...</div>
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
              Gerenciar Transmissões ao Vivo
            </h1>
            <p style={{ color: t.muted, fontSize: '16px' }}>
              Crie, agende e gerencie todas as suas transmissões ao vivo
            </p>
          </div>
          <button
            onClick={openModal}
            style={{
              background: '#10B981',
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
            + Nova Transmissão
          </button>
        </div>

        {/* Live Streams Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
          gap: '20px' 
        }}>
          {liveStreams.map((stream) => (
            <div key={stream.id} style={{
              background: t.card,
              border: `1px solid ${t.border}`,
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'all 0.2s'
            }}>
              {/* Thumbnail */}
              <div style={{ 
                position: 'relative',
                height: '225px',
                background: `url(${stream.thumbnail}) center/cover`,
                backgroundColor: t.border
              }}>
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: getStatusColor(stream.status),
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  animation: stream.status === 'active' ? 'pulse 2s infinite' : 'none'
                }}>
                  {getStatusText(stream.status)}
                </div>
                
                {stream.status === 'active' && (
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    🔴 {stream.viewers?.toLocaleString() || '0'} espectadores
                  </div>
                )}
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
                    background: '#10B98120',
                    color: '#10B981',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {stream.category}
                  </span>
                  <span style={{ color: t.muted, fontSize: '14px' }}>
                    {stream.duration} min
                  </span>
                </div>

                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  lineHeight: '1.3'
                }}>
                  {stream.title}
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
                  {stream.description}
                </p>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  fontSize: '14px',
                  color: t.muted,
                  marginBottom: '16px'
                }}>
                  <span>
                    {stream.scheduledFor 
                      ? `Agendada para: ${new Date(stream.scheduledFor).toLocaleDateString('pt-AO')}`
                      : stream.startedAt 
                      ? `Iniciada: ${new Date(stream.startedAt).toLocaleDateString('pt-AO')}`
                      : 'Não agendada'
                    }
                  </span>
                  {stream.maxViewers > 0 && (
                    <span>Pico: {stream.maxViewers?.toLocaleString() || '0'}</span>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleEdit(stream)}
                    style={{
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
                  
                  {stream.status === 'scheduled' && (
                    <button
                      onClick={() => handleStartStream(stream.id)}
                      style={{
                        background: '#10B981',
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
                      Iniciar
                    </button>
                  )}
                  
                  {stream.status === 'active' && (
                    <button
                      onClick={() => handleEndStream(stream.id)}
                      style={{
                        background: '#F59E0B',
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
                      Encerrar
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleDelete(stream.id)}
                    style={{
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
                  {editingStream ? 'Editar Transmissão' : 'Nova Transmissão'}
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
                      max="480"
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
                    URL do Stream *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.streamUrl}
                    onChange={(e) => setFormData({...formData, streamUrl: e.target.value})}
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
                    Data e Hora Agendamento
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.scheduledFor}
                    onChange={(e) => setFormData({...formData, scheduledFor: e.target.value})}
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
                    <option value="scheduled">Agendada</option>
                    <option value="active">Ao Vivo</option>
                    <option value="ended">Encerrada</option>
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
                      background: '#10B981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '12px 24px',
                      fontSize: '16px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    {editingStream ? 'Atualizar' : 'Criar'} Transmissão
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

export default LiveStreamManager;
