import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email é obrigatório';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
    if (!formData.password) newErrors.password = 'Senha é obrigatória';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);
    if (result.success) navigate('/dashboard');
    else setErrors({ general: result.error });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; }

        .login-root {
          min-height: 100vh;
          background-color: #0c0c0e;
          background-image:
            radial-gradient(ellipse 80% 60% at 50% -10%, rgba(180, 140, 60, 0.12) 0%, transparent 70%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 60L60 0M-10 10L10-10M50 70L70 50' stroke='%23ffffff' stroke-opacity='0.02' stroke-width='1'/%3E%3C/svg%3E");
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          font-family: 'DM Sans', sans-serif;
        }

        .login-container {
          width: 100%;
          max-width: 460px;
          animation: fadeUp 0.6s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .login-brand {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .brand-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: linear-gradient(135deg, #c9a44a 0%, #e8c96a 50%, #b8922f 100%);
          margin-bottom: 1.25rem;
          box-shadow: 0 8px 32px rgba(201, 164, 74, 0.3);
        }

        .brand-icon svg {
          width: 24px;
          height: 24px;
          color: #0c0c0e;
          fill: #0c0c0e;
        }

        .brand-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #f5f0e8;
          letter-spacing: -0.5px;
          margin: 0 0 0.4rem;
          line-height: 1.1;
        }

        .brand-sub {
          font-size: 0.875rem;
          color: #6b6760;
          font-weight: 300;
          letter-spacing: 0.02em;
        }

        .brand-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 0.75rem;
        }

        .brand-divider span {
          display: block;
          width: 32px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #c9a44a);
        }
        .brand-divider span:last-child {
          background: linear-gradient(90deg, #c9a44a, transparent);
        }
        .brand-divider em {
          font-style: normal;
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c9a44a;
          font-weight: 500;
        }

        .login-card {
          background: #141416;
          border: 1px solid #262626;
          border-radius: 20px;
          padding: 2.5rem;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.03),
            0 32px 64px rgba(0,0,0,0.5),
            0 8px 24px rgba(0,0,0,0.3);
        }

        .error-banner {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.25);
          color: #f87171;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .field-group {
          margin-bottom: 1.25rem;
        }

        .field-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5a5850;
          margin-bottom: 0.6rem;
          transition: color 0.2s;
        }

        .field-group.is-focused .field-label {
          color: #c9a44a;
        }

        .field-wrapper {
          position: relative;
        }

        .field-icon {
          position: absolute;
          top: 50%;
          left: 1rem;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          transition: color 0.2s;
          line-height: 0;
        }
        .field-icon svg {
          width: 16px;
          height: 16px;
          color: #4a4845;
          transition: color 0.2s;
          display: block;
        }

        .field-group.is-focused .field-icon svg {
          color: #c9a44a;
        }

        .field-input {
          display: block;
          width: 100%;
          padding: 0.875rem 1rem 0.875rem 2.75rem;
          background: #0f0f11;
          border: 1px solid #272727;
          border-radius: 12px;
          color: #f0ece4;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          -webkit-appearance: none;
        }

        .field-input::placeholder {
          color: #3a3835;
        }

        .field-input:focus {
          border-color: #c9a44a;
          box-shadow: 0 0 0 3px rgba(201, 164, 74, 0.1), inset 0 1px 2px rgba(0,0,0,0.3);
          background: #111113;
        }

        .field-input.has-error {
          border-color: rgba(239, 68, 68, 0.5);
        }

        .field-error {
          margin-top: 0.4rem;
          font-size: 0.78rem;
          color: #f87171;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .field-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 1.5rem 0;
        }

        .remember-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .remember-wrap input[type="checkbox"] {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border: 1px solid #333;
          border-radius: 5px;
          background: #0f0f11;
          cursor: pointer;
          position: relative;
          transition: border-color 0.2s, background 0.2s;
          flex-shrink: 0;
        }

        .remember-wrap input[type="checkbox"]:checked {
          background: #c9a44a;
          border-color: #c9a44a;
        }

        .remember-wrap input[type="checkbox"]:checked::after {
          content: '';
          position: absolute;
          left: 4px;
          top: 1.5px;
          width: 5px;
          height: 9px;
          border: 2px solid #0c0c0e;
          border-top: none;
          border-left: none;
          transform: rotate(45deg);
        }

        .remember-label {
          font-size: 0.83rem;
          color: #5a5850;
          cursor: pointer;
          user-select: none;
        }

        .forgot-link {
          font-size: 0.83rem;
          color: #7a7060;
          text-decoration: none;
          transition: color 0.2s;
          letter-spacing: 0.01em;
        }

        .forgot-link:hover {
          color: #c9a44a;
        }

        .submit-btn {
          width: 100%;
          padding: 0.9rem 1.5rem;
          background: linear-gradient(135deg, #c9a44a 0%, #e0b85a 50%, #b8922f 100%);
          background-size: 200% 200%;
          background-position: 0% 50%;
          border: none;
          border-radius: 12px;
          color: #0c0c0e;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: background-position 0.4s ease, box-shadow 0.3s, transform 0.15s;
          box-shadow: 0 4px 20px rgba(201, 164, 74, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          position: relative;
          overflow: hidden;
        }

        .submit-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0);
          transition: background 0.2s;
        }

        .submit-btn:hover:not(:disabled) {
          background-position: 100% 50%;
          box-shadow: 0 8px 30px rgba(201, 164, 74, 0.4);
          transform: translateY(-1px);
        }

        .submit-btn:active:not(:disabled) {
          transform: translateY(0);
          box-shadow: 0 2px 10px rgba(201, 164, 74, 0.2);
        }

        .submit-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(12,12,14,0.3);
          border-top-color: #0c0c0e;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.75rem 0;
        }
        .divider-line {
          flex: 1;
          height: 1px;
          background: #1e1e1e;
        }
        .divider-text {
          font-size: 0.75rem;
          color: #3e3c38;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          white-space: nowrap;
          font-weight: 500;
        }

        .social-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 1.75rem;
        }

        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0.7rem 1rem;
          background: transparent;
          border: 1px solid #262626;
          border-radius: 10px;
          color: #7a7670;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.83rem;
          font-weight: 500;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .social-btn:hover {
          border-color: #3a3838;
          color: #c4bfb5;
          background: rgba(255,255,255,0.02);
        }
        .social-btn svg {
          width: 16px;
          height: 16px;
        }

        .register-row {
          text-align: center;
          padding-top: 0.5rem;
          border-top: 1px solid #1a1a1a;
        }
        .register-row p {
          font-size: 0.84rem;
          color: #4a4845;
          margin: 0;
          padding-top: 1.25rem;
        }
        .register-link {
          color: #c9a44a;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
          letter-spacing: 0.01em;
        }
        .register-link:hover {
          color: #e8c96a;
        }
      `}</style>

      <div className="login-root">
        <div className="login-container">

          {/* Brand */}
          <div className="login-brand">
            <div className="brand-icon">
              <svg viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" fillRule="evenodd"/>
                <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z"/>
              </svg>
            </div>
            <h1 className="brand-title">Portal Zaire News</h1>
            <p className="brand-sub">Acesse sua conta editorial</p>
            <div className="brand-divider">
              <span />
              <em>Angola · Notícias</em>
              <span />
            </div>
          </div>

          {/* Card */}
          <div className="login-card">
            <form onSubmit={handleSubmit}>
              {errors.general && (
                <div className="error-banner">
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {errors.general}
                </div>
              )}

              {/* Email */}
              <div className={`field-group ${focusedField === 'email' ? 'is-focused' : ''}`}>
                <label className="field-label">Email</label>
                <div className="field-wrapper">
                  <span className="field-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className={`field-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="seu@email.com"
                    autoComplete="email"
                  />
                </div>
                {errors.email && <p className="field-error">
                  <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
                  {errors.email}
                </p>}
              </div>

              {/* Senha */}
              <div className={`field-group ${focusedField === 'password' ? 'is-focused' : ''}`}>
                <label className="field-label">Senha</label>
                <div className="field-wrapper">
                  <span className="field-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                  </span>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className={`field-input ${errors.password ? 'has-error' : ''}`}
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>
                {errors.password && <p className="field-error">
                  <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
                  {errors.password}
                </p>}
              </div>

              {/* Lembrar / Esqueci */}
              <div className="field-footer">
                <label className="remember-wrap">
                  <input type="checkbox" id="remember" />
                  <span className="remember-label">Lembrar-me</span>
                </label>
                <a href="#" className="forgot-link">Esqueceu a senha?</a>
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? (
                  <>
                    <span className="spinner" />
                    Entrando…
                  </>
                ) : (
                  <>
                    Entrar na conta
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">ou continue com</span>
              <div className="divider-line" />
            </div>

            {/* Social */}
            <div className="social-grid">
              <button className="social-btn">
                <svg viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="social-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </button>
            </div>

            {/* Informações de acesso */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Para solicitar acesso ao sistema, contate o administrador
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Login;