import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { BroadcastProvider } from './context/BroadcastContext';
import Home from './pages/Home';
import Mundo from './pages/Mundo';
import Economia from './pages/Economia';
import Tecnologia from './pages/Tecnologia';
import Cultura from './pages/Cultura';
import Ciencia from './pages/Ciencia';
import CelePod from './pages/CelePod';
import Noticias from './pages/Noticias';
import NoticiaView from './pages/NoticiaView';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PodcastManager from './pages/PodcastManager';
import LiveStreamManager from './pages/LiveStreamManager';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BroadcastProvider>
          <Router>
            <div className="App">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/mundo" element={<Mundo />} />
                <Route path="/economia" element={<Economia />} />
                <Route path="/tecnologia" element={<Tecnologia />} />
                <Route path="/cultura" element={<Cultura />} />
                <Route path="/ciencia" element={<Ciencia />} />
                <Route path="/celepod" element={<CelePod />} />
                <Route path="/noticias" element={<Noticias />} />
                <Route path="/noticia/:slug" element={<NoticiaView />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin/podcasts" element={<PodcastManager />} />
                <Route path="/admin/live-streams" element={<LiveStreamManager />} />
              </Routes>
            </div>
          </Router>
        </BroadcastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
