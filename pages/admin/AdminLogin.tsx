
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, ShieldCheck, ArrowLeft } from 'lucide-react';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [error, setError] = useState('');
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(email, password, secretKey)) {
      navigate('/admin/dashboard');
    } else {
      setError('Acceso denegado. Credenciales inválidas.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-brand-black to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-gold opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-red opacity-10 rounded-full blur-3xl"></div>

        <div className="p-8 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-brand-gold to-yellow-600 mb-6 shadow-lg shadow-brand-gold/20">
              <ShieldCheck className="text-white" size={32} />
            </div>
            <h2 className="text-white font-display font-bold text-3xl uppercase tracking-wider mb-2">WGK Admin</h2>
            <p className="text-gray-400 text-sm">Acceso exclusivo para personal autorizado</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 text-red-400 text-xs p-4 rounded-lg border border-red-500/20 flex items-center gap-2">
                <Lock size={14} /> {error}
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">ID Administrativo</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all text-white placeholder-gray-600 outline-none"
                placeholder="admin@wegotkicks.com"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Clave de Acceso</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all text-white placeholder-gray-600 outline-none"
                placeholder="••••••••"
              />
            </div>

            {showSecret && (
                <div className="animate-fade-in-up">
                    <label className="block text-xs font-bold text-brand-gold uppercase tracking-widest mb-2">Token de Seguridad (Opcional)</label>
                    <input
                        type="password"
                        value={secretKey}
                        onChange={(e) => setSecretKey(e.target.value)}
                        className="w-full px-4 py-3 bg-black/40 border border-brand-gold/30 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all text-white placeholder-gray-600 outline-none"
                        placeholder="2FA Token"
                    />
                </div>
            )}

            <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="text-xs text-gray-500 hover:text-white transition-colors"
            >
                {showSecret ? '- Ocultar Token' : '+ Usar Token de Seguridad'}
            </button>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-brand-gold to-yellow-600 text-black font-bold py-4 rounded-lg uppercase tracking-widest hover:brightness-110 transition-all shadow-lg mt-4"
            >
              Autenticar
            </button>
          </form>
          
          {/* Demo Credentials Info */}
          <div className="mt-8 pt-6 border-t border-white/5">
             <div className="bg-white/5 p-4 rounded text-xs text-gray-400 border border-white/5">
                <p className="font-bold text-white mb-2 uppercase tracking-wide">Demo Credentials:</p>
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                    <span>User:</span> <span className="font-mono text-brand-gold">admin@wegotkicks.com</span>
                    <span>Pass:</span> <span className="font-mono text-brand-gold">WGK2024PR!</span>
                </div>
             </div>
          </div>

          <div className="mt-6 text-center">
            <button onClick={() => navigate('/')} className="text-gray-500 hover:text-white text-sm flex items-center justify-center gap-2 transition-colors">
                <ArrowLeft size={16} /> Volver a la Tienda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
