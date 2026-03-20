import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SearchOverlay from './SearchOverlay';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    closeMobileMenu();
  };

  const openSearch = () => {
    setIsSearchOpen(true);
    closeMobileMenu();
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  return (
    <>
      
      {/* Navigation */}
      <nav className="sticky-nav shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <img 
                  src={logo} 
                  alt="Portal Zaire" 
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Início</Link>
                <Link to="/mundo" className="text-gray-700 hover:text-blue-600 font-medium transition">Mundo</Link>
                <Link to="/economia" className="text-gray-700 hover:text-blue-600 font-medium transition">Economia</Link>
                <Link to="/tecnologia" className="text-gray-700 hover:text-blue-600 font-medium transition">Tecnologia</Link>
                <Link to="/cultura" className="text-gray-700 hover:text-blue-600 font-medium transition">Cultura</Link>
                <Link to="/ciencia" className="text-gray-700 hover:text-blue-600 font-medium transition">Ciência</Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={openSearch}
                className="hidden md:block text-gray-700 hover:text-blue-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
              
              {user ? (
                <div className="hidden md:flex items-center space-x-3">
                  <Link 
                    to="/dashboard" 
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium text-sm"
                  >
                    Dashboard
                  </Link>
                  <div className="flex items-center space-x-2">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-8 h-8 rounded-full border-2 border-gray-200"
                    />
                    <button
                      onClick={handleLogout}
                      className="text-gray-700 hover:text-red-600 transition text-sm font-medium"
                    >
                      Sair
                    </button>
                  </div>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-3">
                  <Link 
                    to="/login" 
                    className="text-gray-700 hover:text-blue-600 font-medium transition"
                  >
                    Entrar
                  </Link>
                </div>
              )}
              
              <button 
                onClick={toggleMobileMenu}
                className="md:hidden text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <button onClick={closeMobileMenu} className="absolute top-4 right-4 text-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        <div className="mt-12 space-y-4">
          <div className="flex items-center space-x-2 mb-6">
            <img 
              src={logo} 
              alt="Portal Zaire" 
              className="h-10 w-auto object-contain"
            />
          </div>
          <button 
            onClick={openSearch}
            className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium w-full"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <span>Pesquisar</span>
          </button>
          <Link to="/" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Início</Link>
          <Link to="/mundo" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Mundo</Link>
          <Link to="/economia" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Economia</Link>
          <Link to="/tecnologia" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Tecnologia</Link>
          <Link to="/cultura" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Cultura</Link>
          <Link to="/ciencia" onClick={closeMobileMenu} className="block text-gray-700 hover:text-blue-600 font-medium">Ciência</Link>
          
          <div className="border-t pt-4 mt-4">
            {user ? (
              <>
                <div className="flex items-center space-x-3 mb-4">
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-10 h-10 rounded-full border-2 border-gray-200"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.role === 'admin' ? 'Administrador' : 'Usuário'}</p>
                  </div>
                </div>
                <Link 
                  to="/dashboard" 
                  onClick={closeMobileMenu}
                  className="block w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-center mb-2"
                >
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="block w-full text-red-600 hover:text-red-700 font-medium text-center"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  onClick={closeMobileMenu}
                  className="block w-full text-gray-700 hover:text-blue-600 font-medium text-center mb-2"
                >
                  Entrar
                </Link>
                <Link 
                  to="/register" 
                  onClick={closeMobileMenu}
                  className="block w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-center"
                >
                  Cadastrar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={closeSearch} />
    </>
  );
};

export default Header;
