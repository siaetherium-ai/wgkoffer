
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Wallet, User, Phone, Calendar, CheckCircle } from 'lucide-react';

export const AuthPage = () => {
  const location = useLocation();
  const initialTab = (location.state as any)?.initialTab === 'register' ? 'register' : 'login';
  
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [step, setStep] = useState<'form' | 'verify'>('form');
  
  // Form State
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      dob: '',
      acceptTerms: false,
      newsletter: false
  });

  const { login, register, socialLogin } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value
      }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(formData.email, formData.password)) {
      navigate(formData.email === 'admin' ? '/admin' : '/profile');
    } else {
      alert('Credenciales inválidas. Prueba "user" / "user123" para demo.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Basic Validation
      if (formData.password !== formData.confirmPassword) {
          alert("Las contraseñas no coinciden");
          return;
      }
      if (!formData.acceptTerms) {
          alert("Debes aceptar los términos y condiciones");
          return;
      }
      // Simulate Email Sending
      setStep('verify');
  };

  const completeRegistration = () => {
      // Finalize logic
      register(formData);
      navigate('/profile');
  };

  if (step === 'verify') {
      return (
        <div className="min-h-screen bg-brand-offwhite flex items-center justify-center p-6">
            <div className="bg-white p-12 max-w-lg w-full text-center shadow-2xl border-t-4 border-brand-gold animate-fade-in-up rounded-lg">
                <div className="w-20 h-20 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Mail className="text-brand-gold" size={32} />
                </div>
                <h1 className="font-serif font-bold text-3xl mb-4 text-brand-black">Verifica tu Email</h1>
                <p className="text-gray-500 mb-8 font-light leading-relaxed">
                    Hemos enviado un enlace de confirmación a <span className="font-bold text-black">{formData.email}</span>.
                    <br/>Por favor revisa tu bandeja de entrada para activar tu cuenta.
                </p>
                
                <div className="bg-gray-50 p-4 rounded border border-gray-200 mb-8 text-xs text-gray-400">
                    <p>DEMO MODE: Simula el click en el email.</p>
                </div>

                <button 
                    onClick={completeRegistration}
                    className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-black transition-colors shadow-lg"
                >
                    Confirmar Cuenta
                </button>
                <button onClick={() => setStep('form')} className="mt-4 text-xs underline text-gray-400">Volver</button>
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen flex bg-brand-offwhite">
      {/* Left Panel - Brand */}
      <div className="hidden lg:flex w-1/2 bg-brand-black relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale" alt="Background" />
        </div>
        <div className="relative z-10 text-center p-12">
           <h1 className="font-serif font-bold text-6xl text-white mb-6 tracking-tighter">
             THE <br/><span className="text-brand-gold italic">INNER</span> CIRCLE.
           </h1>
           <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
             Accede a lanzamientos exclusivos, seguimiento de portafolio y eventos privados en Puerto Rico.
           </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 overflow-y-auto">
        <div className="max-w-md w-full space-y-8 my-8">
            <div className="text-center lg:text-left">
                <span className="font-serif font-bold text-2xl tracking-tighter uppercase block mb-8 lg:hidden">
                    WGK<span className="text-brand-gold">.</span>
                </span>
                
                <div className="flex gap-6 border-b border-gray-200 mb-8">
                    <button 
                        onClick={() => setActiveTab('login')}
                        className={`pb-3 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'login' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Iniciar Sesión
                    </button>
                    <button 
                        onClick={() => setActiveTab('register')}
                        className={`pb-3 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'register' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Crear Cuenta
                    </button>
                </div>

                <h2 className="font-serif font-bold text-3xl mb-2 text-brand-black">
                    {activeTab === 'login' ? 'Bienvenido de nuevo' : 'Únete al Club'}
                </h2>
                <p className="text-gray-500 text-sm">
                    {activeTab === 'login' ? 'Ingresa tus credenciales para continuar.' : 'Completa tu perfil para acceder a drops exclusivos.'}
                </p>
            </div>

            {activeTab === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-6 animate-fade-in">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            <input 
                                name="email"
                                type="text" 
                                className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="nombre@ejemplo.com"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Contraseña</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            <input 
                                name="password"
                                type="password" 
                                className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="text-right mt-2">
                            <button type="button" className="text-xs text-gray-400 hover:text-black underline">¿Olvidaste tu contraseña?</button>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-gold hover:text-black transition-all flex items-center justify-center gap-3"
                    >
                        Acceder <ArrowRight size={16} />
                    </button>
                </form>
            ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-5 animate-fade-in">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nombre Completo</label>
                        <div className="relative">
                            <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            <input 
                                name="name"
                                type="text" 
                                required
                                className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="Juan del Pueblo"
                                value={formData.name}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Teléfono</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                <input 
                                    name="phone"
                                    type="tel" 
                                    className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                    placeholder="787-..."
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">F. Nacimiento</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                <input 
                                    name="dob"
                                    type="date" 
                                    required
                                    className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                    value={formData.dob}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            <input 
                                name="email"
                                type="email" 
                                required
                                className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="nombre@ejemplo.com"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Contraseña</label>
                            <input 
                                name="password"
                                type="password" 
                                required
                                className="w-full bg-white border border-gray-200 py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="Min. 8 caracteres"
                                value={formData.password}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Confirmar</label>
                            <input 
                                name="confirmPassword"
                                type="password" 
                                required
                                className="w-full bg-white border border-gray-200 py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                                placeholder="Repetir"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-2">
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input 
                                type="checkbox" 
                                name="acceptTerms"
                                checked={formData.acceptTerms}
                                onChange={handleInputChange}
                                className="mt-1 rounded border-gray-300 accent-brand-black" 
                            />
                            <span className="text-xs text-gray-500 group-hover:text-black transition-colors">
                                Acepto los <a href="#" className="underline font-bold">Términos de Servicio</a> y la Política de Privacidad de WGK.
                            </span>
                        </label>
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input 
                                type="checkbox" 
                                name="newsletter"
                                checked={formData.newsletter}
                                onChange={handleInputChange}
                                className="mt-1 rounded border-gray-300 accent-brand-black" 
                            />
                            <span className="text-xs text-gray-500 group-hover:text-black transition-colors">
                                Deseo recibir alertas de drops y novedades (Opcional).
                            </span>
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-brand-black text-white py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-gold hover:text-black transition-all flex items-center justify-center gap-3 mt-4"
                    >
                        Crear Cuenta <ArrowRight size={16} />
                    </button>
                </form>
            )}

            <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="px-4 bg-brand-offwhite text-gray-400 font-bold tracking-widest">O continúa con</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button onClick={() => socialLogin('Google')} className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:border-gray-400 transition-colors">
                     <span className="font-bold text-sm">Google</span>
                </button>
                <button onClick={() => socialLogin('Wallet')} className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:border-gray-400 transition-colors">
                     <Wallet size={16} /> <span className="font-bold text-sm">Wallet</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
